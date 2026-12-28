import ProfileLinks from "./ProfileLinks";

const skills = ["Ruby on Rails", "React", "TypeScript", "JavaScript", "PostgreSQL"];

const experience = [
  { title: "Senior Software Engineer", org: <CommonLitLink />, dates: "2025 – Present", current: true },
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

function CommonLitLink() {
  return (
    <a
      href="https://www.commonlit.org"
      className="text-rust underline decoration-rust/45 underline-offset-2 hover:decoration-rust motion-safe:transition-colors"
    >
      CommonLit
    </a>
  );
}

function Profile() {
  return (
    <section className="grid items-center gap-8 wide:grid-cols-[320px_1fr] wide:gap-14">
      <img
        className="-mx-4 aspect-square w-[calc(100%+32px)] max-w-none rounded-[14px] object-cover wide:mx-0 wide:w-full"
        src="/assets/lydia.jpg"
        alt="Lydia Gregory"
      />
      <div className="min-w-0">
        <p className="mb-[14px] text-[0.78rem] tracking-[0.14em] text-overcast uppercase">Seattle, WA</p>
        <h1 className="mb-2.5 font-serif text-[clamp(2.4rem,6vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.01em]">
          Lydia Gregory
        </h1>
        <p className="mb-7 text-[1.05rem]">Senior Software Engineer at CommonLit</p>

        <div className="mb-[30px] max-w-[46ch] space-y-5 text-[1.05rem]">
          <p>
            I'm one of the technical leads on the core product at{" "}
            <strong><CommonLitLink /></strong>, a nonprofit whose free
            English language arts (ELA) platform reaches{" "}
            <strong>90% of U.S. public schools</strong> with a full,
            Common&nbsp;Core–aligned curriculum. As the anchor engineer on
            my team, I set technical direction, help the engineers around me do
            their best work, and partner with design and product to ship features
            used by millions of students and teachers.
          </p>
          <p>
            I came to software from cognitive science and studio art, and that
            interdisciplinary background still shapes how I work. I'm passionate
            about art and design, and bring that critical eye to my front-end and
            design work — building interfaces that are thoughtful,
            accessible, and genuinely useful.
          </p>
        </div>

        <ul className="mb-[30px] flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li key={skill} className="rounded-full border border-clay/35 bg-clay/8 px-3 py-1 text-[0.82rem] text-rust">
              {skill}
            </li>
          ))}
        </ul>
        <ProfileLinks />
      </div>
    </section>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-[60px] grid items-start gap-7 border-t border-line pt-10 wide:mt-[84px] wide:grid-cols-[320px_1fr] wide:gap-14 wide:pt-[52px]">
      <h2 className="pt-1 text-[0.78rem] font-semibold tracking-[0.14em] text-overcast uppercase">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Timeline() {
  return (
    <ol className="relative pl-[30px] before:absolute before:inset-y-2 before:left-1 before:w-0.5 before:bg-line">
      {experience.map(({ title, org, dates, current, note }) => (
        <li key={dates} className="relative pb-[30px] last:pb-0">
          <span
            aria-hidden="true"
            className={`absolute top-[7px] -left-[29.5px] size-[9px] rounded-full border-2 ${
              current ? "border-clay bg-clay" : "border-muted bg-cream"
            }`}
          />
          <p className="font-semibold">{title}</p>
          <p className="mt-px">{org}</p>
          <p className="mt-[3px] text-[0.9rem] text-muted">{dates}</p>
          {note && <p className="mt-[5px] text-[0.9rem] text-muted">{note}</p>}
        </li>
      ))}
    </ol>
  );
}

export default function App() {
  return (
    <main className="mx-auto max-w-[1008px] px-[22px] pt-12 pb-[72px] wide:px-6 wide:pt-[8vh] wide:pb-[12vh]">
      <Profile />
      <Section title="Experience &amp; Education">
        <Timeline />
      </Section>
      <Section title="Beyond Work">
        <div className="max-w-[52ch] space-y-4">
          <p>
            I use AI coding assistants daily and get real leverage from them, but
            treat them as accelerators rather than authorities. Shipping and
            maintaining production software still takes a developer's judgment
            about what's correct, maintainable, and safe.
          </p>
          <p>
            Before software, I taught English in southern Spain as a language
            assistant, and I still speak Spanish. I travel whenever I can.
          </p>
        </div>
      </Section>
    </main>
  );
}
