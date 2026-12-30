// Positions follow the original 1008 × 612 pt sheets, shared by the viewer and print.
export default function Artwork({ file, alt, x, y, width, height }) {
  return (
    <img
      className="absolute"
      src={`/portfolio/2019/${file}`}
      alt={alt}
      style={{ left: `${x}pt`, top: `${y}pt`, width: `${width}pt`, height: `${height}pt` }}
    />
  );
}
