import Caption from "@/portfolio/components/Caption";

export function JointStudies() {
  return (
    <figure className="my-auto">
      <div className="grid grid-cols-[504pt_1fr] gap-6">
        <img
          src="/portfolio/honeycomb/building-block.jpg"
          alt="A hollow cardboard column fitted through one end of a double hexagonal joint"
        />

        <div className="grid grid-cols-2 gap-6">
          <img
            src="/portfolio/honeycomb/anchor-detail.jpg"
            alt="Short hexagonal columns linked around the base of a tree"
          />

          <img
            src="/portfolio/honeycomb/canopy-window.jpg"
            alt="Interlocking cardboard pieces bridging an opening at the top of the wall"
          />

          <div className="col-span-2 flex items-center gap-6">
            <img
              className="w-24"
              src="/portfolio/honeycomb/poster.jpg"
              alt="Studio presentation board showing joint iterations, site drawings, and the assembly sequence"
            />

            <p className="project-description">
              At the base, the joints linked columns around a tree trunk. Overhead, the cardboard
              pieces opened into a canopy that let light through.
            </p>
          </div>
        </div>
      </div>

      <figcaption className="mt-5">
        <Caption title="Joint Studies" medium="Recycled cardboard" location="Charlottesville, VA">
          Undergraduate architecture studio, group project.
        </Caption>
      </figcaption>
    </figure>
  );
}

export function Assembly() {
  return (
    <figure className="my-auto">
      <div className="grid grid-cols-[534pt_1fr] gap-6">
        <img
          src="/portfolio/honeycomb/construction-1.jpg"
          alt="An opening between the curved cardboard walls leads into the enclosure"
        />

        <div className="grid grid-cols-2 gap-6">
          <img
            src="/portfolio/honeycomb/construction-2.jpg"
            alt="The freestanding wall between two trees, seen from outside"
          />

          <img
            src="/portfolio/honeycomb/canopy-detail.jpg"
            alt="Sunlight filtering through the gaps between the folded canopy pieces"
          />

          <img
            src="/portfolio/honeycomb/detail.jpg"
            alt="Dappled light across the stacked columns beside a tree"
          />

          <img
            src="/portfolio/honeycomb/teardown.jpg"
            alt="A pile of hexagonal cardboard tubes and connectors after disassembly"
          />
        </div>
      </div>

      <figcaption className="mt-5">
        <Caption title="Assembly and Installation" medium="Recycled cardboard" location="Charlottesville, VA">
          Undergraduate architecture studio, group project.
        </Caption>
      </figcaption>
    </figure>
  );
}
