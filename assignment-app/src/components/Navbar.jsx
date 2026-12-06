import { Routes, Route, Link, NavLink } from "react-router-dom";
import Home from "./Home";
import SearchThroughDataset from "./SearchThroughDataset";

export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            User Behavior Data
          </Link>
          <div className="navbar-nav me-auto">
            <NavLink className="nav-link" to="/search">Search Through Dataset</NavLink>
          </div>
        </div>
      </nav>
      <hr />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchThroughDataset />} />
      </Routes>
    </>
  );
}
