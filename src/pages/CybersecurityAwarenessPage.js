import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export default function CybersecurityAwarenessPage() {
  return (
    <main className="page">
      <header className="page-hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={10}>
              <p className="page-kicker">Cybersecurity awareness</p>
              <h1>Everyday cyber habits that reduce risk fast</h1>
              <p className="page-subtitle">
                A cleaner, more practical guide for spotting scams, protecting accounts, and making
                safer decisions online.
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
                <h2 className="h4">Account protection</h2>
                <ul className="bullets">
                  <li>Use unique passwords for every important account</li>
                  <li>Turn on multi-factor authentication wherever it exists</li>
                  <li>Store passwords in a trusted password manager, not in notes</li>
                  <li>Check recovery email and phone details regularly</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Phishing and fake login pages</h2>
                <ul className="bullets">
                  <li>Do not trust urgency, threats, or surprise rewards</li>
                  <li>Check the sender and full web address before logging in</li>
                  <li>Use the official app or type the URL yourself when in doubt</li>
                  <li>Never send OTPs, passwords, or screen shares to unknown callers</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Device hygiene</h2>
                <ul className="bullets">
                  <li>Keep your browser, phone, and apps up to date</li>
                  <li>Install apps only from trusted stores and vendors</li>
                  <li>Use secure Wi-Fi when signing in to sensitive accounts</li>
                  <li>Review app permissions and remove anything unnecessary</li>
                </ul>
              </div>
            </Col>
            <Col md={6}>
              <div className="glass-card">
                <h2 className="h4">Privacy and sharing</h2>
                <ul className="bullets">
                  <li>Limit who can see your posts, stories, and account details</li>
                  <li>Do not share ID numbers, location routines, or private documents</li>
                  <li>Watch for cloned accounts and suspicious friend requests</li>
                  <li>Assume anything you post can be copied or forwarded</li>
                </ul>
              </div>
            </Col>
            <Col md={12}>
              <div className="glass-card">
                <h2 className="h4">Scam response checklist</h2>
                <ul className="bullets">
                  <li>Stop the conversation if someone pressures you to act fast</li>
                  <li>Do not move money, share OTPs, or install remote-access tools</li>
                  <li>Capture evidence and report the incident through the official channel</li>
                  <li>Change passwords and secure accounts right away if anything was exposed</li>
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
                  <li>Pause before clicking, paying, or sharing</li>
                  <li>Verify links, senders, and permissions</li>
                  <li>Enable MFA and keep apps updated</li>
                  <li>Keep OTPs private, always</li>
                </ul>
                <h3 className="h5 mt-3">If you think you’ve been scammed</h3>
                <ul className="bullets">
                  <li>Stop engaging and do not send more money or information</li>
                  <li>Change passwords and review account access immediately</li>
                  <li>Report it through your bank, wallet, or service provider quickly</li>
                </ul>
              </div>
            </Col>
            <Col lg={5}>
              <div className="glass-card">
                <h2 className="h4">Want a simple security checklist?</h2>
                <p className="muted">
                  Send a message and I can share a compact checklist for account review,
                  password hygiene, and scam spotting.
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
