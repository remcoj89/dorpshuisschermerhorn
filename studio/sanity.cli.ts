import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: '4tjgoeqr',
    dataset: 'production',
  },
  studioHost: 'dorpshuis-schermerhorn',
  deployment: {
    autoUpdates: true,
  },
});
