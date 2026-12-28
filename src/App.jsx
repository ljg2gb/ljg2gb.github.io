import Profile from "@/Profile";
import Section from "@/design_system/Section";
import Timeline from "@/Timeline";

export default function App() {
  return (
    <main className="mx-auto max-w-252 px-5.5 pt-12 pb-18 wide:px-6 wide:pt-[8vh] wide:pb-[12vh]">
      <Profile />

      <Section title="Experience &amp; Education">
        <Timeline />
      </Section>

      <Section title="Beyond Work">
        <div className="max-w-[52ch] space-y-4">
          <p>
            I use AI coding assistants daily and get real leverage from them,
            but treat them as accelerators rather than authorities. Shipping and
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
