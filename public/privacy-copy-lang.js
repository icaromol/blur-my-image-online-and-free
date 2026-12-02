(() => {
  const EN_TITLE = "Check That Your Image Is Not Uploaded | Blur My Image";
  const PT_TITLE = "Confira se sua imagem é enviada | Blur My Image";
  const EN_DESCRIPTION =
    "Open your browser's Network tab and see for yourself what Blur My Image sends. Steps for files, paste, drop and links, with what to expect.";
  const PT_DESCRIPTION =
    "Abra a aba Rede do navegador e veja o que o Blur My Image envia. Passos para arquivo, colar, arrastar e links, com o que esperar.";
  const root = document.documentElement;
  const isPortuguese = (tag) =>
    typeof tag === "string" && tag.toLowerCase().split("-")[0] === "pt";

  let saved = null;
  try {
    saved = localStorage.getItem("locale");
  } catch {
    // Storage unavailable: follow the browser.
  }

  const choose = () => {
    const app = document.querySelector("#app > [lang]");
    if (app) return app.getAttribute("lang") === "pt-BR";
    if (saved === "pt-BR") return true;
    if (saved === "en") return false;
    const languages = navigator.languages?.length
      ? navigator.languages
      : [navigator.language];
    return languages.some(isPortuguese);
  };

  const apply = () => {
    const pt = choose();
    root.dataset.copyLang = pt ? "pt-BR" : "en";
    const title = pt ? PT_TITLE : EN_TITLE;
    if (document.title !== title) document.title = title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute("content", pt ? PT_DESCRIPTION : EN_DESCRIPTION);
    }
  };

  apply();
  new MutationObserver(apply).observe(root, {
    subtree: true,
    childList: true,
    attributeFilter: ["lang"],
  });
})();
