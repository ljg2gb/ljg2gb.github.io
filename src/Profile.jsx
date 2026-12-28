import Link from "@/design_system/Link";
import ProfileLinks from "@/ProfileLinks";

const skills = ["Ruby on Rails", "React", "TypeScript", "JavaScript", "PostgreSQL"];

export default function Profile() {
  return (
    <section className="grid items-center gap-8 wide:grid-cols-[320px_1fr] wide:gap-14">
      <img
        className="-mx-4 aspect-square w-[calc(100%+32px)] max-w-none rounded-[14px] object-cover wide:mx-0 wide:w-full"
        src="/assets/lydia.jpg"
        alt="Lydia Gregory"
      />

      <div className="min-w-0">
        <p className="mb-3.5 text-[0.78rem] tracking-[0.14em] text-overcast uppercase">Seattle, WA</p>

        <h1 className="mb-2.5 font-serif text-[clamp(2.4rem,6vw,3.4rem)] leading-[1.05] font-medium tracking-[-0.01em]">
          Lydia Gregory
        </h1>

        <p className="mb-7 text-[1.05rem]">Senior Software Engineer at CommonLit</p>

        <div className="mb-7.5 max-w-[46ch] space-y-5 text-[1.05rem]">
          <p>
            I'm one of the technical leads on the core product at{" "}
            <strong>
              <Link href="https://www.commonlit.org">CommonLit</Link>
            </strong>, a nonprofit whose free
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

        <ul className="mb-7.5 flex flex-wrap gap-2">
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
