import { Bronze, Clay, Film, FiveFold, MatterCover, MatterSpreads, Multiples, Posters } from "@/portfolio/pages/Selections";

export default [
  {
    section: "Sculpture",
    pages: [{ layout: FiveFold }, { layout: Bronze }, { layout: Clay }],
  },
  {
    section: "Photography",
    pages: [{ layout: Film }, { layout: Multiples }],
  },
  {
    section: "Drawing & Painting",
    pages: [
      { title: "Portrait Studies", medium: "Drawing" },
      { title: "Rooftop", medium: "Watercolor" },
    ],
  },
  {
    section: "Art in Odd Places",
    pages: [{ layout: MatterCover }, { layout: MatterSpreads }, { layout: Posters }],
  },
  {
    section: "CommonLit",
    pages: [
      { title: "Read Aloud for Assessments", medium: "Interaction flow" },
      { title: "Read Aloud for Assessments", medium: "Interface studies" },
      { title: "Assessment Redesign", medium: "Data model" },
      { title: "Assessment Redesign", medium: "Interface studies" },
    ],
  },
  {
    section: "Honeycomb Forest",
    pages: [
      { title: "Joint Studies", medium: "Recycled cardboard", caption: "Undergraduate architecture studio, group project." },
      { title: "Assembly and Installation", medium: "Recycled cardboard", caption: "Undergraduate architecture studio, group project." },
    ],
  },
  {
    section: "Domestic Spaces",
    pages: [
      { title: "314", medium: "Interior design" },
      { title: "2444C", medium: "Interior design" },
      { title: "3400", medium: "Interior design" },
    ],
  },
];
