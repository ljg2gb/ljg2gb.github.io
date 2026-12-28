export default function Section({ title, children }) {
  return (
    <section className="mt-15 grid items-start gap-7 border-t border-line pt-10 wide:mt-21 wide:grid-cols-[320px_1fr] wide:gap-14 wide:pt-13">
      <h2 className="pt-1 text-[0.78rem] font-semibold tracking-[0.14em] text-overcast uppercase">
        {title}
      </h2>

      {children}
    </section>
  );
}
