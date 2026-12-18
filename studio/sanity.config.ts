import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool } from 'sanity/presentation';
import { nlNLLocale } from '@sanity/locale-nl-nl';
import { table } from '@sanity/table';
import { schemaTypes } from './schemaTypes';
import { structure } from './structure';
import { SINGLETON_TYPES } from './lib/singletons';
import { lockedDocumentActions, singletonActions } from './lib/document-actions';
import { locations } from './lib/presentation';

// Website the Presentation tool shows: the local preview (npm run dev:preview in web/) or the preview deployment
const previewUrl = process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:4321';

export default defineConfig({
  name: 'default',
  title: 'Dorpshuis Schermerhorn',
  projectId: '4tjgoeqr',
  dataset: 'production',

  plugins: [
    structureTool({ structure }),
    presentationTool({
      title: 'Voorbeeld',
      resolve: { locations },
      previewUrl: { initial: previewUrl, previewMode: { enable: '/api/draft-mode/enable/' } },
    }),
    table(),
    nlNLLocale(),
  ],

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
