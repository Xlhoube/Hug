import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

export async function buildBundle() {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const css = fs.readFileSync(path.join(rootDir, 'styles.css'), 'utf8');

  const result = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/main.js')],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2020'],
    write: false
  });

  const combinedJs = result.outputFiles[0].text;
  const bundleJsPath = path.join(rootDir, 'game.bundle.js');
  fs.writeFileSync(bundleJsPath, combinedJs, 'utf8');

  let bundledHtml = html.replace(
    /<link\s+rel="stylesheet"\s+href="styles\.css(?:\?[^"]*)?"\s*\/?>/i,
    () => `<style>\n${css}\n</style>`
  );

  bundledHtml = bundledHtml.replace(
    /<script(?:\s+type="module")?\s+src="(?:src\/main|game\.bundle)\.js(?:\?[^"]*)?"\s*><\/script>/i,
    () => `<script>\n${combinedJs}\n</script>`
  );

  const distDir = path.join(rootDir, 'dist');
  fs.mkdirSync(distDir, { recursive: true });
  const outPath = path.join(distDir, 'ugh-remake.html');
  fs.writeFileSync(outPath, bundledHtml, 'utf8');

  const wwwDir = path.join(rootDir, 'www');
  fs.mkdirSync(wwwDir, { recursive: true });
  fs.writeFileSync(path.join(wwwDir, 'index.html'), bundledHtml, 'utf8');

  const publicAssets = ['bros99-intro.mp4', 'ugh-intro.mp4', 'icon-512.png'];
  for (const fileName of publicAssets) {
    const srcFile = path.join(rootDir, 'public', fileName);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(distDir, fileName));
      fs.copyFileSync(srcFile, path.join(wwwDir, fileName));
    }
  }

  for (const stale of [path.join(distDir, 'intro.mp4'), path.join(wwwDir, 'intro.mp4')]) {
    if (fs.existsSync(stale)) {
      fs.unlinkSync(stale);
    }
  }

  return { bundleJsPath, outPath, combinedJs, bundledHtml };
}

const { bundleJsPath, outPath } = await buildBundle();
console.log(`Bundled script to ${bundleJsPath} and standalone HTML to ${outPath}`);
