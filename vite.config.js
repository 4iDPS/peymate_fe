import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import environment from 'vite-plugin-environment';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { NodeGlobalsPolyfillPlugin } from '@esbuild-plugins/node-globals-polyfill';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';

export default defineConfig(() => {
  return {
    envDir: './',
    build: {
      emptyOutDir: true,
    },
    optimizeDeps: {
      esbuildOptions: {
        define: {
          global: 'globalThis',
        },
        plugins: [
          NodeGlobalsPolyfillPlugin({
            buffer: true,
          }),
        ],
      },
    },
    // server: {
    //   proxy: {
    //     '/api': {
    //       target: 'http://127.0.0.1:4943',
    //       changeOrigin: true,
    //     },
    //   },
    //   host: '127.0.0.1',
    // },
    plugins: [
      TanStackRouterVite(),
      react(),
      basicSsl(),
      tsconfigPaths(),
      environment('all', { prefix: 'CANISTER_' }),
      environment('all', { prefix: 'DFX_' }),
      environment('all', { prefix: 'TON_' }),
      environment('all', { prefix: 'TG_' }),
      environment('all', { prefix: 'BE_' }),
      environment('all', { prefix: 'PASTEBIN_' }),
    ],
  };
});
