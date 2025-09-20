import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";
import "./Career.css";

const HR_EMAIL = "hr@synergiecontrols.com";

const positions = [
  {
    id: "fitter-electrician",
    title: "Fitter / Electrician",
    summary: "Experienced fitters / electricians for panel assembly, wiring and on-site installations.",
    responsibilities: [
      "Panel assembly & wiring",
      "On-site installation and commissioning",
      "Routine maintenance and troubleshooting",
    ],
    qualifications: ["ITI / Diploma / Equivalent", "Hands-on experience in electrical panels", "Safety-first attitude"],
  },
  {
    id: "site-automation-engineer",
    title: "Site Automation Engineer",
    summary: "Site automation engineers for PLC/SCADA commissioning, testing and troubleshooting on customer sites.",
    responsibilities: [
      "PLC/SCADA commissioning and testing",
      "Field troubleshooting and program migration",
      "Coordinate with client teams and lead commissioning activities",
    ],
    qualifications: ["B.E. / Diploma in Electrical / Control / Instrumentation", "Experience with Siemens/other PLCs", "Good communication skills"],
  },
  {
    id: "sales-engineer",
    title: "Sales Engineer (Electrical Knowledge)",
    summary: "Technical sales role for industrial automation products and solutions — strong electrical background required.",
    responsibilities: [
      "Lead generation & solution selling",
      "Prepare technical proposals and BOMs",
      "Customer visits and product demos",
    ],
    qualifications: ["B.E. / Diploma (Electrical) or equivalent", "Prior sales experience in industrial automation preferred"],
  },
  {
    id: "purchase-store",
    title: "Purchase / Store Executive",
    summary: "Manage procurement of components, inventory control and supplier relations.",
    responsibilities: [
      "Procurement of electrical & automation components",
      "Inventory management and stock reconciliation",
      "Vendor coordination and purchase negotiations",
    ],
    qualifications: ["Graduate / Diploma", "Experience in procurement / storekeeping", "Good computer skills (Excel)"],
  },
];

export default function Career() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    message: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function buildMailto(formData) {
    const subject = encodeURIComponent(`Job Application: ${formData.position || "General"}`);
    let bodyLines = [
      `Name: ${formData.name || ""}`,
      `Email: ${formData.email || ""}`,
      `Phone: ${formData.phone || ""}`,
      ``,
      `Message:`,
      `${formData.message || ""}`,
      ``,
      `*Please attach your CV/resume in your email before sending.*`,
    ];
    const body = encodeURIComponent(bodyLines.join("\n"));
    return `mailto:${HR_EMAIL}?subject=${subject}&body=${body}`;
  }

  function handleSubmit(e) {
    e.preventDefault();
    // open the user's default mail client with pre-filled subject/body
    const mailto = buildMailto(form);
    window.location.href = mailto;
  }

  return (
    <Container className="career-page py-5">
      <h1 className="mb-3">Careers at Synergie Controls</h1>

      <p className="lead text-muted">
        Synergie Controls is a leading provider of industrial automation and control systems with 20+ years of domain experience. We hire people who are passionate about engineering, problem solving and delivering excellent customer outcomes.
      </p>

      <Row className="mt-4">
        <Col lg={7}>
          <h3 className="mb-3">Open Positions</h3>

          {positions.map((p) => (
            <Card className="mb-3 position-card" key={p.id}>
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <h5 className="mb-1">{p.title}</h5>
                    <p className="mb-2 text-muted">{p.summary}</p>

                    <div className="small">
                      <strong>Responsibilities:</strong>
                      <ul className="mb-2">
                        {p.responsibilities.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>

                      <strong>Qualifications:</strong>
                      <ul>
                        {p.qualifications.map((q, i) => (
                          <li key={i}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="text-end">
                    <Button
                      variant="outline-primary"
                      className="mb-2"
                      href={encodeURI(`mailto:${HR_EMAIL}?subject=Application%20for%20${p.title}`)}
                    >
                      Apply (Email)
                    </Button>

           
                  </div>
                </div>
              </Card.Body>
            </Card>
          ))}

          <hr />

          <p className="text-muted small">
            Prefer to send your CV directly? Email your CV and a short cover note to{" "}
            <a href={`mailto:${HR_EMAIL}`}>{HR_EMAIL}</a>. Please mention the role you are applying for in the subject line.
          </p>
        </Col>

        <Col lg={5}>
          <Card className="p-3 shadow-sm">
            <h4 className="mb-3">Apply Now</h4>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-2" controlId="name">
                <Form.Label>Name</Form.Label>
                <Form.Control required name="name" value={form.name} onChange={handleChange} />
              </Form.Group>

              <Form.Group className="mb-2" controlId="email">
                <Form.Label>Email</Form.Label>
                <Form.Control required type="email" name="email" value={form.email} onChange={handleChange} />
              </Form.Group>

              <Form.Group className="mb-2" controlId="phone">
                <Form.Label>Phone</Form.Label>
                <Form.Control name="phone" value={form.phone} onChange={handleChange} />
              </Form.Group>

              <Form.Group className="mb-2" controlId="position">
                <Form.Label>Position</Form.Label>
                <Form.Select name="position" value={form.position} onChange={handleChange}>
                  <option value="">-- Select position (or click Apply on a role) --</option>
                  {positions.map((p) => (
                    <option key={p.id} value={p.title}>{p.title}</option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3" controlId="message">
                <Form.Label>Short message / Cover note</Form.Label>
                <Form.Control as="textarea" rows={4} name="message" value={form.message} onChange={handleChange} />
              </Form.Group>

              <p className="small text-muted">When you submit, your mail client will open with a prefilled email. Please attach your CV/resume before sending.</p>

              <div className="d-grid">
                <Button type="submit" variant="warning">Send Application</Button>
              </div>
            </Form>
          </Card>

          <Card className="mt-3 p-3">
            <h6>Openings we usually hire for</h6>
            <ul className="mb-0">
              <li>Fitter / Electrician</li>
              <li>Site Automation Engineer (PLC / SCADA)</li>
              <li>Sales Engineer (electrical knowledge)</li>
              <li>Purchase / Store Executive</li>
              <li>Field Service Technician</li>
            </ul>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
