import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success">
      <div className="container-fluid px-4">

        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/home">
          🌿 Plantei
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarNav"
        >
          <ul className="navbar-nav gap-4">
            <li className="nav-item">
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  `nav-link text-white ${isActive ? "fw-bold text-warning" : ""}`
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/ofertas">
                Ofertas
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/produtos">
                Produtos
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link text-white" to="/contato">
                Contato
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="d-none d-lg-flex">
          {!token ? (
            <Link to="/login" className="btn btn-outline-light btn-sm">
              🔐 Login
            </Link>
          ) : (
            <button
              onClick={logout}
              className="btn btn-outline-light btn-sm"
            >
              🚪 Sair
            </button>
          )}
        </div>

      </div>
    </nav>
  );
};

export default NavBar;
