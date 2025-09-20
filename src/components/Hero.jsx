import React, { useState, useEffect } from "react";
import { Container, Button } from "react-bootstrap";

const images = [

  "images/SLIDER2.jpg",
  "/images/slide_image1.jpg",
  "images/SLIDER2.jpg",
  "images/slide_image2.jpg",
  "images/SLIDER2.jpg",
    "images/SLIDER2.jpg",
];

export default function Hero({
  title = "Welcome to Synergie Controls",
  subtitle = "Industrial Automation Solution is true excellence of Synergie",
  exp = "20+ YEARS OF EXPERIENCE",
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 2000); // change every 2s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero position-relative">
      {/* Full-width image */}
      <img
        src={images[index]}
        alt="Hero"
        className="w-100"
        style={{ height: "500px", objectFit: "cover", transition: "0.5s" }}
      />

      {/* Overlay container */}
      <Container
        className="position-absolute top-50 start-50 translate-middle text-white text-center"
        style={{ zIndex: 2 }}
      >
        <h1 className="display-4 fw-bold">{title}</h1>
        <p className="lead">{subtitle}</p>
        <p className="lead">{exp}</p>
        <Button href="/contact" variant="primary" className="me-2">
          Get in touch
        </Button>
      </Container>

      {/* Optional overlay dark layer for better readability */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: "rgba(3, 32, 66, 0.61)", zIndex: 1 }}
      ></div>
    </div>
  );
}
