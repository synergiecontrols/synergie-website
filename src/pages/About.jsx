import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import VisionMission from '../components/VisionMission'

export default function About() {
  return (
    <Container>
      <Row className="justify-content-center">
        <Col md={10}>
          <img
            src="/logo.png"   // put your logo file in "public/logo.png"
            height="60"
            className="d-inline-block align-top"
            alt="Synergie Logo"
          />

          <p className="lead text-justify mt-5">
            With a rich 20-year history, <b>Synergie</b> is a leading provider of 
            Industrial Automation Systems. Our expertise, cultivated in prestigious 
            German companies like Siemens, Primetals, and SMS group, distinguishes 
            us in delivering top-tier solutions. From automation selection to final 
            acceptance, we excel in meticulous project execution, ensuring perfection.
          </p>
          <p className="lead text-justify">
            Synergie’s unwavering commitment to customer satisfaction drives us to 
            not only meet but exceed client expectations. Specializing in 
            Manufacturing Automation, we offer tailor-made power control systems, 
            setting a quality benchmark in the industry.
          </p>
          <p className="lead text-justify">
            We have enduring partnerships with reputed German Companies like Siemens, 
            Primetals & SMS group. <b>Synergie Control</b> emphasizes our commitment 
            to maintaining superior quality standards. Choose Synergie for an 
            expedition marked by expertise, unwavering dedication, and a pledge to 
            surpass customer expectations.
          </p>
        </Col>
      </Row>

      {/* Vision & Mission Section */}
      <VisionMission />
    </Container>
  )
}
