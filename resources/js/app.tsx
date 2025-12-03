import '../css/app.css';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { initializeTheme } from './hooks/use-appearance';
import { route } from 'ziggy-js';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(`${name}.tsx`, import.meta.glob([
            './resources/js/Pages/**/*.tsx',
            './Modules/Admin/resources/js/Pages/**/*.tsx',
            './Modules/Manager/resources/js/Pages/**/*.tsx',
            './Modules/Cashier/resources/js/Pages/**/*.tsx',
        ])),
    setup({ el, App, props }) {
        const root = createRoot(el);

        // 3. MANDATORY: Assign the imported route function to the global window object.
        window.route = route;

        root.render(
            <StrictMode>
                <App {...props} />
            </StrictMode>,
        );
    },
    progress: {
        color: '#4B5563',
    },
});

initializeTheme();