import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { buildPortraitMap } from '@/lib/portraitMap';
export const runtime = 'nodejs';
export async function GET() {
 try { const source = await readFile(path.join(process.cwd(),'public','profile.webp')); const map = await buildPortraitMap(source); return Response.json(map,{headers:{'Cache-Control':'public, max-age=3600'}}); } catch { return new Response('Portrait unavailable',{status:404}); }
}
