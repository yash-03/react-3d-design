import React from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Studio from "./pages/studio";
import type { ReactElement } from "react";

const App: React.FC = (): ReactElement => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<div>About Page</div>} />
      <Route path="/studio" element={<Studio />} />
      <Route path="designs/*">
        <Route path="square" element={<Studio />} />
      </Route>
    </Routes>
  );
};

export default App;
