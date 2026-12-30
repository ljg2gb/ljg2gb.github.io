import Caption from "@/portfolio/components/Caption";

// Crop coordinates are in pixels on the original 1200 × 1600 sketchbook photos.
function Portrait({
  file,
  alt,
  x,
  y,
  width,
  height,
  rotate,
  bottomMargin = 0,
}) {
  const src = `/portfolio/portraits/${file}.jpg`;
  return (
    <div
      className="relative h-full overflow-hidden"
      style={{ aspectRatio: width / height }}
    >
      <img
        className="absolute max-w-none"
        src={src}
        alt={alt}
        style={{
          width: `${(1200 / width) * 100}%`,
          left: `${(-x / width) * 100}%`,
          top: `${(-y / height) * 100}%`,
          rotate,
        }}
      />

      {/* Use blank paper from below the handwriting for the lower margin. */}
      {bottomMargin > 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0"
          style={{
            height: `${(bottomMargin / height) * 100}%`,
            backgroundImage: `url(${src})`,
            backgroundSize: "173% auto",
            backgroundPosition: "76% 93%",
          }}
        />
      )}
    </div>
  );
}

export default function Portraits() {
  return (
    <figure className="m-auto">
      <div className="flex h-88 gap-8">
        <Portrait
          file="beach"
          alt="Pencil profile of a reclining face with eyes closed"
          x={204}
          y={96}
          width={896}
          height={774}
        />

        <Portrait
          file="self-portrait-mirror"
          alt="Mirror portrait drawn in a narrow rectangular frame"
          x={243}
          y={78}
          width={812}
          height={1288}
          bottomMargin={51}
          rotate="0.5deg"
        />

        <Portrait
          file="self-portrait-red"
          alt="Self-portrait in red wash inside a circle"
          x={110}
          y={390}
          width={926}
          height={900}
        />
      </div>

      <figcaption className="mt-5">
        <Caption
          title="Portrait Studies"
          medium="Pencil, watercolor"
          location="Seattle, WA"
          year="2026"
        />
      </figcaption>
    </figure>
  );
}
