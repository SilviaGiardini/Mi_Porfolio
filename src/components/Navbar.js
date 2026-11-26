import React from "react";
import { Navbar as BootstrapNavbar, Nav, Container } from "react-bootstrap";
import logo from "../assets/favicon.ico";
import "./NavBar.css";

function Navbar() {
  return (
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" collapseOnSelect>
      <Container>
        <BootstrapNavbar.Brand
          href="#home"
          className="text-white"
          style={{ fontSize: "1.5rem" }}
        >
          <img src={logo} className="logo" alt="Logo de Silvia Giardini" />
          Portfolio
        </BootstrapNavbar.Brand>
        <BootstrapNavbar.Toggle aria-controls="responsive-navbar-nav" />
        <BootstrapNavbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#about" className="mx-3" style={{ fontSize: "1rem" }}>
              Sobre mí
            </Nav.Link>
            <Nav.Link href="#skills" className="mx-3" style={{ fontSize: "1rem" }}>
              Habilidades
            </Nav.Link>
            <Nav.Link
              href="#portfolio"
              className="mx-3"
              style={{ fontSize: "1rem" }}
            >
              Proyectos
            </Nav.Link>
            <Nav.Link
              href="#contact"
              className="mx-3"
              style={{ fontSize: "1rem" }}
            >
              Contactame
            </Nav.Link>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
