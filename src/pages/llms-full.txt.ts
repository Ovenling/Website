import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { reference } from '../lib/llms';

export const GET: APIRoute = async ({ site }) =>
  reference(await getCollection('productDocs'), site!);
