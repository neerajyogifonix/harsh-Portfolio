import { Container, Row, Col } from "react-bootstrap";
import {
  CodeSlash,
  Phone,
  Database,
  Terminal,
  ShieldLock,
} from "react-bootstrap-icons";

const items = [
  {
    icon: CodeSlash,
    title: "Frontend Development",
    desc: "Building modern UIs with HTML, CSS, JavaScript, and React.",
  },
  {
    icon: Phone,
    title: "Responsive Design",
    desc: "Mobile-first layouts that look great on every screen size.",
  },
  {
    icon: Terminal,
    title: "Python Basics",
    desc: "Learning Python for scripting, logic, and problem-solving.",
  },
  {
    icon: Database,
    title: "SQL & Databases",
    desc: "Practicing queries, schema design, and data fundamentals.",
  },
  {
    icon: ShieldLock,
    title: "Cyber Safety",
    desc: "Promoting safe online habits and scam awareness.",
  },
];

export const FocusAreas = () => {
  return (
    <section className="focus" id="focus">
      <Container>
        <Row className="align-items-end mb-4">
          <Col lg={8}>
            <h2>What I Do</h2>
            <p className="section-subtitle">
              A quick look at the areas I enjoy working on and improving.
            </p>
          </Col>
        </Row>
        <Row className="g-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Col key={item.title} xs={12} sm={6} lg={4}>
                <div className="glass-card focus-card">
                  <div className="focus-icon" aria-hidden="true">
                    <Icon size={26} />
                  </div>
                  <h3 className="h5">{item.title}</h3>
                  <p className="muted">{item.desc}</p>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};
