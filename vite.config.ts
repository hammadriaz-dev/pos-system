import { wayfinder } from '@laravel/vite-plugin-wayfinder';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.tsx'],
            ssr: 'resources/js/ssr.tsx',
            refresh: true,
        }),
        react({
            babel: {
                plugins: ['babel-plugin-react-compiler'],
            },
        }),
        tailwindcss(),
        wayfinder({
            formVariants: true,
        }),
    ],
    resolve: {
        alias: {
            '@Admin': path.resolve(__dirname, 'Modules/Admin/resources/js'),
            '@Manager': path.resolve(__dirname, 'Modules/Manager/resources/js'),
            '@Cashier': path.resolve(__dirname, 'Modules/Cashier/resources/js'),
        },
    },
    esbuild: {
        jsx: 'automatic',
    },
});
