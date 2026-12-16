const TITLE_RULES: { test: (src: string) => boolean; title: string }[] = [
  {
    test: (src) => src.includes("calendly.com"),
    title: "Schedule an appointment with Dr. Jan Duffy",
  },
  {
    test: (src) => src.includes("realscout.com"),
    title: "MLS home listings search",
  },
  {
    test: (src) =>
      src.includes("maps.google") || src.includes("google.com/maps"),
    title: "Office location map",
  },
  {
    test: (src) => src.includes("widgetbe.com"),
    title: "Site engagement widget",
  },
];

export function titleForIframeSrc(src: string): string | undefined {
  const match = TITLE_RULES.find((rule) => rule.test(src));
  return match?.title;
}

export function applyIframeTitles(root: ParentNode = document.body): void {
  root.querySelectorAll("iframe:not([title])").forEach((node) => {
    const iframe = node as HTMLIFrameElement;
    const src = iframe.src || iframe.getAttribute("src") || "";
    const title = titleForIframeSrc(src);
    if (title) {
      iframe.title = title;
    }
  });
}
