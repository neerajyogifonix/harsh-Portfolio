import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ArrowRightCircle, EnvelopePaper, Telephone } from 'react-bootstrap-icons';
import { Link } from "react-router-dom";

export const Banner = () => {
  const phrases = [
    "Frontend experiences with sharper structure",
    "Security-first storytelling and clean UI systems",
    "Responsive interfaces that feel intentional",
  ];

  const [activePhrase, setActivePhrase] = useState(0);

  useEffect(() => {
    const ticker = setInterval(() => {
      setActivePhrase((current) => (current + 1) % phrases.length);
    }, 2400);

    return () => { clearInterval(ticker) };
  }, [phrases.length]);

  return (
    <section className="banner banner-v2" id="home">
      <div className="banner-bg banner-bg-left" aria-hidden="true" />
      <div className="banner-bg banner-bg-right" aria-hidden="true" />
      <Container>
        <Row className="align-items-center g-5">
          <Col xs={12} lg={7}>
            <div className="banner-copy">
              <p className="tagline">Harsh Kumar • Digital Builder</p>
              <h1>
                Designing calm, bold web experiences that feel clear from the first scroll.
              </h1>
              <p className="hero-text">
                I build modern interfaces with a focus on clarity, motion, and user trust. This
                portfolio now blends a cleaner structure, stronger visuals, and updated content for
                every major section.
              </p>
              <div className="hero-phrase">
                <span className="hero-phrase-label">Current focus</span>
                <span className="hero-phrase-value">{phrases[activePhrase]}</span>
              </div>
              <div className="hero-actions">
                <Link className="btn btn-light btn-pill" to="/contact-us">
                  Contact Harsh <ArrowRightCircle size={20} />
                </Link>
                <Link className="btn btn-outline-light btn-pill" to="/cybersecurity-awareness">
                  Cyber Safety Guide
                </Link>
              </div>
              <div className="hero-contacts">
                <a href="mailto:harshk4866125@gmail.com">
                  <EnvelopePaper size={16} /> harshk4866125@gmail.com
                </a>
                <a href="tel:9549415683">
                  <Telephone size={16} /> 9549415683
                </a>
              </div>
            </div>
          </Col>
          <Col xs={12} lg={5}>
            <div className="hero-panel">
              <div className="hero-panel-card hero-panel-card-main">
                <span className="panel-kicker">Portfolio refresh</span>
                <h2>New look, new structure, same open route.</h2>
                <p>
                  The homepage now reads like a focused product landing page instead of a standard
                  template.
                </p>
              </div>
              <div className="hero-panel-grid">
                <div className="hero-mini-card">
                  <span>01</span>
                  <p>Cleaner hierarchy</p>
                </div>
                <div className="hero-mini-card">
                  <span>02</span>
                  <p>Smarter motion</p>
                </div>
                <div className="hero-mini-card">
                  <span>03</span>
                  <p>Updated identity</p>
                </div>
                <div className="hero-mini-card">
                  <span>04</span>
                  <p>Safer cyber copy</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}
