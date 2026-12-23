// Derlenmiş oyunu (../kristal-blok/KristalBlok.html) uygulamanın içine gömer
import { readFileSync, writeFileSync } from 'node:fs';
const html = readFileSync(new URL('../kristal-blok/KristalBlok.html', import.meta.url), 'utf8');
writeFileSync(new URL('./oyun.js', import.meta.url), 'export default ' + JSON.stringify(html).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + ';\n');
console.log('oyun.js hazır', (html.length / 1024 | 0) + ' KB');
