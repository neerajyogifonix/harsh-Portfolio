import { Col } from "react-bootstrap";
import { Link } from "react-router-dom";

export const ProjectCard = ({ title, description, imgUrl, href }) => {
  const cardStyle = {
    color: "white",
  };

  const card = (
    <div className="proj-imgbx">
      <img src={imgUrl} alt={title} />
      <div className="proj-txtx" style={cardStyle}>
        <h4 style={cardStyle}>{title}</h4>
        <span style={cardStyle}>{description}</span>
      </div>
    </div>
  );

  return (
    <Col xs={12} sm={6} md={4}>
      {
        href ? (
          href.startsWith("/") ? (
            <Link to={href} className="project-card-link" aria-label={`Open ${title}`}>
              {card}
            </Link>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="project-card-link"
              aria-label={`Open ${title}`}
            >
              {card}
            </a>
          )
        ) : (
          card
        )
      }
    </Col>
  );
};
