import Caption from "@/portfolio/components/Caption";

export default function Project({ page, number, section }) {
  const Layout = page.layout;

  return (
    <section className="portfolio-project">
      <span className="project-number">
        {number} | {section}
      </span>

      {Layout ? (
        <Layout />
      ) : (
        <Caption
          title={page.title}
          medium={page.medium}
          location={page.location}
          year={page.year}
        >
          {page.caption}
        </Caption>
      )}
    </section>
  );
}
