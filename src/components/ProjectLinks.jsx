import "./ProjectLinks.css";

function ProjectLinks({
  links = [],
  color = "#202020",
  hoverColor = "#ffffff",
}) {
  return (
    <div
      className="project-links"
      style={{
        "--link-color": color,
        "--link-hover-color": hoverColor,
      }}
    >
      {links.map((item) => (
        <a
          key={item.label}
          className="project-link-button"
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{item.label}</span>

          <span
            className="project-link-arrow"
            aria-hidden="true"
          >
            ↗
          </span>
        </a>
      ))}
    </div>
  );
}

export default ProjectLinks;