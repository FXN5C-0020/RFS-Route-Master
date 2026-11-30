import { cp, mkdir, rm } from 'node:fs/promises';
import { build } from 'esbuild';

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });
await cp('index.html', 'www/index.html');

await build({
  entryPoints: ['scripts/native-download.js'],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  outfile: 'www/native-download.js',
});

console.log('Built web app and Android file bridge in ./www');
