import Caption from "@/portfolio/components/Caption";

// Crop coordinates are in pixels on the original 1200 × 1600 sketchbook photos.
function Portrait({ file, alt, x, y, width, height }) {
  return (
    <div className="relative h-full overflow-hidden" style={{ aspectRatio: width / height }}>
      <img
        className="absolute max-w-none"
        src={`/portfolio/portraits/${file}.jpg`}
        alt={alt}
        style={{
          width: `${(1200 / width) * 100}%`,
          left: `${(-x / width) * 100}%`,
          top: `${(-y / height) * 100}%`,
        }}
      />
    </div>
  );
}

export default function Portraits() {
  return (
    <figure className="m-auto">
      <div className="flex h-88 gap-8">
        <Portrait
          file="self-portrait-mirror"
          alt="Mirror portrait drawn in a narrow rectangular frame"
          x={104} y={62} width={1044} height={1458}
        />

        <Portrait
          file="self-portrait-red"
          alt="Self-portrait in red wash inside a circle"
          x={110} y={390} width={926} height={900}
        />

        <Portrait
          file="beach"
          alt="Pencil profile of a reclining face with eyes closed"
          x={204} y={96} width={896} height={774}
        />
      </div>

      <figcaption className="mt-5">
        <Caption title="Portrait Studies" medium="Drawing" />
      </figcaption>
    </figure>
  );
}
