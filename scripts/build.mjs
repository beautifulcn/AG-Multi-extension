import * as esbuild from 'esbuild';

const watch = process.argv.includes('--watch');
const options = {
  entryPoints: { extension: 'src/extension.ts', 'inject-worker': 'src/infrastructure/storage/inject-worker.ts' },
  bundle: true,
  outdir: 'dist',
  external: ['vscode', 'sql.js'],
  format: 'cjs',
  platform: 'node',
  target: 'node20',
  minify: !watch,
  sourcemap: watch,
  logLevel: 'info',
};

if (watch) {
  const context = await esbuild.context(options);
  await context.watch();
} else {
  await esbuild.build(options);
}
