import React, { useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Link } from "react-router";
import Box from "./components/Box";
import ImageRelief from "./components/ImageRelief";
import type { ShapeName } from "./components/Box";
import type { ReactElement } from "react";
import "../../App.css";

const Studio: React.FC = (): ReactElement => {
  const [shape, setShape] = useState<ShapeName>("cube");
  const [color, setColor] = useState("#ff694f");
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [scale, setScale] = useState(100);
  const [customImage, setCustomImage] = useState<{ url: string; name: string } | null>(null);
  const [uploadError, setUploadError] = useState("");
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (customImage) URL.revokeObjectURL(customImage.url);
    },
    [customImage],
  );

  const handleImageError = useCallback(() => {
    setUploadError("This image could not be loaded. Try another image.");
  }, []);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Choose a supported image file.");
      return;
    }

    setUploadError("");
    setCustomImage({ url: URL.createObjectURL(file), name: file.name });
  };

  const selectShape = (nextShape: ShapeName) => {
    setShape(nextShape);
    setCustomImage(null);
    setUploadError("");
  };

  const shapeOptions: Array<{ id: ShapeName; label: string }> = [
    { id: "cube", label: "Cube" },
    { id: "sphere", label: "Sphere" },
    { id: "torus", label: "Torus" },
  ];

  const colors = ["#ff694f", "#9d87c7", "#76aeca", "#efc15d", "#69b79c"];

  return (
    <main className="studio-page">
      <header className="studio-header">
        <Link className="studio-brand" to="/" aria-label="Forma home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>FORMA</span>
        </Link>

        <div className="project-title">
          <span>Untitled object</span>
          <button type="button" aria-label="Rename project">
            ✎
          </button>
        </div>

        <div className="studio-actions">
          <button className="icon-button" type="button" aria-label="Undo">
            ↶
          </button>
          <button className="icon-button" type="button" aria-label="Redo">
            ↷
          </button>
          <button className="export-button" type="button">
            Export <span>↗</span>
          </button>
        </div>
      </header>

      <section className="studio-workspace">
        <aside className="studio-sidebar left-sidebar" aria-label="Objects">
          <div className="panel-heading">
            <span>Objects</span>
            <button type="button" aria-label="Add object">
              +
            </button>
          </div>

          <button
            className="object-row active"
            type="button"
          >
            <span className="object-icon">◇</span>
            <span>
              <strong>{customImage ? customImage.name : shape[0].toUpperCase() + shape.slice(1)}</strong>
              <small>{customImage ? "Image relief" : "Mesh"}</small>
            </span>
            <span className="row-more">•••</span>
          </button>

          <div className="sidebar-section">
            <p>SHAPE</p>
            <div className="shape-picker">
              {shapeOptions.map((option) => (
                <button
                  key={option.id}
                  className={!customImage && shape === option.id ? "active" : ""}
                  type="button"
                  onClick={() => selectShape(option.id)}
                  title={option.label}
                  aria-label={option.label}
                >
                  {option.id === "cube" && "□"}
                  {option.id === "sphere" && "○"}
                  {option.id === "torus" && "◉"}
                </button>
              ))}
            </div>
            <input
              ref={imageInputRef}
              className="image-upload-input"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              aria-label="Choose an image to convert into a 3D relief"
            />
            <button
              className={`image-upload-button${customImage ? " selected" : ""}`}
              type="button"
              onClick={() => imageInputRef.current?.click()}
            >
              <span aria-hidden="true">▧</span>
              {customImage ? "Replace image" : "Use your image"}
            </button>
            <small className="image-upload-hint">Creates a 3D relief from image brightness</small>
            {uploadError && <p className="image-upload-error" role="alert">{uploadError}</p>}
          </div>
        </aside>

        <div className="canvas-area">
          <div className="canvas-toolbar" aria-label="Canvas tools">
            <button className="active" type="button" aria-label="Select">
              ↖
            </button>
            <button type="button" aria-label="Move">
              ✥
            </button>
            <button type="button" aria-label="Rotate">
              ↻
            </button>
            <button type="button" aria-label="Scale">
              ⌗
            </button>
            <span />
            <button type="button" aria-label="Zoom out">
              −
            </button>
            <button type="button" aria-label="Zoom in">
              +
            </button>
          </div>

          <Canvas
            camera={{ position: [0, 0.4, 5], fov: 42 }}
            dpr={[1, 2]}
            gl={{ preserveDrawingBuffer: true }}
          >
            <color attach="background" args={["#ddd9cf"]} />
            <ambientLight intensity={Math.PI * 0.6} />
            <directionalLight position={[5, 7, 8]} intensity={Math.PI} />
            <pointLight position={[-5, -2, 4]} intensity={18} color="#ffd5b8" />
            {customImage ? (
              <ImageRelief
                key={customImage.url}
                imageUrl={customImage.url}
                position={[0, 0, 0]}
                scale={scale / 100}
                wireframe={wireframe}
                autoRotate={autoRotate}
                onLoadError={handleImageError}
              />
            ) : (
              <Box
                position={[0, 0, 0]}
                scale={scale / 100}
                shape={shape}
                objectColor={color}
                wireframe={wireframe}
                autoRotate={autoRotate}
              />
            )}
          </Canvas>

          <div className="view-controls">
            <button type="button" aria-label="Reset view">
              ◎
            </button>
            <span>Perspective</span>
          </div>
        </div>

        <aside className="studio-sidebar right-sidebar" aria-label="Properties">
          <div className="panel-heading">
            <span>Properties</span>
            <button type="button" aria-label="Close properties">
              ×
            </button>
          </div>

          <div className="property-section">
            <p>TRANSFORM</p>
            <label>
              <span>Scale</span>
              <div className="range-row">
                <input
                  type="range"
                  min="50"
                  max="150"
                  value={scale}
                  onChange={(event) => setScale(Number(event.target.value))}
                />
                <output>{scale}%</output>
              </div>
            </label>
          </div>

          <div className="property-section">
            <p>APPEARANCE</p>
            <label>
              <span>Color</span>
              <div className="color-picker">
                {colors.map((option) => (
                  <button
                    key={option}
                    type="button"
                    className={color === option ? "active" : ""}
                    style={{ backgroundColor: option }}
                    onClick={() => setColor(option)}
                    aria-label={`Use ${option}`}
                  />
                ))}
              </div>
            </label>
          </div>

          <div className="property-section toggle-section">
            <label>
              <span>Wireframe</span>
              <button
                type="button"
                className={`toggle ${wireframe ? "active" : ""}`}
                onClick={() => setWireframe((value) => !value)}
                aria-label="Toggle wireframe"
                aria-pressed={wireframe}
              >
                <span />
              </button>
            </label>
            <label>
              <span>Auto rotate</span>
              <button
                type="button"
                className={`toggle ${autoRotate ? "active" : ""}`}
                onClick={() => setAutoRotate((value) => !value)}
                aria-label="Toggle auto rotate"
                aria-pressed={autoRotate}
              >
                <span />
              </button>
            </label>
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Studio;
