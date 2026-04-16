import { Container, Row, Col } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/project-img1.png";
import projImg2 from "../assets/img/project-img2.png";
import projImg3 from "../assets/img/project-img3.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import 'animate.css';
import TrackVisibility from 'react-on-screen';

export const Projects = () => {

  const projects = [
    {
      title: "Portfolio Website",
      description: "React • Responsive UI",
      imgUrl: projImg1,
      href: "/"
    },
    {
      title: "Cyber Safety Tips",
      description: "Cybersecurity awareness page",
      imgUrl: projImg2,
      href: "/cybersecurity-awareness"
    },
    {
      title: "Contact Page",
      description: "Accessible contact form",
      imgUrl: projImg3,
      href: "/contact-us"
    },
    {
      title: "JavaScript UI Components",
      description: "Reusable UI patterns (in progress)",
      imgUrl: projImg1,
    },
    {
      title: "Python Utilities",
      description: "Small scripts and automations (in progress)",
      imgUrl: projImg2,
    },
    {
      title: "SQL Practice Projects",
      description: "Queries, schema design, and analysis (in progress)",
      imgUrl: projImg3,
    },
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col xs={12}>
            <TrackVisibility>
              {({ isVisible }) =>
              <div className={isVisible ? "animate__animated animate__fadeIn": ""}>
                <h2>Projects</h2>
                <p>A mix of portfolio features and practice projects. More links will be added as I publish work.</p>
                <Row>
                  {
                    projects.map((project, index) => (
                      <ProjectCard
                        key={index}
                        {...project}
                        />
                    ))
                  }
                </Row>
              </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="" />
    </section>
  )
}
