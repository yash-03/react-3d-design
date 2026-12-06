import React from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Square from "./pages/designs/square";
import type { ReactElement } from "react";

const App: React.FC = (): ReactElement => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<div>About Page</div>} />
      <Route path="designs/*">
        <Route path="square" element={<Square />} />
      </Route>
    </Routes>
  );
};

export default App;
