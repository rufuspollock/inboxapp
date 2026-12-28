// Static Tauri frontend. Copy lib/turndown.browser.es.js and LICENSE from
// the locked turndown package into src/vendor when updating.
import TurndownService from './vendor/turndown.js';

const converter = new TurndownService({
  headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced',
});

// Keep clipboard markup inert, including images and stylesheets.
export function pasteText(document, html, text) {
  if (!html) return text;
  try {
    const template = document.createElement('template');
    template.innerHTML = html;
    const fragment = template.content;
    fragment.querySelectorAll('script,style,title,iframe,object,template').forEach(node => node.remove());
    for (const span of fragment.querySelectorAll('span[style]')) {
      const {fontWeight, fontStyle} = span.style;
      const tags = [];
      if (fontWeight === 'bold' || Number(fontWeight) >= 600) tags.push('strong');
      if (fontStyle === 'italic') tags.push('em');
      for (const tag of tags) {
        const wrapper = document.createElement(tag);
        wrapper.append(...span.childNodes);
        span.append(wrapper);
      }
    }
    return converter.turndown(fragment) || text;
  } catch (error) {
    if (!text) throw error;
    return text;
  }
}
