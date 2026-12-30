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
        title: "Platform Redesign",
        medium: "Design System",
        location: commonLitLocation,
      },
      {
        title: "Platform Redesign (continued)",
        medium: "New Student Experience",
        location: commonLitLocation,
      },
      {
        title: "Assessment Read Aloud Tool",
        medium: "Design Iterations",
        location: commonLitLocation,
      },
      {
        title: "Assessment Read Aloud Tool (continued)",
        medium: "Accessibility",
        location: commonLitLocation,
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
