/*
 * File model 3D ember.
 * web: terkompresi Meshopt (±0,9 MB, butuh WebAssembly) · std: cadangan tanpa kompresi (±2,3 MB).
 * Bila file .glb disimpan di CDN atau hosting lain, isi alamatnya di file .env:
 *   VITE_MODEL_WEB=https://cdn.contoh.com/terbaix_bucket_web.glb
 *   VITE_MODEL_STD=https://cdn.contoh.com/terbaix_bucket_std.glb
 */
import webUrl from '../assets/models/terbaix_bucket_web.glb?url';
import stdUrl from '../assets/models/terbaix_bucket_std.glb?url';

export const MODELS = {
  web: import.meta.env.VITE_MODEL_WEB || webUrl,
  std: import.meta.env.VITE_MODEL_STD || stdUrl
};
