import DomesticSpaces from "@/portfolio/pages/DomesticSpaces";
import { Assembly, JointStudies } from "@/portfolio/pages/HoneycombForest";
import Photography from "@/portfolio/pages/Photography";
import Portraits from "@/portfolio/pages/Portraits";
import Rooftop from "@/portfolio/pages/Rooftop";
import { Bronze, Clay, Film, FiveFold, MatterCover, MatterSpreads, Multiples, Posters } from "@/portfolio/pages/Selections";

const commonLitLocation = "Washington, DC / Seattle, WA";

export default [
  {
    section: "Sculpture",
    pages: [{ layout: FiveFold }, { layout: Bronze }, { layout: Clay }],
  },
  {
    section: "Photography",
    pages: [{ layout: Film }, { layout: Multiples }, { layout: Photography }],
  },
  {
    section: "Drawing & Painting",
    pages: [{ layout: Portraits }, { layout: Rooftop }],
  },
  {
    section: "Art in Odd Places",
    pages: [{ layout: MatterCover }, { layout: MatterSpreads }, { layout: Posters }],
  },
  {
    section: "CommonLit",
    pages: [
      { title: "Read Aloud for Assessments", medium: "Interaction flow", location: commonLitLocation },
      { title: "Read Aloud for Assessments", medium: "Interface studies", location: commonLitLocation },
      { title: "Assessment Redesign", medium: "Data model", location: commonLitLocation },
      { title: "Assessment Redesign", medium: "Interface studies", location: commonLitLocation },
    ],
  },
  {
    section: "Honeycomb Forest",
    pages: [
      { layout: JointStudies, showHeading: true },
      { layout: Assembly, showHeading: true },
    ],
  },
  {
    section: "Domestic Spaces",
    pages: [{ layout: DomesticSpaces, showHeading: true }],
  },
];
