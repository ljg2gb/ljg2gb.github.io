import { useState } from "react";
import PDFViewer from "@/portfolio/components/PDFViewer";
import Page from "@/portfolio/components/Page";
import Contents from "@/portfolio/pages/Contents";
import Cover from "@/portfolio/pages/Cover";
import Project from "@/portfolio/pages/Project";
import projects from "@/portfolio/pages/projects";

const pages = projects.flatMap(({ section, pages }) =>
  pages.map((page) => ({ ...page, section })),
);

export default function Portfolio() {
  const [current, setCurrent] = useState(0);

  return (
    <PDFViewer current={current} setCurrent={setCurrent}>
      <Page>
        <Cover />
      </Page>

      <Page>
        <Contents
          projects={projects}
          onSelect={(number) => setCurrent(number + 1)}
        />
      </Page>

      {pages.map((page, index) => (
        <Page key={index} id={`project-${index + 1}`}>
          <Project page={page} number={index + 1} section={page.section} />
        </Page>
      ))}
    </PDFViewer>
  );
}
