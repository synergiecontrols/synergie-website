// src/components/Offerings.jsx
import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function Offerings() {
  const sections = [
    {
      title: "Our Products",
      items: [
        "PLC based Panels for Industrial Automation",
        "Variable Frequency Drive Panel",
        "Power Control Center / Power Distribution Board Panels and Junction Boxes",
        "Motor Control Center / Intelligent MCC",
        "APFC Panel",
        "PC Console Desk",
        "Control Desk",
        "Soft Starter Panels",
        "HVAC Control System",
      ],
      img: "/images/our_product_homepage.jpg", // place your image in public/images/
    },
    {
      title: "Our Services",
      items: [
        "Annual maintenance Contract with or Without Electrical Spares",
        "Expansion / Retrofitting of Panels",
        "Process philosophy to PLC program logic",
        "Installation and Commissioning of Drive/PLC/Power Panels",
        "On Site / Remote Troubleshooting and Migration of Programmes",
        "Technology Conversion of Plants (DC to AC)",
        "SCADA / HMI Screen Development",
        "Complete Electrical Process Upgradation of Plants",
      ],
      img: "/images/our_services.jpeg",
    },
    {
      title: "Our Supply",
      items: [
        "PLC System",
        "SCADA",
        "Human Machine Interface",
        "VFD",
        "Power Distribution Components",
        "Motors",
      ],
      img: "/images/our_supply.jpeg",
    },
  ];

  return (
    <section className="py-5">
      <Container>
        {sections.map((section, idx) => (
          <Row
            key={idx}
            className="align-items-center my-5"
          >
            {/* Zigzag: odd rows image left, even rows image right */}
            <Col
              md={6}
              className={`mb-4 mb-md-0 ${
                idx % 2 === 0 ? "" : "order-md-2"
              }`}
            >
              <img
                src={section.img}
                alt={section.title}
                className="w-100 rounded shadow-sm"
                style={{ height: 400, objectFit: "cover" }}
              />
            </Col>
            <Col md={6} className={idx % 2 === 0 ? "" : "order-md-1"}>
              <h3 className="fw-bold mb-3" style={{ color: "#0d3b66" }}>
                {section.title}
              </h3>
              <ul className="list-unstyled">
                {section.items.map((item, i) => (
                  <li key={i} className="mb-2">
                    <i className="bi bi-check-circle-fill text-primary me-2"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </Col>
          </Row>
        ))}

      
      </Container>
    </section>
  );
}
