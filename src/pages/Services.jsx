import React, { useEffect, useRef } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Services.css";

const services = [
  {
    title: "ENGINEERING & COMMISSIONING",
    subtitle: "Complete engineering, panel design, manufacturing & on-site support",
    text: `Provide the complete engineering and commissioning services support to various OEM and industry in India and abroad. Automation and VFD Panel Designing, engineering and manufacturing. Remote commissioning, troubleshooting support.`,
    img: "/images/services/engineering-commissioning.png",
  },
  {
    title: "SYSTEM UPGRADATION",
    subtitle: "Upgrade obsolete PLCs, drives and automation systems",
    text: `Upgrade solutions for obsolete systems such as PLC upgrade, drive upgrade.
S7-200 upgrade to S7-1200, S7-300/400 upgrade to latest TIA Portal/Simatic. S-5 to S-7 migration. Sinamics DC Master 6RA70 → 6RA80, Micro master upgrades.`,
    img: "/images/services/system-upgradation.png",
  },
  {
    title: "AUTOMATION SOFTWARE DEVELOPMENT",
    subtitle: "PLC, HMI and SCADA software engineering",
    text: `PLC software development, HMI/SCADA development for various industrial applications on Siemens platforms.
Siemens DCS upgrades/migration: PCS7 V6/7 → V9.1, Step 7 V5.2 → V5.6, WinCC 6/7 → WinCC 8.0, OS migrations (XP/7 → 10/11).`,
    img: "/images/services/software-development.png",
  },
  {
    title: "AUTOMATION MIGRATION",
    subtitle: "Full migration services for PCS7, WinCC, Step 7 & HMI",
    text: `Simatic PCS7 migration (V6.0 → V9.x), WinCC migration (v5 → v7.5), Step 7 software migration (V5.2 → V5.6), HMI and other software migrations including migration from Step 7 to TIA.`,
    img: "/images/services/automation-migration.png",
  },
  {
    title: "IOT SOLUTION",
    subtitle: "IIoT architecture, data collection & analytics",
    text: `Industrial IoT is an ecosystem of devices, sensors and apps that collect, monitor and analyze data from operations. We help design IIoT solutions to increase visibility and improve troubleshooting and maintenance capabilities.`,
    img: "/images/services/iot-solution.png",
  },
];

export default function Services() {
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
        <h2 className="services-title text-center mb-5">Our Services</h2>

        {services.map((s, i) => {
          const imageLeft = i % 2 === 0;
          return (
            <Row
              className={`service-row align-items-center mb-5 ${imageLeft ? "" : "reverse"}`}
              key={i}
            >
              <Col md={6} className="p-3 service-media-col">
                <div className="service-media">
                  <img src={s.img} alt={s.title} className="service-image" />
                </div>
              </Col>

              <Col md={6} className="p-3 service-content-col">
                <div className="service-content">
                  <h4 className="service-section-title">{s.title}</h4>
                  <h6 className="service-subtitle">{s.subtitle}</h6>
                  <p className="service-text">{s.text}</p>
                  <div className="mt-3">
                    <Button variant="outline-primary" href="/contact">Request Quote</Button>

                  </div>
                </div>
              </Col>
            </Row>
          );
        })}

        <div className="review-cta text-center mt-5">
          <h5>Review Client</h5>
          <p className="text-muted">Want references or project case-studies? Contact us and we will share client references on request.</p>
          <Button variant="warning" href="/contact">Contact Us</Button>
        </div>
      </Container>
    </section>
  );
}
