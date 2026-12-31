import type { APIRoute } from 'astro';
import notices from './_converter/assets/third-party-notices.txt?raw';

export const GET: APIRoute = () =>
  new Response(notices, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
