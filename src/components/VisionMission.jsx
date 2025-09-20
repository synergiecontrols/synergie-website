import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./VisionMission.css";

export default function VisionMission() {
  const core = [
    { letter: "S", title: "Service Excellence", desc: "We deliver outstanding service that exceeds client expectations through dedication and responsiveness." },
    { letter: "Y", title: "Yes-Minded Collaboration", desc: "We foster a proactive, can-do mindset and believe in the power of teamwork to overcome challenges and achieve excellence together." },
    { letter: "N", title: "Nurturing Relationships", desc: "We build long-term, trust-based relationships with clients, partners, and team members." },
    { letter: "E", title: "Ethical Integrity", desc: "We conduct business with honesty, fairness, and the highest ethical standards." },
    { letter: "R", title: "Reliability", desc: "We are dependable, consistent, and committed to delivering results on time, every time." },
    { letter: "G", title: "Growth Mindset", desc: "We embrace learning, adaptability, and continuous improvement at every level of the organization." },
    { letter: "I", title: "Integrated Teams", desc: "We promote a unified, cross-functional team culture—seamlessly aligning talent, technology, and process for maximum impact." },
    { letter: "E", title: "Empowerment", desc: "We empower our people and clients through knowledge, tools, and systems that enable success." },
  ];

  return (
    <>
      {/* Top: Vision & Mission (text right, image left) */}
      <section className="vision-mission-top py-5">
        <Container>
          <Row className="align-items-center gy-4">
            {/* right: Vision + Mission */}
            <Col lg={7}>
              <div className="section-block">
                <h4 className="section-heading"><span className="bar" />Our Vision</h4>
                <p className="lead text-muted">
                  To be a globally respected leader in industrial automation and control systems—driving innovation and delivering intelligent, reliable, and sustainable solutions that empower our customers to achieve operational excellence and accelerate digital transformation.
                </p>

                <h4 className="section-heading mt-4"><span className="bar" />Our Mission</h4>
                <p className="lead text-muted">
                  To build long-term partnerships by delivering exceptional service, deep technical expertise, and timely project execution.
                </p>

                <div className="mt-4">
                  <Button href="/contact" className="enquire-btn">Enquire Now &gt;</Button>
                </div>
              </div>
            </Col>

            {/* left: image */}
            <Col lg={5}>
              <div className="image-wrap shadow-sm rounded">
                <img
                  src="/images/vision_mission.jpg"
                  alt="Vision"
                  className="img-fluid rounded"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Bottom: Core Values */}
      <section className="core-values-section py-5">
        <Container>
          <h4 className="section-heading"><span className="bar" />S.Y.N.E.R.G.I.E. Core Values</h4>

          <div className="core-values-grid mt-4">
            {core.map((c, idx) => (
              <div className="core-card d-flex align-items-start" key={idx}>
                <div className="core-letter">{c.letter}</div>
                <div className="core-inline">
                  <span className="core-title">{c.title}</span>
                  <span className="core-desc text-muted"> – {c.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
