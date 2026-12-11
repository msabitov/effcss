import { execSync } from 'node:child_process';
import { existsSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { rollup } from 'rollup';
import terser from '@rollup/plugin-terser';

const PATH_FROM = `from '../dist/index.js'; export const utils = { effcss };`;
const variants = {
    'only-variable': `import { variable as effcss } ${PATH_FROM}`,
    'only-className': `import { className as effcss } ${PATH_FROM}`,
    'only-theme': `import { theme as effcss } ${PATH_FROM}`,
    'all-utils': `import * as effcss ${PATH_FROM}`
};
const root = resolve(import.meta.dirname, '..');
const distEntry = resolve(root, 'dist/index.js');
const tmpPrefix = resolve(root, 'bench/.tmp-');

const kb = (bytes) => `${(bytes / 1024).toFixed(2)} KB`;
const pad = (s, n) => String(s).padEnd(n);

if (!existsSync(distEntry)) {
    console.log('dist is missing, running build...');
    execSync('npm run build', { cwd: root, stdio: 'inherit' });
}

console.log('\nBundle size report');
console.log('------------------');
for (const name of Object.keys(variants)) {
    // 1. Generate entry files
    writeFileSync(`${tmpPrefix}${name}.mjs`, variants[name]);
    // 2. Bundle each variant and clean up entry files
    const bundle = await rollup({ input: `${tmpPrefix}${name}.mjs` });
    const file = resolve(root, `bench/${name}.bundle.js`);
    await bundle.write({ file, format: 'es', plugins: [terser()] });
    await bundle.close();
    const size = statSync(file).size;

    rmSync(`${tmpPrefix}${name}.mjs`, { force: true });
    rmSync(file, { force: true });
    // 3. Show sizes
    console.log(`${pad(name.replaceAll('-', ' '), 16)} ${pad(size + ' B', 10)} ${pad(kb(size), 10)}`);
}
