import react from '@vitejs/plugin-react';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig(() => {
  const currentDate = Date.now();

  return {
    build: {
      outDir: path.resolve(__dirname, './dist'),
      emptyOutDir: true,
      rollupOptions: {
        treeshake: true,
        output: {
          entryFileNames: `${currentDate}/[name].[hash].js`,
          chunkFileNames: `${currentDate}/[name].[hash].js`,
          assetFileNames: `${currentDate}/[name].[hash][extname]`,
        },
      },
    },
    preview: {
      allowedHosts: ['.breet.io', '.boatcruise.breet.io'],
    },
    plugins: [
      react(),
      {
        name: 'build-info',
        closeBundle() {
          const buildId = currentDate.toString();

          // Create builds directory if it doesn't exist
          const buildsDir = path.resolve(__dirname, './dist');
          if (!fs.existsSync(buildsDir)) {
            fs.mkdirSync(buildsDir, { recursive: true });
          }

          // Get the latest Git commit SHA
          let currentGitSha = 'unknown';
          try {
            currentGitSha = execSync('git rev-parse HEAD').toString().trim();
          } catch (error) {
            console.warn('Failed to get Git commit SHA:', error);
          }

          // Write build info to a JSON file
          const buildInfo = {
            latest: buildId,
            gitSha: currentGitSha,
            timestamp: new Date().toISOString(),
          };
          fs.writeFileSync(
            path.resolve(buildsDir, 'build-info.json'),
            JSON.stringify(buildInfo, null, 2)
          );
        },
      },
    ],
  };
});
