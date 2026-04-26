import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ArrowRightCircle, PatchCheckFill, LightningChargeFill, WindowStack } from "react-bootstrap-icons";

export const AboutSection = () => {
  return (
    <section className="about section-shell" id="about">
      <Container>
        <Row className="align-items-end section-heading-row g-3">
          <Col lg={8}>
            <p className="section-kicker">Profile</p>
            <h2>Built to look sharper, feel cleaner, and read like a real brand.</h2>
          </Col>
          <Col lg={4} className="text-lg-end">
            <Link className="text-link" to="/about-us">
              More about Harsh <ArrowRightCircle size={18} />
            </Link>
          </Col>
        </Row>
        <Row className="g-4 mt-2">
          <Col lg={7}>
            <div className="surface surface-feature">
              <p>
                Harsh Kumar is the name across the site now. The content is repositioned around a
                modern digital identity with a focus on interfaces, motion, and practical security
                awareness.
              </p>
              <p>
                The redesign removes the old template feel and replaces it with a more editorial
                layout, deeper contrast, and more deliberate spacing.
              </p>
              <div className="pill-row mt-4">
                <span className="pill">UI structure</span>
                <span className="pill">Design systems</span>
                <span className="pill">Responsive layouts</span>
                <span className="pill">Cyber awareness</span>
              </div>
            </div>
          </Col>
          <Col lg={5}>
            <div className="surface stack-surface">
              <div className="stack-row">
                <LightningChargeFill size={22} />
                <div>
                  <h3>Fast visual decisions</h3>
                  <p>Clear hierarchy and less clutter.</p>
                </div>
              </div>
              <div className="stack-row">
                <WindowStack size={22} />
                <div>
                  <h3>Structured sections</h3>
                  <p>Each page now has its own rhythm.</p>
                </div>
              </div>
              <div className="stack-row">
                <PatchCheckFill size={22} />
                <div>
                  <h3>Reliable details</h3>
                  <p>Updated contact and identity across the app.</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
