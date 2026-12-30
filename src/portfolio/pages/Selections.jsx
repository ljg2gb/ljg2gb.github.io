import Artwork from "@/portfolio/components/Artwork";
import Caption from "@/portfolio/components/Caption";

export function FiveFold() {
  return (
    <>
      <Artwork
        file="five-fold-left.jpg"
        alt="Five Fold, a plaster wedge with a narrow projecting plane"
        x={95}
        y={124}
        width={249}
        height={339}
      />

      <Artwork
        file="five-fold-center.jpg"
        alt="Side view showing the V-shaped profile"
        x={380}
        y={124}
        width={249}
        height={339}
      />

      <Artwork
        file="five-fold-right.jpg"
        alt="Overhead view of the intersecting triangular planes"
        x={664}
        y={124}
        width={249}
        height={339}
      />

      <Caption
        title="Five Fold"
        medium="Plaster"
        location="Charlottesville, VA"
        year="2018"
        x={95}
        y={490}
        width={249}
      />

      <div className="project-description absolute top-[490pt] left-[380pt] mt-0! w-[533pt]">
        <p>
          I chiseled Five Fold from a block of poured plaster, intentionally
          giving it no top or bottom. Originally displayed under studio
          lighting, the sculpture took on a new character when I hung it beside
          my window at home. Watching the shifting daylight reveal different
          planes and shadows became an unexpected pleasure.
        </p>

        <p className="mt-4 font-bold">Which way would you hang it?</p>
      </div>
    </>
  );
}

export function Bronze() {
  return (
    <>
      <Artwork
        file="bronze.jpg"
        alt="A small seated bronze figure casting a shadow on a tree stump"
        x={396}
        y={135}
        width={576}
        height={382}
      />

      <Caption
        title="Put it in your Pocket"
        medium="Bronze casting"
        location="Charlottesville, VA"
        year="2018"
        x={36}
        y={405}
        width={288}
      >
        A handheld bronze statue of a woman bent over in a cross-legged position
        with hands in her lap. This image highlights the figure’s imperfections:
        fingerprints from the initial wax mold, bronze bubbles, and chisel
        marks.
      </Caption>
    </>
  );
}

export function Clay() {
  return (
    <>
      {/* Hide the heavy border embedded in the original photo. */}
      <div className="clay-frame">
        <Artwork
          file="clay.jpg"
          alt="A dark, three-pointed clay sculpture and its shadow against a white wall"
          x={-4}
          y={-3.75}
          width={636}
          height={371}
        />
      </div>

      <Caption
        title="Untitled"
        medium="Pit-fired clay"
        location="Charlottesville, VA"
        year="2018"
        x={189.25}
        y={510}
        width={175}
      />

      <p className="project-description absolute top-170 left-132 mt-0! w-[422.75pt]">
        Some see a canoe, others a boomerang or the suggestion of a feminine
        form. I’m drawn to the way such a simple shape leaves room for so many
        interpretations.
      </p>
    </>
  );
}

export function Film() {
  return (
    <>
      <Caption
        title="Film"
        medium="shot on Nikon"
        location="CA, CO, VA"
        year="2015–2017"
        x={36}
        y={248}
        width={288}
      >
        A sample of photos shot around the U.S.
      </Caption>

      <Artwork
        file="strap.jpg"
        alt="Close-up of a shoulder and straps in sunlight"
        x={467}
        y={95}
        width={147}
        height={222}
      />

      <Artwork
        file="portrait.jpg"
        alt="A man resting his head on his arm"
        x={636}
        y={95}
        width={333}
        height={222}
      />

      <Artwork
        file="city.jpg"
        alt="City buildings reflected in a window"
        x={36}
        y={339}
        width={357}
        height={237}
      />

      <Artwork
        file="leaves.jpg"
        alt="Leaves surrounding a circle of reflected light"
        x={415.5}
        y={339}
        width={357}
        height={237}
      />

      <Artwork
        file="water.jpg"
        alt="Dark ripples meeting white foam"
        x={795}
        y={339}
        width={177}
        height={237}
      />
    </>
  );
}

export function Multiples() {
  return (
    <>
      <Artwork
        file="multiples-lake.jpg"
        alt="Three exposures of a swimmer in a misty lake"
        x={120}
        y={171}
        width={373}
        height={249}
      />

      <Artwork
        file="multiples-portrait.jpg"
        alt="Layered self-portrait with one arm raised"
        x={515}
        y={171}
        width={373}
        height={249}
      />

      <Caption
        title="Multiples"
        medium="Photoshop"
        location="Charlottesville, VA"
        year="2016"
        x={636}
        y={472}
        width={252}
        align="right"
      >
        A self-portrait mini-series of layered images.
      </Caption>
    </>
  );
}

const catalog = (
  <>
    <em>Art in Odd Places: Matter</em> Catalog
  </>
);

export function MatterCover() {
  return (
    <>
      <Artwork
        file="matter-cover.jpg"
        alt="Wraparound catalog cover featuring Carolina Mayorga’s Pinkmentation on the UVA Lawn"
        x={277}
        y={80}
        width={695}
        height={456}
      />

      <Caption
        title={catalog}
        medium="Adobe InDesign"
        location="Charlottesville"
        year="2018"
        x={36}
        y={337}
        width={216}
      >
        In 2018, I was a member of the University of Virginia Studio Art Board,
        where twelve board members and I worked with Ed Woodham, founding artist
        of Art in Odd Places, to create AiOP: Matter Charlottesville 2018. Along
        with my responsibilities as a board member, I worked as the project’s
        designer. I created the program guide, the marketing materials, posters,
        and the Board’s website. After the project, I also designed this photo
        catalog of the event.
      </Caption>
    </>
  );
}

export function MatterSpreads() {
  return (
    <>
      <Artwork
        file="locations.png"
        alt="Locations spread with numbered maps and artist keys for UVA Grounds and Charlottesville’s Downtown Mall"
        x={36}
        y={60}
        width={696}
        height={348}
      />

      <Caption
        title={catalog}
        medium="Adobe InDesign"
        location="Charlottesville"
        year="2018"
        x={756}
        y={237}
        width={216}
        align="right"
      >
        The map above, featured in the opening pages of the{" "}
        <a
          className="underline underline-offset-2"
          href="https://www.lulu.com/shop/art-in-odd-places/matter-charlottesville-2018/ebook/product-24195057.html?page=1&pageSize=4"
          target="_blank"
          rel="noopener noreferrer"
        >
          catalog
        </a>
        , shows where each artist’s work appeared on UVA Grounds and
        Charlottesville’s Downtown Mall. Selected spreads below include the
        table of contents and three of the 26 projects included in the event.
      </Caption>

      <Artwork
        file="contents.jpg"
        alt="Catalog contents spread"
        x={36}
        y={422}
        width={216}
        height={154}
      />

      <Artwork
        file="peoples-portrait.jpg"
        alt="The People’s Portrait Project spread"
        x={276}
        y={422}
        width={216}
        height={154}
      />

      <Artwork
        file="beast-project.jpg"
        alt="The Beast Project spread"
        x={516}
        y={422}
        width={216}
        height={154}
      />

      <Artwork
        file="poe.jpg"
        alt="Poe Streaks the Lawn spread"
        x={756}
        y={422}
        width={216}
        height={154}
      />
    </>
  );
}

export function Posters() {
  return (
    <>
      <Artwork
        file="matter-poster.jpg"
        alt="Red typographic poster for Matter, Charlottesville"
        x={106}
        y={48}
        width={286}
        height={442}
      />

      <Caption
        title={
          <>
            <em>Art in Odd Places: Matter</em> Poster
          </>
        }
        medium="Adobe InDesign"
        location="Charlottesville"
        year="2018"
        x={417}
        y={46}
        width={175}
      >
        The primary ‘Matter’ event poster. Each year, AiOP artist performances
        are centered around an interpretable theme word. The 2018
        Charlottesville theme word ‘matter’ was chosen two months before
        Neo-Nazis and white supremacists came to Charlottesville. For many AiOP
        artists and audiences ‘matter’ quickly became a theme of protest.
      </Caption>

      <Artwork
        file="artist-talk.png"
        alt="Ed Woodham artist talk poster with a photograph framed in orange"
        x={621}
        y={111}
        width={286}
        height={442}
      />

      <Caption
        title="Artist Talk Poster"
        medium="Adobe Illustrator"
        location="Charlottesville"
        year="2018"
        x={417}
        y={441}
        width={175}
        align="right"
      >
        Besides planning AiOP, the Studio Art Board organized supplementary
        events. These included an artist party, public meetings, and artist
        talks like this one.
      </Caption>
    </>
  );
}
