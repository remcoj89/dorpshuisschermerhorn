import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: '4tjgoeqr',
    dataset: 'production',
  },
  studioHost: 'dorpshuis-schermerhorn',
  // Types for the website's GROQ queries: npx sanity schema extract && npx sanity typegen generate
  typegen: {
    path: '../web/src/sanity/queries.ts',
    schema: 'schema.json',
    generates: '../web/src/sanity/sanity.types.ts',
  },
  deployment: {
    appId: 'hzmxtg6cn3w12phzds9fkqoq',
    autoUpdates: true,
  },
});
