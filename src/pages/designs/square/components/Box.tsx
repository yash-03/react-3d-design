import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import type { Mesh } from "three";

export type ShapeName = "cube" | "sphere" | "torus";

interface BoxProps {
  shape?: ShapeName;
  objectColor?: string;
  wireframe?: boolean;
  autoRotate?: boolean;
  position?: [number, number, number];
  scale?: number;
}

function Box({
  shape = "cube",
  objectColor = "#ff694f",
  wireframe = false,
  autoRotate = true,
  ...props
}: BoxProps) {
  // This reference will give us direct access to the mesh
  const meshRef = useRef<Mesh>(null);
  // Set up state for the hovered and active state
  const [hovered, setHover] = useState(false);
  const [active, setActive] = useState(false);
  // Subscribe this component to the render-loop, rotate the mesh every frame
  useFrame((_state, delta) => {
    if (autoRotate && meshRef.current) {
      meshRef.current.rotation.x += delta;
      meshRef.current.rotation.y += delta * 0.7;
    }
  });
  // Return view, these are regular three.js elements expressed in JSX
  return (
    <mesh
      {...props}
      ref={meshRef}
      scale={active ? 1.5 : 1}
      onClick={(_event) => setActive(!active)}
      onPointerOver={(_event) => setHover(true)}
      onPointerOut={(_event) => setHover(false)}
    >
      {shape === "cube" && <boxGeometry args={[1.7, 1.7, 1.7]} />}
      {shape === "sphere" && <sphereGeometry args={[1.15, 48, 48]} />}
      {shape === "torus" && <torusGeometry args={[0.75, 0.28, 24, 64]} />}
      <meshStandardMaterial
        color={hovered ? "#ffc15c" : objectColor}
        wireframe={wireframe}
        roughness={0.38}
        metalness={0.12}
      />
    </mesh>
  );
}

export default Box;
