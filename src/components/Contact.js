import { Container, Row, Col } from "react-bootstrap";
import contactImg from "../assets/img/contact-img.svg";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Contact = () => {
  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) =>
                <img className={isVisible ? "animate__animated animate__zoomIn" : ""} src={contactImg} alt="Contact Us"/>
              }
            </TrackVisibility>
          </Col>
          <Col xs={12} md={6}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                <h2>Get In Touch</h2>
                <p className="contact-static-text">
                  This section is intentionally static for deployment stability on Vercel.
                  Reach out directly using the details below.
                </p>
                <Row className="g-3">
                  <Col xs={12}>
                    <div className="contact-static-card">
                      <span className="contact-static-label">Email</span>
                      <a href="mailto:rakshitabhatt04@gmail.com">rakshitabhatt04@gmail.com</a>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <div className="contact-static-card">
                      <span className="contact-static-label">Mobile</span>
                      <a href="tel:+916350625391">+91 63506 25391</a>
                    </div>
                  </Col>
                  <Col xs={12}>
                    <div className="contact-static-card">
                      <span className="contact-static-label">Availability</span>
                      <p>Open to internships and job opportunities.</p>
                    </div>
                  </Col>
                </Row>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
