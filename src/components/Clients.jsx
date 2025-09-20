import React from "react";
import { Container } from "react-bootstrap";
import "./Clients.css";

export default function Clients() {
  const logos = Array.from({ length: 21 }, (_, i) => `/clients/logo_${i + 1}.png`);

  return (
    <section className="clients-section py-5">
      <Container>
        <div className="section-heading-client text-center">
          <h1>Our Clients</h1>
        </div>

        <div className="clients-grid mt-5">
          {logos.map((logo, idx) => (
            <img
              key={idx}
              src={logo}
              alt={`Client ${idx + 1}`}
              className="client-logo"
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
