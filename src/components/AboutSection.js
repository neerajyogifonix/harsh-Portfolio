import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ArrowRightCircle } from "react-bootstrap-icons";

export const AboutSection = () => {
  return (
    <section className="about" id="about">
      <Container>
        <Row className="align-items-center g-4">
          <Col lg={7}>
            <h2>About Me</h2>
            <p>
              I’m Rakshita Bhatt—an aspiring software developer who enjoys building clean interfaces,
              learning new technologies, and improving a little every day.
            </p>
            <p>
              I’m especially interested in frontend development, and I’m also strengthening my
              fundamentals in Python and SQL.
            </p>
            <div className="about-actions">
              <Link className="btn btn-outline-light" to="/about-us">
                More about me <ArrowRightCircle size={20} />
              </Link>
              <Link className="btn btn-light" to="/contact-us">
                Contact
              </Link>
            </div>
          </Col>
          <Col lg={5}>
            <div className="glass-card">
              <h3 className="h5">Quick highlights</h3>
              <ul className="bullets">
                <li>Mobile-first, responsive layouts</li>
                <li>Clean code and consistent UI</li>
                <li>Strong focus on fundamentals and learning</li>
              </ul>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
