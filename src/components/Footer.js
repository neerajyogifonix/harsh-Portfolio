import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/img/logo.svg";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="footer-cta align-items-center g-3">
          <Col lg={8}>
            <h3>Open to internships and job opportunities</h3>
            <p>Let's build responsive and user-friendly products together.</p>
          </Col>
          <Col lg={4} className="text-lg-end">
            <a className="footer-cta-btn" href="mailto:rakshitabhatt04@gmail.com">Email Rakshita</a>
          </Col>
        </Row>
        <Row className="align-items-center g-3">
          <Col xs={12} md={6}>
            <img src={logo} alt="Logo" />
            <p className="footer-name">Rakshita Bhatt • Aspiring Software Developer</p>
          </Col>
          <Col xs={12} md={6} className="text-center text-md-end">
            <div className="social-icon">
              <a href="mailto:rakshitabhatt04@gmail.com" aria-label="Email">
                <img src={navIcon1} alt="" />
              </a>
              <a href="tel:+916350625391" aria-label="Call">
                <img src={navIcon2} alt="" />
              </a>
              <Link to="/cybersecurity-awareness" aria-label="Cyber Safety">
                <img src={navIcon3} alt="" />
              </Link>
            </div>
            <p>© {new Date().getFullYear()} Rakshita Bhatt. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
