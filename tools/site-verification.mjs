/* Copyright (c) 2026 geniuskey and ArtBook contributors. MIT. */
/* Post-build step: copies search-engine ownership files to the root of .book-dist byte for byte.
   They have no <head>, so euiyun-book build would reject them if they sat in the repository root. */
import { cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const tools = dirname(fileURLToPath(import.meta.url));
await cp(join(tools, 'site-verification'), join(tools, '..', '.book-dist'), { recursive: true });
