import React from 'react'
import Hero from "../components/Hero";
import WhyChooseUs from "../components/WhyChooseUs";
import Offerings from "../components/Offerings"

import Clients from "../components/Clients"
import VisionMission from "../components/VisionMission"
import { Container, Row, Col, Card } from 'react-bootstrap'

export default function Home() {
  return (
    <>
      <Hero />
          <div>
      {/* Why Choose Us Section */}
      <section className="py-5 bg-light">
        <Container>
          <h2 className="text-center mb-5 fw-bold">Why Choose Us?</h2>
          
          {/* Stats Row */}
          <Row className="text-center mb-5">
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm border-0 p-4"
              
               style={{ backgroundColor: "#4a90e2" , color:"white"}}
               >
                <h3 className="fw-bold">200+</h3>
                <p className="mb-0">Projects Completed</p>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm border-0 p-4"
               style={{ backgroundColor: "#4a90e2" , color:"white"}}>
                <h3 className="fw-bold">50+</h3>
                <p className="mb-0">Expert Employees</p>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-4">
              <Card className="shadow-sm border-0 p-4"
               style={{ backgroundColor: "#4a90e2" , color:"white"}}>
                <h3 className="fw-bold">20+</h3>
                <p className="mb-0">Years Experience</p>
              </Card>
            </Col>
            <Col md={3} sm={6} className="mb-4">
            <Card className="shadow-sm border-0 p-4 d-flex justify-content-center align-items-center flex-column"
             style={{ backgroundColor: "#4a90e2" , color:"white"}}>
                <img
                src="/licencee.png"   // make sure file is in public/
                alt="Licensee"
                height="40"
                width={50}
                className="mb-2"
                />
                <p className="mb-0 text-center">Licensee Company</p>
            </Card>
            </Col>

          </Row>

          {/* Description */}
          <Row className="justify-content-center">
            <Col md={10}>
                    <img
            src="/logo.png"   // put your logo file in "public/logo.png"
   
            height="60"       // adjust as needed
            className="d-inline-block align-top"
        />

                <p></p>


              <p className="lead text-justify">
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

                    <Row className="align-items-stretch mt-5">
            {/* Image Column */}
            <Col md={4}>
                <img
                src="images/slide_image1.png"
                alt="Hero"
                className="d-block w-100 rounded shadow-sm h-100"
                style={{ objectFit: "cover", transition: "0.5s" }}
                />
            </Col>

            {/* Text Column */}
            <Col
                md={8}
                className="d-flex flex-column justify-content-center text-white"
                style={{ backgroundColor: "#0d3b66", minHeight: "320px", padding: "2rem" }}
            >
                     <p className="lead">ADDRESS</p>
                <h3 className="display-7">
                Plot No – D-7/1, TTC Industrial Area, Turbhe MIDC Turbhe, Navi Mumbai -400 703
                </h3>
           
            </Col>
        
        </Row>

        </Container>
         <WhyChooseUs />

      

         <Container>
               <Offerings/>
               <VisionMission/>
               <Clients/>

         </Container>
      </section>
    </div>
    </>
  )
}
