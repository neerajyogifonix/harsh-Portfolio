import { Container, Row, Col } from "react-bootstrap";
import { EnvelopePaper, Telephone, SendCheck, GeoAlt } from "react-bootstrap-icons";

export const Contact = () => {
  return (
    <section className="contact section-shell" id="connect">
      <Container>
        <Row className="align-items-center g-4">
          <Col xs={12} lg={5}>
            <div className="surface contact-panel contact-panel-side">
              <p className="section-kicker">Contact</p>
              <h2>Direct lines for quick replies.</h2>
              <p>
                If you want to talk about design, frontend work, or an opportunity, use the details
                below.
              </p>
              <div className="contact-badges">
                <span><GeoAlt size={16} /> India</span>
                <span><SendCheck size={16} /> Open to opportunities</span>
              </div>
            </div>
          </Col>
          <Col xs={12} lg={7}>
            <div className="surface contact-panel">
              <div className="contact-static-card">
                <span className="contact-static-label">Name</span>
                <p>Harsh Kumar</p>
              </div>
              <div className="contact-grid mt-3">
                <div className="contact-static-card">
                  <span className="contact-static-label">Email</span>
                  <a href="mailto:harshk4866125@gmail.com">
                    <EnvelopePaper size={16} /> harshk4866125@gmail.com
                  </a>
                </div>
                <div className="contact-static-card">
                  <span className="contact-static-label">Phone</span>
                  <a href="tel:9549415683">
                    <Telephone size={16} /> 9549415683
                  </a>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
