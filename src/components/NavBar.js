import { useEffect, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { HashLink } from 'react-router-hash-link';
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { EnvelopePaper, Telephone } from "react-bootstrap-icons";

export const NavBar = () => {

  const [activeLink, setActiveLink] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    }

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, [])

  useEffect(() => {
    if (location.pathname === "/about-us") return setActiveLink("about-us");
    if (location.pathname === "/contact-us") return setActiveLink("contact-us");
    if (location.pathname === "/cybersecurity-awareness") return setActiveLink("cybersecurity-awareness");
    if (location.pathname !== "/") return setActiveLink("");

    switch (location.hash) {
      case "#skills":
        setActiveLink("skills");
        break;
      case "#projects":
        setActiveLink("projects");
        break;
      case "#connect":
        setActiveLink("connect");
        break;
      default:
        setActiveLink("home");
    }
  }, [location.pathname, location.hash]);

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
  }

  const handleNavSelection = (value) => {
    onUpdateActiveLink(value);
    if (window.innerWidth < 992) {
      setExpanded(false);
    }
  }

  return (
    <Navbar
      expand="lg"
      expanded={expanded}
      onToggle={(nextExpanded) => setExpanded(nextExpanded)}
      className={scrolled ? "scrolled" : ""}
    >
      <Container>
        <Navbar.Brand as={NavLink} to="/" end>
          <span className="brand-mark">HK</span>
          <span className="brand-copy">
            <strong>Harsh Kumar</strong>
            <small>Frontend design • cyber awareness</small>
          </span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav">
          <span className="navbar-toggler-icon"></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link
              as={NavLink}
              to="/"
              end
              className={activeLink === 'home' ? 'active navbar-link' : 'navbar-link'}
              onClick={() => handleNavSelection('home')}
            >
              Home
            </Nav.Link>
            <Nav.Link
              as={HashLink}
              to="/#skills"
              className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'}
              onClick={() => handleNavSelection('skills')}
            >
              Skills
            </Nav.Link>
            {/* <Nav.Link
              as={HashLink}
              to="/#projects"
              className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'}
              onClick={() => onUpdateActiveLink('projects')}
            >
              Projects
            </Nav.Link> */}
            <Nav.Link
              as={NavLink}
              to="/about-us"
              className={activeLink === 'about-us' ? 'active navbar-link' : 'navbar-link'}
              onClick={() => handleNavSelection('about-us')}
            >
              About
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/cybersecurity-awareness"
              className={activeLink === 'cybersecurity-awareness' ? 'active navbar-link' : 'navbar-link'}
              onClick={() => handleNavSelection('cybersecurity-awareness')}
            >
              Cyber Safety
            </Nav.Link>
            <Nav.Link
              as={NavLink}
              to="/contact-us"
              className={activeLink === 'contact-us' ? 'active navbar-link' : 'navbar-link'}
              onClick={() => handleNavSelection('contact-us')}
            >
              Contact
            </Nav.Link>
          </Nav>
          {/* <span className="navbar-text">
            <div className="social-icon">
              <a href="mailto:harshk4866125@gmail.com" aria-label="Email">
                <EnvelopePaper size={16} />
              </a>
              <a href="tel:9549415683" aria-label="Call">
                <Telephone size={16} />
              </a>
            </div>
            <button
              className="vvd"
              onClick={() => {
                navigate('/contact-us');
                if (window.innerWidth < 992) {
                  setExpanded(false);
                }
              }}
            >
              <span>Let’s Connect</span>
            </button>
          </span> */}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}
