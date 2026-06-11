export function cleanWordHtmlFromString(html: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  doc.querySelectorAll('[class], [style], [lang], [dir], [type]').forEach((el) => {
    el.removeAttribute('class');
    el.removeAttribute('style');
    el.removeAttribute('lang');
    el.removeAttribute('dir');
    el.removeAttribute('type');
  });

  doc.querySelectorAll('o\\:p').forEach((el) => {
    el.remove();
  });

  doc.querySelectorAll('span').forEach((span) => {
    span.replaceWith(...span.childNodes);
  });

  doc.querySelectorAll('b').forEach((b) => {
    const strong = doc.createElement('strong');
    strong.append(...b.childNodes);
    b.replaceWith(strong);
  });

  doc.querySelectorAll('*:not(br)').forEach((el) => {
    if (el.innerHTML.trim() === '') {
      el.remove();
    }
  });

  return doc.body.innerHTML.trim();
}

export async function copyToClipboard(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement('textarea');

    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';

    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();

    document.execCommand('copy');

    document.body.removeChild(textarea);
  }
}