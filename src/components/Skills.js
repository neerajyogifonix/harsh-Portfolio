import { Container, Row, Col } from "react-bootstrap";
import { CodeSlash, Display, Braces, ShieldCheck, Diagram3, VectorPen } from "react-bootstrap-icons";

export const Skills = () => {
  const skills = [
    { icon: Display, title: "Frontend systems", text: "Reusable components, layout logic, and polished UI flow." },
    { icon: Braces, title: "JavaScript", text: "Interactive behavior, state handling, and small app logic." },
    { icon: CodeSlash, title: "HTML + CSS", text: "Responsive structure, spacing, contrast, and visual rhythm." },
    { icon: Diagram3, title: "React", text: "Component-driven builds with route-aware page structure." },
    { icon: ShieldCheck, title: "Cyber basics", text: "Safer browsing, phishing awareness, and privacy habits." },
    { icon: VectorPen, title: "Design polish", text: "Typography, spacing, and motion that support the content." },
  ];

  return (
    <section className="skills section-shell" id="skills">
      <Container>
        <Row className="align-items-end section-heading-row g-3">
          <Col lg={8}>
            <p className="section-kicker">Capabilities</p>
            <h2>Practical skills, presented as a system instead of a carousel.</h2>
          </Col>
        </Row>
        <Row className="g-4 mt-2">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <Col key={skill.title} xs={12} sm={6} lg={4}>
                <div className="surface skill-card">
                  <div className="skill-icon">
                    <Icon size={22} />
                  </div>
                  <h3>{skill.title}</h3>
                  <p>{skill.text}</p>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};
