import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./OurTeam.css";

export default function OurTeam() {
  const leaders = [
    {
      img: "/images/team1.jpg",
      title: "Managing Director",
      name: "Amar Mulatkar",
      tag: "20+ Years of Mastery in Industrial Automation",
      bio: `Mr. Amar Mulatkar is a very experienced person in his technical as well as entrepreneurial skills who has an extensive career spanning over 15 years in esteemed organizations like SIEMENS, Primetals, and SMS Group. And his knowledge base from his previous experiences in various industries. He is not only an extraordinary Entrepreneur but also is a visionary leader with over 20 years of industrial experience, his design and Technical skills combined with extensive sales experience has won him many compliments from his customers while selling Solutions and technology globally. He’s an alumnus of GCOE, Amaravati and has a degree in Electronics & Power Engineering, he completed his MBA in Marketing from Welingkar Institute of Management, Mumbai.

Positions Held:
Manager – Siemens Ltd ( Metal division–Long Rolling Products) ( 2007-2015)
Technical Manager – Primetals technologies ( Metal division– Long Rolling Products) (2015-2016)
Deputy General Manager – SMS Group India Long Rolling Product (2016-2018)
Founded Synergie Controls & Systems Pvt Ltd (2018)`
    },
    {
      img: "/images/team2.jpg",
      title: "Technical Director",
      name: "Mangesh Mhatre",
      tag: "18+ Years of Excellence in Industrial Automation",
      bio: `Mr. Mangesh Mhatre is a technical expert with an entrepreneurial mindset, boasting extensive experience in enhancing equipment rehabilitation and machine uptime using predictive modeling. His design skills, combined with profound technical expertise, have garnered numerous compliments from his customers while providing optimal technical solutions to various industries globally. He is an alumnus of Mumbai University and holds a degree in Electronics & Power Engineering.

Positions Held:

Manager – Siemens Ltd (Metal Division – Long Rolling Product) (2008-2015)
Technical Manager – Primetals Technologies (Metals Division – Long Rolling Product) (2015-2016)
Assistant General Manager – Uttam Galva Khopoli – CGL section (2016-2019)
Technical Director – Synergie Controls & Systems Pvt Ltd (2019).`
    }
  ];

  const heads = [
    { img: "/images/team3.jpg", name: "Bipin Mhatre", role: "Manager – Account, Finance & HR" },
    { img: "/images/team2.jpg", name: "Sanisa Pathare", role: "HR And Admin Executive" },
    { img: "/images/team2.jpg", name: "Pratik Zaparde", role: "Manager – Engineering & Commissioning" },
    { img: "/images/team2.jpg", name: "Seema Parit", role: "Sr. Sales Engineer" },
    { img: "/images/team4.jpg", name: "Swapnil Dhokale", role: "Sr. purchase executive" },
   

  ];

  return (
    <section className="our-team-section py-5">
      <Container>


        {/* Zig-zag leaders */}
        {leaders.map((p, i) => (
          <Row key={i} className={`align-items-center mb-5 leader-row ${i % 2 === 1 ? "reverse" : ""}`}>
            <Col md={5} className="leader-img-col">
              <div className="leader-img-wrap">
                <img src={p.img} alt={p.name} className="leader-img" />
              </div>
            </Col>
            <Col md={7} className="leader-text-col">
              <div className="leader-text">
                <div className="leader-role">{p.title}</div>
                <h3 className="leader-name">{p.name}</h3>
                <div className="leader-tag">{p.tag}</div>
                <p className="leader-bio mt-3">{p.bio}</p>
                {/* optional CTA per leader */}
                {/* <Button variant="outline-primary">View Profile</Button> */}
              </div>
            </Col>
          </Row>
        ))}

        {/* Heads grid: 3 per row on md+ */}
        <h3 className="sub-title mt-4 mb-3 text-center">Departments & Heads</h3>
        <Row className="g-4">
          {heads.map((h, idx) => (
            <Col key={idx} xs={12} sm={6} md={4}>
              <div className="head-card d-flex align-items-start p-3">
                <img src={h.img} alt={h.name} className="head-img me-3" />
                <div>
                  <div className="head-name">{h.name}</div>
                  <div className="head-role text-muted">{h.role}</div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}
