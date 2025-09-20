import React, { useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./OurSupply.css";

const data = [
  {
    section: "Automation Products",
    items: [
      { name: "SIMATIC S7-1200", img: "/supply/SIMATIC-S7-1200.webp" },
      { name: "S7-200 SMART PLC", img: "/supply/S7-200-SMART-PLC.jpg"},
      { name: "SIMATIC S7-1500", img: "/supply/SIMATIC-S7-1500.webp" },
      { name: "SIMATIC S7-400", img: "/supply/SIMATIC-S7-400.jpg" },
      { name: "SIMATIC - ET200SP", img: "/supply/SIMATIC-ET200SP.jpg" },
      { name: "SIMATIC S7-1500_R CPUs", img: "/supply/SIMATIC-S7-1500.jpg"},
    ],
  },
  {
    section: "Drives",
    items: [
      { name: "SINAMICS G120 Modular Vector Drives", img: "/supply/SINAMICS-G120-Mdoular-Vector-Drives.png" },
      { name: "Sinamics S120", img: "/supply/Sinamics-S120.jpg" },
      { name: "Sinamics DC Drives (6RA80)", img: "/supply/sinamics-dc-drives.jpg" },
      { name: "Servo V90", img: "/supply/Servo-V90.jpg" },
      { name: "Sinamics G130", img: "/supply/SINAMICS-G130.jpg" },
    ],
  },
  {
    section: "SIMATIC IPC & Air Circuit Breakers",
    items: [
      { name: "SIMATIC IPC", img: "/supply/SIMATICS-IPC.jpg" },
      { name: "Air Circuit Breakers", img: "/supply/Air-circuit-breakers-2.jpg" },
    ],
  },
  {
    section: "HMI & SCADA",
    items: [
      { name: "SIMATIC HMI", img: "/supply/SIMATIC-HMI-7.jpg" },
      { name: "Siemens SCADA - TIA V17 Prof / WinCC", img: "/supply/hmi tiav17.png" },
      { name: "WinCC SCADA Standard (v8.0)", img: "/supply/wincchmi.png" },
    ],
  },
  {
    section: "Motors",
    items: [
      { name: "Motor Encoders", img: "/supply/motorEncoder.webp" },
      { name: "Simotics - Efficient Motors", img: "supply/simotics-efficient-motors-6.jpg" },
    ],
  },
  {
    section: "Switchgears",
    items: [
      { name: "Switchgears", img: "/supply/switch-gears.jpg" },
    ],
  },
];

export default function OurSupply() {
  const containerRef = useRef(null);

  // IntersectionObserver for reveal effect
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !("IntersectionObserver" in window)) return;

    const items = container.querySelectorAll(".supply-item");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    items.forEach((it) => io.observe(it));
    return () => io.disconnect();
  }, []);

  return (
    <section className="our-supply py-5">
      <Container ref={containerRef}>
        <h2 className="supply-title mb-5 text-center">Our Supply</h2>

        {data.map((group, gi) => (
          <div className="supply-section mb-5" key={gi}>
            <h4 className="supply-section-title text-center">
              {group.section}
            </h4>
            <Row className="g-4">
              {group.items.map((item, idx) => (
                <Col key={idx} md={4} sm={6} xs={12}>
                  <div className="supply-item text-center p-3 rounded">
                    <div className="supply-thumb mb-3">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="img-fluid supply-img"
                      />
                    </div>
                    <div className="supply-name">{item.name}</div>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </Container>
    </section>
  );
}
