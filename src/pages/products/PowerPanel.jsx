// src/pages/PowerPanel.jsx
import React, { useEffect, useRef } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Products.css";
import "../Services.css";

const services = [
  {
    title: "APFC Panel",
    text: `We provide a wide range of APFC Panels, commonly known as Automatic Power Factor Correction Panel, which is designed and manufactured in compliance with various industrial guidelines and standards.

These panels are appropriate to enable automatic maintenance of power to a system. Our range of APFC Panels is renowned for its excellent performance, safe usage and high efficiency. We also offer our APFC panels in customized forms as per the specifications of our clients.`,
    img: "/images/products/apfcpanel.png",
  },
  {
    title:
      "Power Control Center (PCC) / Power Distribution Board Panels and Junction Boxes",
    text: `Our range of PCC panels is widely used in power distribution in various processes and production in industries like Steel, Cement refineries, chemical plants, dairies, water refrigeration plants, power-distribution, control, ground-fault, protection and monitoring. These Power Distribution Panels are integrated with ground-fault circuit breakers in an enclosure having assembled circuit-breaker panel board with or without alarm contacts. PCC Panels are critical to an industry's electrical system for reliable distribution and protection.`,
    img: "/images/products/pccpanel.png",
  },
  {
    title: "Motor Control Center / Intelligent MCC",
    text: `MCC is a group of starter panels for a process plant of various drives (Motor Control Centre). The MCC Panel we provide is designed for easy assembly, installation and maintenance. It serves markets including Chemical, Petroleum, Paper, Steel, Pulp, Food, Beverage, Cement, Rubber, Plastic, Textile, Ceramic, Refrigeration and Mining. They are built for high reliability in operation and maintenance.`,
    img: "/images/products/mccpanel.png",
  },
  {
    title: "Soft Starter Panels",
    text: `Soft starter panels help protect the motor and connected equipment by limiting inrush current and providing a gradual ramp-up to full speed. They are ideal for applications where controlled startup is needed to avoid mechanical stress (conveyors, belt drives, etc.) and are a cost-effective alternative to VFDs where variable speed is not required.`,
    img: "/images/products/softstarter.png",
  },

];

export default function PowerPanel() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;

    const nodes = el.querySelectorAll(".service-row");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <section className="services-page py-5">
      <Container ref={ref}>
        <h2 className="services-title text-center mb-5">Power Panels</h2>

        {services.map((s, i) => {
          const imageLeft = i % 2 === 0;
          return (
            <Row
              className={`service-row align-items-center mb-5 ${
                imageLeft ? "" : "reverse"
              }`}
              key={i}
            >
              <Col md={6} className="p-3 service-media-col">
                <div className="service-media">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="service-image"
                    loading="lazy"
                  />
                </div>
              </Col>

              <Col md={6} className="p-3 service-content-col">
                <div className="service-content">
                  <h4 className="service-section-title">{s.title}</h4>
                  {s.subtitle && (
                    <h6 className="service-subtitle">{s.subtitle}</h6>
                  )}
                  <p className="service-text" style={{ whiteSpace: "pre-line" }}>
                    {s.text}
                  </p>
                  <div className="mt-3">
                    <Button variant="outline-primary" href="/contact">
                      Request Quote
                    </Button>
                  </div>
                </div>
              </Col>
            </Row>
          );
        })}

        <div className="review-cta text-center mt-5">
          <h5>Review Client</h5>
          <p className="text-muted">
            Want references or project case-studies? Contact us and we will
            share client references on request.
          </p>
          <Button variant="warning" href="/contact">
            Contact Us
          </Button>
        </div>
      </Container>
    </section>
  );
}
