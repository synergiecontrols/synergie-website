import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Alert } from "react-bootstrap";
import "./Contact.css";

const HR_EMAIL = "sales.synergie@synergiecontrols.com"; // main contact email

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function validate() {
    if (!form.name.trim()) return "Please enter your name.";
    if (!form.email.trim()) return "Please enter your email.";
    // basic email regex
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Please enter a valid email.";
    if (!form.message.trim()) return "Please enter a message.";
    return "";
  }

  function buildMailto(data) {
    const subject = encodeURIComponent(data.subject || "Website enquiry");
    const bodyLines = [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "-"}`,
      "",
      "Message:",
      data.message,
      "",
      "----",
      "Sent from website contact form",
    ];
    const body = encodeURIComponent(bodyLines.join("\n"));
    return `mailto:${HR_EMAIL}?subject=${subject}&body=${body}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setError("");
    const mailto = buildMailto(form);
    // open mail client
    window.location.href = mailto;
    // show friendly confirmation (user still must send mail with attachments)
    setSubmitted(true);
    // reset form after small delay
    setTimeout(() => {
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 400);
  }

  return (
    <Container className="contact-page py-5">
      <h1 className="mb-3">Contact Us</h1>

      {error && <Alert variant="danger">{error}</Alert>}
      {submitted && <Alert variant="success">Your message is ready in your email client — please attach your CV or files and send. Thank you!</Alert>}

      <Row className="gy-4">
        {/* Left: contact info + map */}
        <Col lg={5}>
          <div className="contact-card p-4">
            <h5>Contact Information</h5>
            <p className="mb-1"><strong>Phone:</strong> <a href="tel:+919820924052">+91 98209 24052</a></p>
            <p className="mb-1"><strong>Email:</strong> <a href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a></p>
            <p className="mb-1"><strong>Address:</strong><br />
              D7/1, TTC TURBHE MIDC, Turbhe, Navi Mumbai - 400703
            </p>

            <hr />

            <h6>Useful Links</h6>
            <ul className="contact-links">
              <li><a href="/">Home</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/expertise">Our Expertise</a></li>
              <li><a href="/about">About Us</a></li>
              <li><a href="/career">Career</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>

            <hr />

            <h6>Office Hours</h6>
            <p className="mb-0">Mon – Sat: 9:00 AM – 6:00PM</p> 
            <p className="mb-0">Mon – Sat: 10:00 AM – 7:00PM</p>

            <div className="mt-3 map-wrap">
              {/* Simple Google Maps iframe - replace the src query to point to your exact location */}
              <iframe
                title="Synergie Controls Location"
                src="https://www.google.com/maps?q=Plot+D-7/1+TTC+Turbhe+MIDC+Navi+Mumbai&output=embed"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>
        </Col>

        {/* Right: contact form */}
        <Col lg={7}>
          <div className="form-card p-4">
            <h5 className="mb-3">Send us a message</h5>
            <Form onSubmit={handleSubmit}>
              <Row className="g-3">
                <Col md={6}>
                  <Form.Group controlId="name">
                    <Form.Label>Your name</Form.Label>
                    <Form.Control name="name" value={form.name} onChange={handleChange} placeholder="Full name" />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="email">
                    <Form.Label>Email</Form.Label>
                    <Form.Control name="email" value={form.email} onChange={handleChange} type="email" placeholder="name@company.com" />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="phone">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9xxxxxxxxx" />
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group controlId="subject">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control name="subject" value={form.subject} onChange={handleChange} placeholder="Reason (e.g. hiring enquiry)" />
                  </Form.Group>
                </Col>

                <Col md={12}>
                  <Form.Group controlId="message">
                    <Form.Label>Message</Form.Label>
                    <Form.Control as="textarea" rows={6} name="message" value={form.message} onChange={handleChange} placeholder="Write your message here..." />
                  </Form.Group>
                </Col>

                <Col className="text-end">
                  <small className="text-muted d-block mb-2">When you submit, your mail client will open with a prefilled email. Please attach any files (CV, documents) before you send.</small>
                  <Button variant="primary" type="submit">Send email</Button>
                </Col>
              </Row>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
