const fs = require('node:fs');
const path = require('node:path');
const babel = require('@babel/core');
const acorn = require('acorn');

const root = path.resolve(__dirname, '..');
const file = path.join(root, 'index.html');
const html = fs.readFileSync(file, 'utf8');
const source = fs.readFileSync(path.join(root, 'src', 'app.js'), 'utf8');
const { code } = babel.transformSync(source, {
  babelrc: false,
  configFile: false,
  sourceType: 'script',
  comments: false,
  compact: true,
  // Use the ES5 syntax baseline. Required Web APIs are checked in old Chromium.
  presets: [[require.resolve('@babel/preset-env'), { targets: { ie: '11' }, modules: false }]],
});
acorn.parse(code, { ecmaVersion: 5 });
if (/<\/script/i.test(code)) throw new Error('App script would terminate its HTML element.');
const marker = /(<script id="appScript">\n)[\s\S]*?\n?  <\/script>/;
if (!marker.test(html)) throw new Error('Generated app script marker not found.');
const output = html.replace(marker, (_, start) => `${start}  /* Generated from src/app.js. Run npm run build after editing. */\n${code}\n  </script>`);
if (process.argv.includes('--check')) {
  if (output !== html) throw new Error('Inline app is out of date. Run npm run build.');
} else {
  fs.writeFileSync(file, output);
}
