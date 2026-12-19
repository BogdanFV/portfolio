import { existsSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const root = fileURLToPath(new URL('.', import.meta.url));

const trainerPublicFiles = [
  'trainer',
  'trainer-sw.js',
  'trainer.webmanifest',
  'trainer-icon-192.png',
  'trainer-icon-512.png',
];

const retireTrainerWorker = `self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith('trainer-')).map((key) => caches.delete(key)));
    await self.registration.unregister();
  })());
});
`;

export default defineConfig(({ command }) => {
  const withTrainer = command === 'serve' || process.env.TRAINER === '1';

  return {
    base: '/portfolio/',
    plugins: [
      react(),
      {
        name: 'keep-trainer-off-public-build',
        closeBundle() {
          if (command !== 'build' || withTrainer) return;
          const dist = resolve(root, 'dist');
          for (const file of trainerPublicFiles) {
            const target = resolve(dist, file);
            if (existsSync(target)) rmSync(target, { recursive: true, force: true });
          }
          writeFileSync(resolve(dist, 'trainer-sw.js'), retireTrainerWorker);
        },
      },
    ],
    server: {
      port: 3000,
    },
    build: {
      rollupOptions: {
        input: withTrainer
          ? {
            main: resolve(root, 'index.html'),
            trainer: resolve(root, 'trainer/index.html'),
          }
          : {
            main: resolve(root, 'index.html'),
          },
      },
    },
  };
});
