import Caption from "@/portfolio/components/Caption";

export default function DomesticSpaces() {
  return (
    <div className="my-auto grid grid-cols-4 gap-6">
      <figure className="col-span-3">
        <div className="grid grid-cols-3 gap-6">
          <img
            src="/portfolio/domestic-spaces/2444C_living.jpg"
            alt="View down the stairs into the living room, with a leather sofa beside the front door"
          />

          <img
            src="/portfolio/domestic-spaces/2444C_living_2.jpg"
            alt="Album covers displayed on two narrow shelves above the sofa"
          />

          <img
            src="/portfolio/domestic-spaces/2444C_room.jpg"
            alt="A long wooden desk spanning the bedroom window beside the bed"
          />
        </div>

        <figcaption className="mt-5">
          <Caption title="2444C" medium="Interior design" />
        </figcaption>
      </figure>

      <figure>
        <img
          src="/portfolio/domestic-spaces/3400.jpg"
          alt="Bedroom with a woven pendant light, white bedding, and two dogs resting on the bed"
        />

        <figcaption className="mt-5">
          <Caption title="3400" medium="Interior design" />
        </figcaption>
      </figure>
    </div>
  );
}
