export default function Caption({ title, medium, location, year, children, x, y, width, align }) {
  const placeAndYear = [location, year].filter(Boolean).join(" ");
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

      {placeAndYear && <p className="italic">{placeAndYear}</p>}

      {children && <p className="project-description">{children}</p>}
    </div>
  );
}
