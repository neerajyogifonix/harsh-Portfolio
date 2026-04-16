import { Container, Row, Col } from "react-bootstrap";
import { HashLink } from "react-router-hash-link";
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
              <h1>About Rakshita Bhatt</h1>
              <p className="page-subtitle">
                Aspiring Software Developer focused on building clean, responsive, and user-friendly
                web experiences.
              </p>
              <div className="page-hero-actions">
                <HashLink className="btn btn-outline-light" to="/#projects">
                  View Projects
                </HashLink>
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
                <h2 className="h4">What I’m focused on</h2>
                <ul className="bullets">
                  <li>Responsive UI development with HTML, CSS, JavaScript, and React</li>
                  <li>Strengthening fundamentals in Python and SQL</li>
                  <li>Writing clean, maintainable code and improving daily</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">How I like to work</h2>
                <ul className="bullets">
                  <li>Start with clarity: goals, scope, and user flows</li>
                  <li>Build mobile-first layouts that scale smoothly</li>
                  <li>Iterate with feedback and polish the details</li>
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
                  <span className="pill">Python</span>
                  <span className="pill">SQL</span>
                </div>
                <p className="muted mt-3">
                  I’m continuously learning and building projects to strengthen these skills.
                </p>
              </div>
            </Col>
            <Col md={5}>
              <div className="glass-card contact-card">
                <h2 className="h4">Contact</h2>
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
