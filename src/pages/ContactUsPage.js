import { Container, Row, Col } from "react-bootstrap";
import { Contact } from "../components/Contact";

export default function ContactUsPage() {
  return (
    <main className="page">
      <header className="page-hero page-hero-compact">
        <Container>
          <Row className="g-4 align-items-center">
            <Col lg={8}>
              <p className="page-kicker">Contact</p>
              <h1>Let’s connect</h1>
              <p className="page-subtitle">
                Have an opportunity, project idea, or just want to say hi? Send a message and I’ll
                get back to you.
              </p>
            </Col>
            {/* <Col lg={4}>
              <div className="glass-card contact-card">
                <div className="contact-row">
                  <span className="contact-label">Email</span>
                  <a className="contact-value" href="mailto:rakshitabhatt04@gmail.com">
                    rakshitabhatt04@gmail.com
                  </a>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Mobile</span>
                  <a className="contact-value" href="tel:+916350625391">
                    +91 63506 25391
                  </a>
                </div>
              </div>
            </Col> */}
          </Row>
        </Container>
      </header>

      <Contact />
    </main>
  );
}
