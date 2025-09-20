// src/components/WhyChooseUs.jsx
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

// Example images, put your small icons in public folder
const featureIcons = [
  "commitment.png",
  "support.png",
 "quality.png",
 "concentrate.png",
];

export default function WhyChooseUs() {
  const features = [
    {
      title: "Commitment with integrity",
      description: "Compliance to international quality standards",
    },
    {
      title: "Talented resources",
      description: "Strong programs & project management skills",
    },
    {
      title: "20+ years experience",
      description: "Providing automated solutions to industrial sector.",
    },
    {
      title: "Customer focused",
      description: "Detailed analysis & understanding of customer requirements",
    },
  ];

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="text-center mb-5 fw-bold">Why Choose Us?</h2>

        <Row className="g-4 text-center">
          {features.map((feature, idx) => (
            <Col md={6} key={idx}>
              <Card className="shadow-sm h-100 p-3 d-flex align-items-start">
                <Card.Body className="d-flex align-items-start">
                  <img
                    src={featureIcons[idx]}
                    alt={feature.title}
                    height="40"
                    width="40"
                    className="me-3"
                  />
                  <div className="text-start">
                    <Card.Title className="fw-bold" style={{ fontSize: "30px", color: "#0C1E65" }}>
                      {feature.title}
                    </Card.Title>
                    <Card.Text>{feature.description}</Card.Text>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

       
      </Container>

      {/* What We Provide Section */}
<section className="py-5 mt-5" style={{ backgroundColor: "#e6f2fb" }}>
  <Container>
    <Row className="align-items-center">
      {/* Image Left */}
      <Col md={5} className="mb-4 mb-md-0">
        <img
          src="images\sticker-what we do.png"   // put your image in public/images
          alt="What we provide"
          className="img-fluid rounded "
        />
      </Col>

      {/* Text Right */}
      <Col md={7}>
        <h3 className="fw-bold mb-3" style={{ color: "#0C1E65"  }}>
          What we provide?
        </h3>
        <p className="lead">
          We provide solutions to meet all your Manufacturing Automation
          requirements. Our motive is to satisfy the customers with the highest
          quality power control systems in accordance with their needs.
        </p>
      </Col>
    </Row>
  </Container>
</section>

    </section>
    
  );
}
