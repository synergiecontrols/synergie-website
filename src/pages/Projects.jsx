import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaCheckCircle } from "react-icons/fa"; // ✅ using react-icons
import "./Industries.css";


const tiles = [
  { key: "metal", title: "Metal Industry", img: "/images/industries/metal-large.png" },
  { key: "glass", title: "Glass Industry", img: "/images/industries/glass-large.png" },
  { key: "pharma", title: "Pharma Industry", img: "/images/industries/pharma-large.png" },
  { key: "material", title: "Package & Material Handling", img: "/images/industries/material-large.png" },
  { key: "special", title: "Special OEM Machine", img: "/images/industries/special-large.png" },
  { key: "paper", title: "Paper Industry", img: "/images/industries/paper-large.png" },
];

const details = [
  {
    key: "METAL INDUSTRY",
    img: "/images/industries/metal-small.jpg",
    points: [
      "Bar Mill Automation",
      "Wire Rod Mill Automation",
      "Section Mill Automation",
      "Flat Rolling Automation",
      "Cut to Length Automation",
      "Slitter Line & Rewinding Line Automation",
      "Furnaces",
    ],
  },
  {
    key: "GLASS INDUSTRY",
    img: "/images/industries/glass-small.png",
    points: ["Stacker area automation", "Glass furnace control", "Glass material handling"],
  },
  {
    key: "PHARMA INDUSTRY",
    img: "/images/industries/pharma-small.png",
    points: ["Bottle leak testing", "Bottle capping machines", "Bottle filling automation", "Labeling automation"],
  },
  {
    key: "MATERIAL HANDLING",
    img: "/images/industries/material-small.png",
    points: ["Conveyor belt systems", "Packing machines", "Material handling systems"],
  },
  {
    key: "SPECIAL ORM MACHINE",
    img: "/images/industries/special-small.png",
    points: ["Furnaces", "Shot blasting machines", "Wire drawing machines"],
  },
  {
    key: "PAPER INDUSTRY",
    img: "/images/industries/paper-small.png",
    points: ["Handling area automation", "Stacking area systems", "Processing machines"],
  },
];

export default function Industries() {
  return (
    <section className="industries-page py-5">
      <Container>
        <h2 className="text-center mb-2">Industries we've worked with</h2>
        <p className="lead text-center text-muted mb-5">
          A leading Siemens-based total automation solution provider, automation & AC/DC drives panel manufacturer and product supplier. We have expertise in Siemens systems across multiple industries.
        </p>

        {/* Top grid: 6 tiles with staggered animation */}
        <Row className="g-4 mb-5">
          {tiles.map((t, i) => (
            <Col key={t.key} lg={4} md={6} sm={12}>
              <div
                className="industry-tile text-center fade-in-tile"
                style={{ animationDelay: `${i * 0.15}s` }} // stagger
              >
                <div className="tile-image-wrap">
                  <img src={t.img} alt={t.title} className="tile-image" />
                </div>
                <div className="tile-title mt-2">{t.title}</div>
              </div>
            </Col>
          ))}
        </Row>
<section className="py-5 mt-5" style={{ backgroundColor: "#e6f2fb" }}>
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
                Portfolio Highlights : Diverse Offerings
                </h3>
                <p className="lead">
                   We provide solutions to meet all your manufacturing automation requirements. Our motive is to satisfy customers with the highest quality power control systems in accordance with their needs.

                </p>
              </Col>
            </Row>
</section>
    

       <div className="portfolio-details">
  <Row>
    {details.map((d) => (
      <Col key={d.key} lg={4} md={6} sm={12} className="mb-4 mt-5">
        <div className="detail-box">
          {/* Image */}
          <img src={d.img} alt={d.key} className="detail-img mb-3" />

          {/* Title */}
      <h5 className="detail-title mb-3" style={{ color: '#103864ff', fontSize:'1.5rem'}}>
  {d.key}
</h5>


          {/* Bullet points */}
          <ul className="detail-points text-start">
            {d.points.map((p, i) => (
              <li key={i}>
                <FaCheckCircle className="point-icon" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </Col>
    ))}
  </Row>
</div>

      </Container>
    </section>
  );
}
