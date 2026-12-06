import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  CanvasTexture,
  DoubleSide,
  Float32BufferAttribute,
} from "three";
import type { Mesh } from "three";

interface ImageReliefProps {
  imageUrl: string;
  wireframe: boolean;
  autoRotate: boolean;
  onLoadError: () => void;
  position?: [number, number, number];
  scale?: number;
}

interface ReliefAssets {
  geometry: BufferGeometry;
  texture: CanvasTexture;
}

function ImageRelief({
  imageUrl,
  wireframe,
  autoRotate,
  onLoadError,
  ...props
}: ImageReliefProps) {
  const meshRef = useRef<Mesh>(null);
  const [assets, setAssets] = useState<ReliefAssets | null>(null);

  useFrame((_state, delta) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.y += delta * 0.7;
      meshRef.current.rotation.x += delta * 0.2;
    }
  });

  useEffect(() => {
    let active = true;
    let loadedAssets: ReliefAssets | null = null;
    const image = new Image();

    image.onload = () => {
      if (!active) return;

      const longestSide = 512;
      const imageScale = Math.min(
        longestSide / image.naturalWidth,
        longestSide / image.naturalHeight,
        1,
      );
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(2, Math.round(image.naturalWidth * imageScale));
      canvas.height = Math.max(2, Math.round(image.naturalHeight * imageScale));
      const context = canvas.getContext("2d", { willReadFrequently: true });

      if (!context) {
        onLoadError();
        return;
      }

      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
      const longestGridSide = 96;
      const widthSegments = Math.max(
        1,
        Math.min(longestGridSide, canvas.width - 1),
      );
      const heightSegments = Math.max(
        1,
        Math.min(
          longestGridSide,
          Math.round((canvas.height / canvas.width) * widthSegments),
        ),
      );
      const width = 2.6;
      const height = width * (canvas.height / canvas.width);
      const positions: number[] = [];
      const uvs: number[] = [];
      const indices: number[] = [];

      for (let y = 0; y <= heightSegments; y += 1) {
        for (let x = 0; x <= widthSegments; x += 1) {
          const pixelX = Math.round((x / widthSegments) * (canvas.width - 1));
          const pixelY = Math.round((y / heightSegments) * (canvas.height - 1));
          const pixelIndex = (pixelY * canvas.width + pixelX) * 4;
          const brightness =
            (pixels.data[pixelIndex] * 0.299 +
              pixels.data[pixelIndex + 1] * 0.587 +
              pixels.data[pixelIndex + 2] * 0.114) /
            255;

          positions.push(
            (x / widthSegments - 0.5) * width,
            (0.5 - y / heightSegments) * height,
            (brightness - 0.5) * 0.65,
          );
          uvs.push(x / widthSegments, 1 - y / heightSegments);
        }
      }

      for (let y = 0; y < heightSegments; y += 1) {
        for (let x = 0; x < widthSegments; x += 1) {
          const topLeft = y * (widthSegments + 1) + x;
          const topRight = topLeft + 1;
          const bottomLeft = topLeft + widthSegments + 1;
          const bottomRight = bottomLeft + 1;
          indices.push(topLeft, bottomLeft, topRight, topRight, bottomLeft, bottomRight);
        }
      }

      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
      geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();

      const texture = new CanvasTexture(canvas);
      texture.colorSpace = "srgb";
      loadedAssets = { geometry, texture };
      setAssets(loadedAssets);
    };

    image.onerror = onLoadError;
    image.src = imageUrl;

    return () => {
      active = false;
      if (loadedAssets) {
        loadedAssets.geometry.dispose();
        loadedAssets.texture.dispose();
      }
    };
  }, [imageUrl, onLoadError]);

  if (!assets) return null;

  return (
    <mesh ref={meshRef} {...props} geometry={assets.geometry}>
      <meshStandardMaterial
        map={assets.texture}
        wireframe={wireframe}
        roughness={0.55}
        metalness={0.05}
        side={DoubleSide}
      />
    </mesh>
  );
}

export default ImageRelief;
