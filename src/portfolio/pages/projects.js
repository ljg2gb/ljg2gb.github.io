import DomesticSpaces from "@/portfolio/pages/DomesticSpaces";
import { Assembly, JointStudies } from "@/portfolio/pages/HoneycombForest";
import Photography from "@/portfolio/pages/Photography";
import Portraits from "@/portfolio/pages/Portraits";
import Rooftop from "@/portfolio/pages/Rooftop";
import {
  Bronze,
  Clay,
  Film,
  FiveFold,
  MatterCover,
  MatterSpreads,
  Multiples,
  Posters,
} from "@/portfolio/pages/Selections";

const commonLitLocation = "Washington, DC / Seattle, WA";

export default [
  {
    section: "Sculpture",
    pages: [{ layout: FiveFold }, { layout: Bronze }, { layout: Clay }],
  },
  {
    section: "Photography",
    pages: [{ layout: Film }, { layout: Photography }, { layout: Multiples }],
  },
  {
    section: "Drawing",
    pages: [{ layout: Portraits }],
  },
  {
    section: "Painting",
    pages: [{ layout: Rooftop }],
  },
  {
    section: "Art in Odd Places",
    pages: [
      { layout: MatterCover },
      { layout: MatterSpreads },
      { layout: Posters },
    ],
  },
  {
    section: "CommonLit",
    pages: [
      {
        title: "From Concept to Launch",
        medium: "Engineering Across the Project Lifecycle",
        location: commonLitLocation,
        caption:
          "I help designers and product managers decide what to build. Once we agree on the scope, I divide the work among engineers and flag risks as we approach launch.",
      },
      {
        title: "Working Backwards",
        medium: "Assessment Redesign",
        location: commonLitLocation,
        caption:
          "Missing the assessment deadline meant waiting a year. As lead engineer, I worked back from that date with the team to decide which parts of the new design system to build first.",
      },
      {
        title: "Building for Reuse",
        medium: "The CommonLit Design System",
        location: commonLitLocation,
        caption:
          "I led development of reusable components and worked with designers on two layouts. The side navigation we built still guides teachers through CommonLit.",
      },
      {
        title: "Designing for Access",
        medium: "Assessment Read Aloud and Accessibility",
        location: commonLitLocation,
        caption:
          "I work with designers to spot accessibility barriers and suggest changes to individual components. I also led development of a read-aloud tool for students with individualized education programs.",
      },
    ],
  },
  {
    section: "Honeycomb Project",
    pages: [{ layout: JointStudies }, { layout: Assembly }],
  },
  {
    section: "Domestic Spaces",
    pages: [{ layout: DomesticSpaces }],
  },
];
