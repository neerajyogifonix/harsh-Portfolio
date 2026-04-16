import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function CybersecurityAwarenessPage() {
  return (
    <main className="page">
      <header className="page-hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={10}>
              <p className="page-kicker">Cybersecurity Awareness</p>
              <h1>Cyber Safety Tips for Students</h1>
              <p className="page-subtitle">
                Practical, easy-to-follow habits to stay safer online—especially on phones, social
                media, and public Wi‑Fi.
              </p>
            </Col>
          </Row>
        </Container>
      </header>

      <section className="page-section">
        <Container>
          <Row className="g-4">
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Password safety</h2>
                <ul className="bullets">
                  <li>Use long, unique passwords for every account</li>
                  <li>Enable multi‑factor authentication (MFA) whenever possible</li>
                  <li>Prefer a trusted password manager over reusing passwords</li>
                  <li>Avoid sharing passwords or saving them in plain notes</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Phishing awareness</h2>
                <ul className="bullets">
                  <li>Don’t click suspicious links—verify the sender first</li>
                  <li>Watch for urgency (“act now”), threats, or offers that feel too good</li>
                  <li>Check the real website address before logging in</li>
                  <li>When unsure, type the site manually instead of using the link</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Safe browsing</h2>
                <ul className="bullets">
                  <li>Keep your browser, phone, and apps up to date</li>
                  <li>Avoid downloading files from unknown sources</li>
                  <li>Use HTTPS sites and be careful on public Wi‑Fi</li>
                  <li>Log out from shared computers and don’t save passwords</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Social media privacy</h2>
                <ul className="bullets">
                  <li>Review privacy settings and limit who can see your posts</li>
                  <li>Avoid sharing sensitive details like address, ID, or daily schedules</li>
                  <li>Be careful with friend requests from unknown accounts</li>
                  <li>Think before posting: screenshots last forever</li>
                </ul>
              </div>
            </Col>
            <Col md={12}>
              <div className="glass-card">
                <h2 className="h4">OTP & scam awareness</h2>
                <ul className="bullets">
                  <li>Never share OTPs, PINs, or passwords—even with “support” calls</li>
                  <li>Verify payment requests with a trusted contact using a different channel</li>
                  <li>Don’t install “remote help” apps on someone else’s instructions</li>
                  <li>If you suspect a scam, stop, screenshot evidence, and report it</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <Row className="g-4">
            <Col lg={7}>
              <div className="glass-card">
                <h2 className="h4">Quick checklist</h2>
                <ul className="bullets">
                  <li>Pause before you click, pay, or share</li>
                  <li>Verify links, senders, and app permissions</li>
                  <li>Enable MFA and keep your apps updated</li>
                  <li>Keep OTPs private—always</li>
                </ul>
                <h3 className="h5 mt-3">If you think you’ve been scammed</h3>
                <ul className="bullets">
                  <li>Stop engaging and don’t send more money or information</li>
                  <li>Change passwords and enable MFA on important accounts</li>
                  <li>Contact your bank/UPI app and report the incident quickly</li>
                </ul>
              </div>
            </Col>
            <Col lg={5}>
              <div className="glass-card">
                <h2 className="h4">Want a simple security checklist?</h2>
                <p className="muted">
                  Send me a message and I can share a basic checklist to help you review your
                  account settings.
                </p>
                <Link className="btn btn-light w-100" to="/contact-us">
                  Contact
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </main>
  );
}
