import Caption from "@/portfolio/components/Caption";

export default function Portraits() {
  return (
    <figure className="my-auto">
      <div className="grid grid-cols-[288pt_1fr] gap-7">
        <img src="/portfolio/portraits/self-portrait.jpg" alt="Shaded self-portrait with a ribbon tied under the chin" />

        <div className="flex flex-col justify-between">
          <div className="grid grid-cols-[9fr_9fr_9fr_16fr] gap-4">
            <img src="/portfolio/portraits/self-portrait-bust.jpg" alt="Pencil self-portrait from the shoulders up" />

            <img src="/portfolio/portraits/self-portrait-mirror.jpg" alt="Mirror portrait drawn in a narrow rectangular frame" />

            <img src="/portfolio/portraits/self-portrait-red.jpg" alt="Self-portrait in red wash inside a circle" />

            <img src="/portfolio/portraits/henry.jpg" alt="Henry’s eyes reflected in a rearview mirror" />
          </div>

          <div className="grid grid-cols-[9fr_9fr_16fr] gap-4">
            <img src="/portfolio/portraits/beach.jpg" alt="Two profile sketches on a sketchbook page" />

            <img src="/portfolio/portraits/chris.jpg" alt="Line drawing of Chris reclining" />

            <img src="/portfolio/portraits/chris-sketches.jpg" alt="Quick sketches of Chris in several poses" />
          </div>
        </div>
      </div>

      <figcaption className="mt-5">
        <Caption title="Portrait Studies" medium="Drawing" />
      </figcaption>
    </figure>
  );
}
