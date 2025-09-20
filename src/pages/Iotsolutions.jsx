import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button, Badge } from "react-bootstrap";
import "./IotSolution.css";

export default function IotSolution() {
  const [kpis, setKpis] = useState({ plants: 0, sensors: 0, alerts: 0 });
  useEffect(() => {
    const final = { plants: 12, sensors: 420, alerts: 8 };
    const duration = 900;
    const start = Date.now();
    const id = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / duration);
      setKpis({
        plants: Math.floor(final.plants * t),
        sensors: Math.floor(final.sensors * t),
        alerts: Math.floor(final.alerts * t),
      });
      if (t === 1) clearInterval(id);
    }, 30);
    return () => clearInterval(id);
  }, []);

  const product = {
    name: "Steel Plant Monitoring — Billet / Cobble Energy Monitoring",
    short:
      "Real-time monitoring and analytics platform for steel plants. Track energy consumption, detect delays, and receive automated Telegram / email reports.",
    highlights: [
      "Realtime energy metering for billets & cogging lines",
      "Per-line and per-shift energy consumption breakdown",
      "Delay & downtime detection with root-cause tags",
      "Automated daily/shift reports via Telegram / Email",
      "Historical trends, KPI dashboards and CSV exports",
      "Alarms & threshold notifications (SMS / Telegram / Email)",
      "Remote commissioning and secure VPN access",
    ],
    telegramNote:
      "We support sending summary and alert messages to Telegram channels or groups — quick setup with bot token and chat id.",
  };

  const contactEmail = "manage@synergiecontrols.com";
  const mailToDemo = `mailto:${contactEmail}?subject=${encodeURIComponent(
    "Request: IoT Solution Demo - Steel Plant Monitoring"
  )}&body=${encodeURIComponent(
    "Hello,\n\nI would like a demo / more information about the Steel Plant Monitoring IoT solution. Please contact me.\n\nRegards,\n"
  )}`;

  return (
    <section className="iot-page py-5">
      <Container>
        {/* First photo centered */}
        <div className="text-center mb-4">
          <img
            src="iot_image.jpg"
            alt="IoT - photo 1"
            className="iot-photo-small"
          />
        </div>

        <h1 className="iot-title text-center mb-4">Industrial IoT Solutions</h1>
        <p className="lead text-center text-muted mb-5">
          Design, deploy and scale IIoT systems for steel plants — energy
          monitoring, production delay analytics, alarm reporting and remote
          troubleshooting.
        </p>

        {/* Hero area: second photo + product summary */}
        <Row className="align-items-center mb-5 gx-4">
          <Col lg={12} className="mb-3">
            <img
              src="iot_kalika.png"
              alt="IoT - photo 2"
              className="iot-photo-large"
            />
          </Col>

          <Col lg={12}>
            <div className="product-box p-4 rounded">
              <h3 className="mb-2">{product.name}</h3>
              <p className="text-muted">{product.short}</p>

              <ul className="feature-list mb-3">
                {product.highlights.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>

              <p className="telegram-note">
                <strong>Telegram integration:</strong> {product.telegramNote}
              </p>

              <div className="d-flex gap-2 mt-3">
                <Button variant="primary" href={mailToDemo}>
                  Request Demo
                </Button>
                <Badge bg="info" className="align-self-center ms-2">
                  New
                </Badge>
              </div>
            </div>
          </Col>
           <Col lg={12} className="mb-3">
            <img
              src="iot_kalika2.png"
              alt="IoT - photo 2"
              className="iot-photo-large"
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
}
