import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { nlNLLocale } from '@sanity/locale-nl-nl';
import { table } from '@sanity/table';
import { schemaTypes } from './schemaTypes';
import { structure } from './structure';
import { SINGLETON_TYPES } from './lib/singletons';
import { lockedDocumentActions, singletonActions } from './lib/document-actions';

export default defineConfig({
  name: 'default',
  title: 'Dorpshuis Schermerhorn',
  projectId: '4tjgoeqr',
  dataset: 'production',

  plugins: [structureTool({ structure }), table(), nlNLLocale()],

  schema: {
    types: schemaTypes,
    // Singletons are opened from the structure; they can't be created as new documents
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETON_TYPES.has(schemaType)),
  },

  document: {
    newDocumentOptions: (prev, { creationContext }) =>
      creationContext.type === 'global'
        ? prev.filter((item) => !SINGLETON_TYPES.has(item.templateId))
        : prev,
    actions: (prev, { schemaType, currentUser }) => {
      if (SINGLETON_TYPES.has(schemaType)) return singletonActions(prev);
      if (schemaType === 'documentPage') return lockedDocumentActions(prev, currentUser);
      return prev;
    },
  },
});
