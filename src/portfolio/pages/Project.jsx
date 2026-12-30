export default function Project({ page, number }) {
  return (
    <section className="portfolio-project">
      <span className="project-number">{number}</span>

      <h2>{page.section}</h2>

      <div className="project-caption">
        <h3>{page.title}</h3>

        <p>{page.medium}</p>

        {page.year && <p className="italic">{page.year}</p>}

        {page.caption && <p className="project-description">{page.caption}</p>}
      </div>
    </section>
  );
}
