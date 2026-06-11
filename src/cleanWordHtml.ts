const ATTRIBUTES_TO_REMOVE = [
  'class',
  'style',
  'lang',
  'dir',
  'type',
  'align',
  'valign',
  'width',
  'height',
  'border',
  'cellpadding',
  'cellspacing',
  'face',
  'size',
  'color',
  'bgcolor',
  'clear',
  'start',
  'compact',
  'xmlns',
  'v:shapes'
];

const TAGS_TO_REMOVE = [
  'script',
  'style',
  'meta',
  'link',
  'title',
  'o\\:p'
];

const TAGS_TO_UNWRAP = [
  'span',
  'font'
];

export function cleanWordHtmlFromString(html: string): string {
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');

  removeUnwantedAttributes(doc);
  removeUnwantedTags(doc);
  unwrapTags(doc);
  replaceTag(doc, 'b', 'strong');
  replaceTag(doc, 'i', 'em');
  removeEmptyTags(doc);

  return doc.body.innerHTML.trim();
}

function removeUnwantedAttributes(doc: Document): void {
  doc.querySelectorAll('*').forEach((el) => {
    Array.from(el.attributes).forEach((attr) => {
      const attrName = attr.name.toLowerCase();

      if (
        ATTRIBUTES_TO_REMOVE.includes(attrName) ||
        attrName.startsWith('mso-') ||
        attrName.startsWith('o:') ||
        attrName.startsWith('v:') ||
        attrName.startsWith('w:')
      ) {
        el.removeAttribute(attr.name);
      }
    });
  });
}

function removeUnwantedTags(doc: Document): void {
  const selector = TAGS_TO_REMOVE.join(', ');

  doc.querySelectorAll(selector).forEach((el) => {
    el.remove();
  });
}

function unwrapTags(doc: Document): void {
  const selector = TAGS_TO_UNWRAP.join(', ');

  doc.querySelectorAll(selector).forEach((el) => {
    el.replaceWith(...el.childNodes);
  });
}

function replaceTag(doc: Document, oldTag: string, newTag: string): void {
  doc.querySelectorAll(oldTag).forEach((oldElement) => {
    const newElement = doc.createElement(newTag);

    newElement.append(...oldElement.childNodes);

    oldElement.replaceWith(newElement);
  });
}

function removeEmptyTags(doc: Document): void {
  doc.querySelectorAll('*:not(br):not(img):not(hr):not(input)').forEach((el) => {
    const hasText = Boolean(el.textContent?.trim());
    const hasMedia = Boolean(el.querySelector('img, video, audio, iframe, svg'));

    if (!hasText && !hasMedia) {
      el.remove();
    }
  });
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return copyToClipboardFallback(text);
  }
}

function copyToClipboardFallback(text: string): boolean {
  const textarea = document.createElement('textarea');

  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  textarea.setAttribute('readonly', '');

  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}