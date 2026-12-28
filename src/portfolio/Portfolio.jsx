import PDFViewer from "@/portfolio/components/PDFViewer";
import Page from "@/portfolio/components/Page";
import Cover from "@/portfolio/pages/Cover";

export default function Portfolio() {
  return (
    <PDFViewer>
      <Page>
        <Cover />
      </Page>
    </PDFViewer>
  );
}
