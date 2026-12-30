export default function Caption({ title, medium, year, children, x, y, width, align }) {
  const position = x === undefined ? undefined : {
    position: "absolute",
    left: `${x}pt`,
    top: `${y}pt`,
    width: `${width}pt`,
    textAlign: align,
  };

  return (
    <div className="project-caption" style={position}>
      <h3>{title}</h3>

      <p>{medium}</p>

      {year && <p className="italic">{year}</p>}

      {children && <p className="project-description">{children}</p>}
    </div>
  );
}
