import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="footer-cta align-items-center g-3">
          <Col lg={8}>
            <h3>Design that feels different, not just updated.</h3>
            <p>Harsh Kumar is the new identity across this portfolio.</p>
          </Col>
          <Col lg={4} className="text-lg-end">
            <a className="footer-cta-btn" href="mailto:harshk4866125@gmail.com">Email Harsh</a>
          </Col>
        </Row>
        <Row className="align-items-center g-3">
          <Col xs={12} md={6}>
            <div className="footer-brand">
              <span className="brand-mark">HK</span>
              <div>
                <p className="footer-name">Harsh Kumar</p>
                <p className="footer-meta">Frontend design • cyber awareness</p>
              </div>
            </div>
          </Col>
          <Col xs={12} md={6} className="text-center text-md-end">
            <div className="social-icon">
              <a href="mailto:harshk4866125@gmail.com" aria-label="Email">
                <img src={navIcon1} alt="" />
              </a>
              <a href="tel:9549415683" aria-label="Call">
                <img src={navIcon2} alt="" />
              </a>
              <Link to="/cybersecurity-awareness" aria-label="Cyber Safety">
                <img src={navIcon3} alt="" />
              </Link>
            </div>
            <p>© {new Date().getFullYear()} Harsh Kumar. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
