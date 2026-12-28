import { createRoot, hydrateRoot } from "react-dom/client";

export default function mountPage(page) {
  const root = document.getElementById("root");
  if (root.hasChildNodes()) {
    hydrateRoot(root, page);
  } else {
    createRoot(root).render(page);
  }
}
