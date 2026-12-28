// Extract react-icons sets into compact SVG strings: {set: {Name: [viewBox, attrs, inner]}}
const path = require('path'), fs = require('fs');
const base = require('path').join(__dirname, '../node_modules/react-icons/');
const lib = require(base + 'lib'); 
const toS = n => n.child.map(c => `<${c.tag}${Object.entries(c.attr || {}).map(([k, v]) => ` ${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}="${v}"`).join('')}>${toS(c)}</${c.tag}>`).join('').replace(/<(path|circle|rect|line|polyline|polygon|ellipse)([^>]*)><\/\1>/g, '<$1$2/>');
const sets = process.argv.slice(2), out = {}, stats = [];
for (const s of sets){
  const orig = lib.GenIcon; let cur = null; const mod = fs.readFileSync(base + s + '/index.js', 'utf8');
  const icons = {}; const re = /module\.exports\.(\w+) = function \w+ \(props\) \{\n  return GenIcon\((\{.*\})\)\(props\);/g; let m;
  while ((m = re.exec(mod))){ const d = JSON.parse(m[2]); const a = d.attr || {}; const keep = {}; ['fill', 'stroke', 'strokeWidth', 'strokeLinecap', 'strokeLinejoin'].forEach(k => { if (a[k] != null) keep[k] = a[k]; });
    icons[m[1]] = [a.viewBox || '0 0 24 24', keep, toS(d)]; }
  out[s] = icons; stats.push([s, Object.keys(icons).length, Math.round(JSON.stringify(icons).length / 1024) + 'KB']);
}
console.error(stats.map(x => x.join(' ')).join('\n'));
if (process.env.OUT) fs.writeFileSync(process.env.OUT, JSON.stringify(out));
// compact form: set → {d: [vb, attrs], i: {Name: inner | [vb, attrs, inner]}}
if (process.env.COMPACT){
  const src = JSON.parse(fs.readFileSync(process.env.OUT)), res = {};
  for (const [s, icons] of Object.entries(src)){
    const keyOf = v => JSON.stringify([v[0], v[1]]), cnt = {}; Object.values(icons).forEach(v => cnt[keyOf(v)] = (cnt[keyOf(v)] || 0) + 1);
    const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0][0]; const d = JSON.parse(top), i = {};
    for (const [n, v] of Object.entries(icons)){ if (s === 'hi2' && !/^HiOutline/.test(n)) continue; i[n] = keyOf(v) === top ? v[2] : v; }
    res[s] = {d, i};
  }
  fs.writeFileSync(process.env.COMPACT, JSON.stringify(res)); console.error('compact', Math.round(fs.statSync(process.env.COMPACT).size / 1024) + 'KB');
}
