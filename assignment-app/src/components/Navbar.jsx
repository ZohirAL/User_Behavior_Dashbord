import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import SerachThroughDataset from "./SearchThroughDataset";

export default function Navbar() {
  return (
    <>
      <nav className="Navbar--homePage">
        <Link to="/">User Behavior Data</Link>
        <Link to="/search">Search Through Dataset</Link>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SerachThroughDataset />} />
      </Routes>
    </>
  );
}
