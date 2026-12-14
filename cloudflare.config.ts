import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'torrent-file',
    compatibilityDate: '2026-12-13',
    domains: ['torrent-file.xmplaylist.com'],
    workersDev: true,
  },
});
