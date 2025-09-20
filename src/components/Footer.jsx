import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">
          {/* Contact Info */}
          <Col md={4}>
            <h5 className="footer-heading">Contact Us</h5>
            <p>📞 Call : <a href="tel:+919820924052">+91 98209 24052</a></p>
            <p>📍 D7/1, TTC TURBHE MIDC,<br />Navi Mumbai 400703</p>
          </Col>

          {/* Useful Links */}
          <Col md={4}>
            <h5 className="footer-heading">Useful Links</h5>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/expertise">Our Expertise</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/career">Career</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </Col>

          {/* Services */}
          <Col md={4}>
            <h5 className="footer-heading">Our Services</h5>
            <ul className="footer-links">
              <li>Engineering & Commissioning</li>
              <li>System Up-Gradation</li>
              <li>Automation Software Development</li>
              <li>Annual Maintenance Contract (AMC)</li>
              <li>Automation Migration</li>
              <li>IoT Solution</li>
            </ul>
          </Col>
        </Row>

             <Row className="mt-4">
          <Col className="text-center text-light small">
            © {new Date().getFullYear()} Synergie Automation. All Rights Reserved.
          </Col>
        </Row>
      </Container>
 
    </footer>
  );
}
