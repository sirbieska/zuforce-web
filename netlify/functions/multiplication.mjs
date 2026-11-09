import { getStore } from '@netlify/blobs';
import { createHandler } from '../lib/multiplication.mjs';

export default createHandler(() => getStore({ name: 'zuforce-multiplication', consistency: 'strong' }));
