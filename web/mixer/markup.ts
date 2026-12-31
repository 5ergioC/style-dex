const escapeHtml = (text: string) => text.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[char]!);

/** One element per line; an element with nothing but text stays on one. */
function indented(element: Element, depth: number): string {
  const pad = "  ".repeat(depth);
  if (!element.children.length) return pad + element.outerHTML;
  const [open, close] = (element.cloneNode(false) as Element).outerHTML.split(/(?=<\/)/);
  return [pad + open, ...[...element.children].map((child) => indented(child, depth + 1)), pad + close].join("\n");
}

/** The same element with another tag. */
function retag(element: Element, tag: string) {
  const changed = document.createElement(tag);
  for (const { name, value } of element.attributes) changed.setAttribute(name, value);
  changed.append(...element.childNodes);
  element.replaceWith(changed);
}

/** The previewed page as one HTML file that works on its own, with the CSS of /mix/<slug>.css (./stylesheet.ts) inside, and the script of /mix/<slug>.js (./script.ts) when the style moves. */
export function documentOf(preview: Element, { css, script, title, lang, note }: { css: string; script: string; title: string; lang: string; note: string }): string {
  const frame = preview.cloneNode(true) as Element;
  frame.className = "frame";
  frame.removeAttribute("role");
  frame.removeAttribute("aria-label");
  frame.firstElementChild!.className = "page site outfit";
  // The preview cannot say this, because it stands inside the main content of another page.
  retag(frame.firstElementChild!.firstElementChild!, "header");
  retag(frame.firstElementChild!, "main");
  const body = indented(frame, 1).replace(/<(\/?)h([34])\b/g, (_, slash, level) => `<${slash}h${Number(level) - 2}`);
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <style>
${css}  </style>
</head>
<body>
  <!-- ${escapeHtml(note)} -->
${body}${script && `
  <script>
${script}  </script>`}
</body>
</html>
`;
}
