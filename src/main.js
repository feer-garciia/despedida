import '@fontsource-variable/archivo';
import '@fontsource-variable/playfair-display';
import '@fontsource-variable/lora';
import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import { initRouter } from './lib/router.svelte.js';
import { loadSession } from './lib/session.svelte.js';

initRouter();

async function bootstrap() {
  await loadSession();
  mount(App, {
    target: document.getElementById('app'),
  });
}

bootstrap();