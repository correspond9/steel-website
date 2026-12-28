import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { designsIn, findProductPage } from './catalogue-products.server';

export const getProductPage = createServerFn({ method: 'GET' })
  .inputValidator((d) => z.object({ path: z.string().max(200), slug: z.string().max(300) }).parse(d))
  .handler(async ({ data }) => findProductPage(data.path, data.slug));

export const getDesigns = createServerFn({ method: 'GET' })
  .inputValidator((d) => z.object({ path: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => designsIn(data.path));
