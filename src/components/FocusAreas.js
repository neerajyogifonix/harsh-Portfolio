import { Container, Row, Col } from "react-bootstrap";
import {
  CodeSlash,
  Database,
  Terminal,
  ShieldLock,
  Palette,
  Cursor,
} from "react-bootstrap-icons";

const items = [
  {
    icon: Cursor,
    title: "UI direction",
    desc: "Intentional layouts, bold spacing, and a cleaner first impression.",
  },
  {
    icon: Palette,
    title: "Visual identity",
    desc: "A refreshed color system that makes the site feel new at a glance.",
  },
  {
    icon: Terminal,
    title: "Motion cleanup",
    desc: "Simpler animation patterns that are less fragile and easier to read.",
  },
  {
    icon: Database,
    title: "Content structure",
    desc: "Section ordering that feels closer to a modern portfolio homepage.",
  },
  {
    icon: ShieldLock,
    title: "Cyber safety",
    desc: "Better awareness content with practical habits and cleaner framing.",
  },
  {
    icon: CodeSlash,
    title: "Scalable sections",
    desc: "Reusable cards and panels that can grow with future updates.",
  },
];

export const FocusAreas = () => {
  return (
    <section className="focus section-shell" id="focus">
      <Container>
        <Row className="align-items-end section-heading-row g-3 mb-3">
          <Col lg={8}>
            <p className="section-kicker">Focus areas</p>
            <h2>What this redesign is trying to say.</h2>
          </Col>
        </Row>
        <Row className="g-4">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <Col key={item.title} xs={12} sm={6} lg={4}>
                <div className="surface focus-card">
                  <div className="focus-icon" aria-hidden="true">
                    <Icon size={26} />
                  </div>
                  <h3 className="h5">{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};
