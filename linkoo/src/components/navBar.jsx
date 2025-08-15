
import { useState, useEffect } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(true);
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("bg-dark", "text-light");
      document.body.classList.remove("bg-light", "text-dark");
    } else {
      document.body.classList.add("bg-light", "text-dark");
      document.body.classList.remove("bg-dark", "text-light");
    }
  }, [darkMode]);

  return (
    <nav
      className={`navbar navbar-expand-lg px-3 ${
        darkMode ? "navbar-dark bg-dark" : "navbar-light bg-light"
      }`}
    >
      <div className="container-fluid">
        {/* Logo */}
        <a className="navbar-brand fw-bold" href="#">
          Linkoo
        </a>

        {/* Toggler for mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links & Search */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                New
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Submit
              </a>
            </li>
          </ul>

          {/* Search */}
          <form className="d-flex me-3">
            <input
              className={`form-control border-0 search-box ${
                darkMode ? "bg-dark text-light" : "bg-light text-dark"
              }`}
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
          </form>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3">
            <a href="#notifications" className="icon-hover" style={{ color: darkMode ? "white" : "black" }}>
              <i className="fas fa-bell"></i>
            </a>
            <span
              onClick={() => setDarkMode(!darkMode)}
              className="icon-hover"
              style={{ color: darkMode ? "white" : "black" }}
            >
              <i className="fas fa-moon"></i>
            </span>
            <a href="#profile">
              <img
                src="https://i.pravatar.cc/30"
                alt="User"
                className="rounded-circle icon-hover"
                style={{ width: "30px", height: "30px" }}
              />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
