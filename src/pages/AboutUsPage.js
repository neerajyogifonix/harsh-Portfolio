import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FocusAreas } from "../components/FocusAreas";

export default function AboutUsPage() {
  return (
    <main className="page">
      <header className="page-hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={9}>
              <p className="page-kicker">About</p>
              <h1>About Harsh Kumar</h1>
              <p className="page-subtitle">
                A redesigned portfolio identity built around stronger contrast, cleaner spacing,
                and more deliberate storytelling.
              </p>
              <div className="page-hero-actions">
                <Link className="btn btn-outline-light" to="/#skills">
                  View skills
                </Link>
                <Link className="btn btn-light" to="/contact-us">
                  Contact
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </header>

      <section className="page-section">
        <Container>
          <Row className="g-4">
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">What this site now focuses on</h2>
                <ul className="bullets">
                  <li>Sharper visual identity with a different color and spacing system</li>
                  <li>Clearer section hierarchy and a more confident page composition</li>
                  <li>Updated personal details and refreshed contact pathways</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">How I like to work</h2>
                <ul className="bullets">
                  <li>Start with one strong concept and build the system around it</li>
                  <li>Prefer readable motion over noisy animation</li>
                  <li>Keep the layout easy to scan on small and large screens</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <Row className="g-4">
            <Col md={7}>
              <div className="glass-card">
                <h2 className="h4">Skills snapshot</h2>
                <div className="pill-row">
                  <span className="pill">HTML</span>
                  <span className="pill">CSS</span>
                  <span className="pill">JavaScript</span>
                  <span className="pill">React</span>
                  <span className="pill">Cyber hygiene</span>
                </div>
                <p className="muted mt-3">
                  The portfolio now uses these skills as the visual backbone, not just as a list.
                </p>
              </div>
            </Col>
            <Col md={5}>
              <div className="glass-card contact-card">
                <h2 className="h4">Contact</h2>
                <div className="contact-row">
                  <span className="contact-label">Email</span>
                  <a className="contact-value" href="mailto:harshk4866125@gmail.com">
                    harshk4866125@gmail.com
                  </a>
                </div>
                <div className="contact-row">
                  <span className="contact-label">Mobile</span>
                  <a className="contact-value" href="tel:9549415683">
                    9549415683
                  </a>
                </div>
                <Link className="btn btn-light w-100 mt-3" to="/contact-us">
                  Send a message
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <FocusAreas />
    </main>
  );
}
