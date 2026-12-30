import Caption from "@/portfolio/components/Caption";

export default function Photography() {
  return (
    <figure className="my-auto">
      <div className="grid h-150 grid-cols-[1.13fr_1fr_1fr] grid-rows-2 gap-6 *:size-full *:object-contain">
        <img
          src="/portfolio/photography/casapueblo.jpg"
          alt="White terraces of Casapueblo surrounding a turquoise pool above the sea"
        />

        <img
          src="/portfolio/photography/denver-art-museum.jpg"
          alt="A visitor walking between the angular metal walls of the Denver Art Museum"
        />

        <img
          className="row-span-2"
          src="/portfolio/photography/trasheater.jpg"
          alt="A tall trash bin against a bare wall, with stripes of light across the floor"
        />

        <img
          src="/portfolio/photography/corner.jpg"
          alt="Bare branches forming a sharp peak against a pale sky"
        />

        <img
          src="/portfolio/photography/stoplight-in-sunlight.jpg"
          alt="Traffic lights silhouetted against intersecting contrails at dusk"
        />
      </div>

      <figcaption className="mt-5">
        <Caption title="Light and Form" medium="Photography" />
      </figcaption>
    </figure>
  );
}
