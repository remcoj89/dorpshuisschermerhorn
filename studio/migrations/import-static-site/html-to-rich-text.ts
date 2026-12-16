import { randomUUID } from 'node:crypto';
import { htmlToBlocks } from '@portabletext/block-tools';
import { Schema } from '@sanity/schema';
import type { ArraySchemaType } from 'sanity';
import { JSDOM } from 'jsdom';
import { schemaTypes } from '../../schemaTypes';

// Stand-in for the types the @sanity/table plugin registers in the Studio
const tableTypes = [
  { name: 'tableRow', type: 'object', fields: [{ name: 'cells', type: 'array', of: [{ type: 'string' }] }] },
  { name: 'table', type: 'object', fields: [{ name: 'rows', type: 'array', of: [{ type: 'tableRow' }] }] },
];

const schema = Schema.compile({ name: 'default', types: [...schemaTypes, ...tableTypes] });
const richTextType = schema.get('richText') as ArraySchemaType;

const keyGenerator = () => randomUUID().slice(0, 12);

type DeserializerRule = NonNullable<Parameters<typeof htmlToBlocks>[2]>['rules'] extends (infer R)[] | undefined
  ? R
  : never;

// JSDOM nodes aren't instances of a global Element in Node, so check the node type
const isElement = (node: Node): node is Element => node.nodeType === 1;

const textOf = (el: Element | null) => el?.textContent?.trim() ?? '';

// Site-specific markup that the default conversion doesn't know about
const rules: DeserializerRule[] = [
  {
    // <p class="source"> → "Bronvermelding" block style
    deserialize(el, next, block) {
      if (!isElement(el) || el.tagName !== 'P' || !el.classList.contains('source')) return undefined;
      return block({ _type: 'block', style: 'source', markDefs: [], children: next(el.childNodes) });
    },
  },
  {
    // <aside class="callout"><p class="callout__title">…</p><p>…</p></aside> → callout object
    deserialize(el, _next, block) {
      if (!isElement(el) || el.tagName !== 'ASIDE' || !el.classList.contains('callout')) return undefined;
      return block({
        _type: 'callout',
        _key: keyGenerator(),
        title: textOf(el.querySelector('.callout__title')),
        text: textOf(el.querySelector('p:not(.callout__title)')),
      });
    },
  },
  {
    // <table> → @sanity/table value; the first row is the header row
    deserialize(el, _next, block) {
      if (!isElement(el) || el.tagName !== 'TABLE') return undefined;
      return block({
        _type: 'table',
        _key: keyGenerator(),
        rows: [...el.querySelectorAll('tr')].map((tr) => ({
          _type: 'tableRow',
          _key: keyGenerator(),
          cells: [...tr.children].map((cell) => textOf(cell)),
        })),
      });
    },
  },
];

export function htmlToRichText(html: string) {
  return htmlToBlocks(html, richTextType, {
    parseHtml: (source) => new JSDOM(source).window.document,
    keyGenerator,
    rules,
  });
}
