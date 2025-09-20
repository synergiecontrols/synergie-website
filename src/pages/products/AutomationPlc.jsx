// src/pages/PowerPanel.jsx
import React, { useEffect, useRef } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Products.css";
import "../Services.css";

const services = [
  {
    title: "PLC based Panels for Industrial Automation:",
    text: `We are engaged in the designing and manufacturing of PLC and Automation Panels that that are widely appreciated for longer service life and high efficiency. All these panels are hard wired, PLC based and electrically controlled and are used for various machines. Our PLC panels are well integrated with effective consulting and programming services for cutting edge remote communications.

Because of compact size and solid PLC logic, our PLC panels are taken as highly valuable over conventional relay based systems. We design, manufacture, and program PLC system for S7-200, S7-1500, S7-1200, S7-400, and S7-300, Siemens DCS (PCS7) Panels.`,
    img: "/images/products/plcpanel.png",
  },
  {
    title:
      "Control Desk:",
    text: `We design & manufacture highly advanced & efficient Control Desk and PLC (Programmable Logic Controller) Panels with the latest technology as per our client’s specification.

Control Desks are used to control processes remotely in any type of industrial plant/manufacturing unit and they come with the necessary protection devices, switches, push buttons & indicating lights to control the desired processes.`,
    img: "/images/products/controldesk.png",
  },
  {
    title: "Network Panel",
    text: `We provide Network Panels/Server Panels for Industry Servers, network components and Operation PC mounting to avoid unwanted access.`,
    img: "/images/products/networkpanel.png",
  },
  {
    title: "Remote IO Panel",
    text: `Distributed or remote I/O is typically deployed in a location separate from than the main controller.

As such, distributed I/O will typically have some level of computing power onboard to perform data processing, as well as the ability to turn outputs on and off independent of the main processor.`,
    img: "/images/products/remoteio.png",
  },

];

export default function AutomationPlc() {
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
        <h2 className="services-title text-center mb-5">Automation Plc Panel</h2>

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
