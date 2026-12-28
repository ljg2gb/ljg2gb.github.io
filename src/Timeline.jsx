import Link from "@/design_system/Link";

const experience = [
  {
    title: "Senior Software Engineer",
    org: <Link href="https://www.commonlit.org">CommonLit</Link>,
    dates: "2025 – Present",
    current: true,
  },
  { title: "Software Engineer", org: "CommonLit", dates: "2023 – 2025" },
  { title: "Junior Software Engineer", org: "CommonLit", dates: "2021 – 2023" },
  { title: "Software Engineer", org: "Agile Onboarding", dates: "2020 – 2021" },
  { title: "Software Engineering", org: "Flatiron School", dates: "2020" },
  {
    title: "B.A., Cognitive Science",
    org: "University of Virginia",
    dates: "2014 – 2018",
    note: "Minor in Studio Art.",
  },
];

export default function Timeline() {
  return (
    <ol className="relative pl-7.5 before:absolute before:inset-y-2 before:left-1 before:w-0.5 before:bg-line">
      {experience.map(({ title, org, dates, current, note }) => (
        <li key={dates} className="relative pb-7.5 last:pb-0">
          <span
            aria-hidden="true"
            className={`absolute top-1.75 left-[-29.5px] size-2.25 rounded-full border-2 ${
              current ? "border-clay bg-clay" : "border-muted bg-cream"
            }`}
          />

          <p className="font-semibold">{title}</p>

          <p className="mt-px">{org}</p>

          <p className="mt-0.75 text-[0.9rem] text-muted">{dates}</p>

          {note && <p className="mt-1.25 text-[0.9rem] text-muted">{note}</p>}
        </li>
      ))}
    </ol>
  );
}
