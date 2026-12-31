import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { products, reference } from '../../lib/llms';

export function getStaticPaths() {
  return products.map((product) => ({ params: { product } }));
}

export const GET: APIRoute = async ({ params, site }) =>
  reference(await getCollection('productDocs'), site!, params.product);
