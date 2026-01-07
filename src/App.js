import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Products from "./components/products";
import Services from "./components/services";
import About from "./components/about";
import ComingSoon from "./components/comingsoon";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/products" element={<Products />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/coming-soon" element={<ComingSoon />} />
      </Routes>
    </>
  );
}

export default App;