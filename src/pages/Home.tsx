import React from "react";
import type { ReactElement } from "react";
import { Link } from "react-router";
import "../App.css";

const Home: React.FC = (): ReactElement => {
  return (
    <main className="home-page">
      <nav className="topbar" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Forma home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>FORMA</span>
        </Link>

        <div className="nav-links">
          <Link className="active" to="/">
            Explore
          </Link>
          <Link to="/studio">Studio</Link>
          <a href="#collections">Collections</a>
        </div>

        <Link
          className="create-button"
          to="/studio"
          aria-label="Create a new design"
        >
          <span>Create</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </nav>

      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> 3D ART &amp; OBJECTS
          </p>
          <h1>
            Shape ideas into
            <br />
            <em>dimension.</em>
          </h1>
          <p className="hero-description">
            Explore and create expressive 3D designs, from clean geometric forms
            to vibrant abstract worlds.
          </p>
          <div className="hero-actions">
            <Link className="primary-button" to="/studio">
              Start creating <span aria-hidden="true">→</span>
            </Link>
            <a className="text-button" href="#collections">
              View collection <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract 3D sculpture preview">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="floating-chip chip-top">01 / FORM</div>
          <div className="floating-chip chip-bottom">LIVE OBJECT</div>
          <div className="sculpture">
            <div className="ring ring-back" />
            <div className="ring ring-mid" />
            <div className="core" />
            <div className="ring ring-front" />
          </div>
        </div>
      </section>

      <section className="collection-section" id="collections">
        <div className="collection-heading">
          <div>
            <p className="section-kicker">CURATED COLLECTION</p>
            <h2>Featured styles</h2>
          </div>
          <div className="collection-controls" aria-label="Collection controls">
            <button type="button" aria-label="Previous styles">
              ←
            </button>
            <button type="button" aria-label="Next styles">
              →
            </button>
          </div>
        </div>

        <div className="style-grid">
          <Link className="style-card card-purple" to="/designs/square">
            <div className="card-preview purple-preview">
              <div className="purple-sphere" />
              <div className="purple-ring" />
              <div className="purple-block" />
            </div>
            <div className="card-meta">
              <div>
                <span>01</span>
                <h3>Soft Geometry</h3>
              </div>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </Link>

          <Link className="style-card card-coral" to="/designs/square">
            <div className="card-preview coral-preview">
              <div className="coral-sun" />
              <div className="coral-column" />
              <div className="coral-cube" />
            </div>
            <div className="card-meta">
              <div>
                <span>02</span>
                <h3>Dream Forms</h3>
              </div>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </Link>

          <Link className="style-card card-blue" to="/designs/square">
            <div className="card-preview blue-preview">
              <div className="blue-torus" />
              <div className="blue-platform" />
              <div className="blue-ball" />
            </div>
            <div className="card-meta">
              <div>
                <span>03</span>
                <h3>Liquid Motion</h3>
              </div>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
