// src/pages/PowerPanel.jsx
import React, { useEffect, useRef } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Products.css";
import "../Services.css";

const services = [
  {
    title: "AC Drive Panel / Variable Frequency Drive Panel – ( VFD)",
    text: `We are one of the well-established VFD Panels Manufacturers situated in India. We manufacture VFD Panels for All type of Industry Such as Steel Industry, Pharma, Cement, Sugar, water etc..

We manufacture Siemens V20, V90, G120, S120, G130, ABB Drive, Fuji Drive Panels for Various application, Standalone or Line up as project and customer requirement.`,
    img: "/images/products/vfdpanel.png",
  },
  {
    title:
      "DC DRIVE",
    text: `DC drive technology is efficient, reliable, cost effective, operator friendly and relatively easy to implement. DC drive provides many advantages over AC drives, especially for regenerative and high power applications.

DC drives have been widely used in industrial drive applications in order to offer very precise control.`,
    img: "/images/products/dcdrive.png",
  },
  {
    title: "EOT Crane Panel",
    text: `Control Panel of EOT Crane is a steel box containing all the motor driving equipment such as VFDs, contactors, fuses, switches & all connections to limit switches.

This is the heart of the crane control system and is responsible for controlling all the electrical functions of the crane.`,
    img: "/images/products/eotcrane.png",
  },


];

export default function Drive() {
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
        <h2 className="services-title text-center mb-5">Drive Panel</h2>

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
