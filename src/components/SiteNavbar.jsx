import React, { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import "./SiteNavbar.css";

export default function SiteNavbar() {
  const [showSolutions, setShowSolutions] = useState(false);
  const [showProducts, setShowProducts] = useState(false);
  const location = useLocation(); // get current path

  const toggleSolutions = () => setShowSolutions((s) => !s);
  const closeSolutions = () => {
    setShowSolutions(false);
    setShowProducts(false);
  };
  const stopClose = (e) => e.stopPropagation();

  // helper to check if path is active
  const isActive = (path) => location.pathname === path;

  return (
    <Navbar bg="white" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" onClick={closeSolutions} className="fw-bold">
          <img
            src="/logo.png"
            height="70"
            className="d-inline-block align-top"
            alt="Logo"
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <Nav.Link
              as={Link}
              to="/"
              onClick={closeSolutions}
              className={isActive("/") ? "active" : ""}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/about"
              onClick={closeSolutions}
              className={isActive("/about") ? "active" : ""}
            >
              About
            </Nav.Link>
           
           <Nav.Link
              as={Link}
              to="/ourteam"
              onClick={closeSolutions}
              className={isActive("/ourteam") ? "active" : ""}
            >
              Our Team
            </Nav.Link>

            {/* <Nav.Link
              as={Link}
              to="/gallery"
              onClick={closeSolutions}
              className={isActive("/gallery") ? "active" : ""}
            >
              Gallery
            </Nav.Link> */}

            {/* Solutions Dropdown */}
            <div
              className={`nav-item dropdown ${showSolutions ? "show" : ""}`}
              onMouseEnter={() => setShowSolutions(true)}
              onMouseLeave={() => { setShowSolutions(false); setShowProducts(false); }}
            >
              <a
                className={`nav-link dropdown-toggle ${location.pathname.startsWith("/products") ? "active" : ""}`}
                href="#!"
                role="button"
                onClick={(e) => { e.preventDefault(); toggleSolutions(); }}
                aria-expanded={showSolutions}
              >
                Solutions
              </a>

              <ul className={`dropdown-menu ${showSolutions ? "show" : ""}`} onClick={stopClose}>
                {/* Our Products Submenu */}
                <li
                  className={`dropdown-submenu ${showProducts ? "show" : ""}`}
                  onMouseEnter={() => setShowProducts(true)}
                  onMouseLeave={() => setShowProducts(false)}
                >
                  <a
                    className="dropdown-item dropdown-toggle"
                    href="#!"
                    onClick={(e) => { e.preventDefault(); setShowProducts((s) => !s); }}
                  >
                    Our Products
                  </a>

                  <ul className={`dropdown-menu ${showProducts ? "show" : ""}`}>
                    <li>
                      <Link
                        className={`dropdown-item ${isActive("/products/automation-plc") ? "active" : ""}`}
                        to="/products/automation-plc"
                        onClick={closeSolutions}
                      >
                        Automation PLC
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={`dropdown-item ${isActive("/products/drive") ? "active" : ""}`}
                        to="/products/drive"
                        onClick={closeSolutions}
                      >
                        Drive
                      </Link>
                    </li>
                    <li>
                      <Link
                        className={`dropdown-item ${isActive("/products/power-panel") ? "active" : ""}`}
                        to="/products/power-panel"
                        onClick={closeSolutions}
                      >
                        Power Panel
                      </Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link
                    className={`dropdown-item ${isActive("/supply") ? "active" : ""}`}
                    to="/supply"
                    onClick={closeSolutions}
                  >
                    Our Supply
                  </Link>
                </li>

                <li>
                  <Link
                    className={`dropdown-item ${isActive("/services") ? "active" : ""}`}
                    to="/services"
                    onClick={closeSolutions}
                  >
                    Services
                  </Link>
                </li>

                <li>
                  <Link
                    className={`dropdown-item ${isActive("/industrial-projects") ? "active" : ""}`}
                    to="/industrial-projects"
                    onClick={closeSolutions}
                  >
                    Industrial Projects
                  </Link>
                </li>

                <li>
                  <Link
                    className={`dropdown-item ${isActive("/iot-solution") ? "active" : ""}`}
                    to="/iot-solution"
                    onClick={closeSolutions}
                  >
                    IoT Solution
                  </Link>
                </li>
              </ul>
            </div>

            <Nav.Link
              as={Link}
              to="/career"
              onClick={closeSolutions}
              className={isActive("/career") ? "active" : ""}
            >
              Career
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contact"
              onClick={closeSolutions}
              className={isActive("/contact") ? "active" : ""}
            >
              Contact
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
