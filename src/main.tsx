import React from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import App from './App';
import './styles.css';
import '@fontsource/barlow-condensed/800-italic.css';
import './vice.css';

const root = document.getElementById('root')!;
const app = <React.StrictMode><App/></React.StrictMode>;
// Strony są prerenderowane przy budowaniu (scripts/prerender.mjs) – wtedy React
// tylko „ożywia” gotowy HTML. W trybie dev (vite) root jest pusty i renderujemy od zera.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
