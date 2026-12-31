import { mount } from 'svelte';
import App from './App.svelte';

const target = document.getElementById('app')!;
mount(App, { target, props: { aboutHref: target.dataset.aboutHref } });
