(() => {
  const root = document.documentElement;
  const EN_TITLE = document.title;
  const EN_DESCRIPTION =
    document
      .querySelector('meta[name="description"]')
      ?.getAttribute("content") ?? "";
  const PT_TITLE = root.dataset.titlePt ?? EN_TITLE;
  const PT_DESCRIPTION = root.dataset.descriptionPt ?? EN_DESCRIPTION;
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
