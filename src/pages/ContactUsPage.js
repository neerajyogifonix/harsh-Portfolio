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
              <h1>Let’s connect with Harsh Kumar</h1>
              <p className="page-subtitle">
                Reach out for a website refresh, frontend work, or a cybersecurity awareness page
                that needs a cleaner presentation.
              </p>
            </Col>
          </Row>
        </Container>
      </header>

      <Contact />
    </main>
  );
}
