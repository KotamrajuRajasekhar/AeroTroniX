import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ElementLight } from "./screens/ElementLight/ElementLight";
import { About } from "./screens/About/About";
import { Contact } from "./screens/Contact/Contact";
import { Products } from "./screens/Products/Products";
import { ProductDetail } from "./screens/Products/ProductDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ElementLight />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}

export default App;