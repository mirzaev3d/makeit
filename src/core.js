/* ===== Maket core: themes, icons, renderer (shared by editor, player and exported HTML) ===== */
window.MK = (function(){
'use strict';
const FONTS = {inter: "Inter,system-ui,sans-serif", playfair: "'Playfair Display',Georgia,serif", unbounded: "Unbounded,Inter,sans-serif", montserrat: "Montserrat,Inter,sans-serif", system: "system-ui,-apple-system,'Segoe UI',sans-serif", mono: "ui-monospace,Menlo,Consolas,monospace", lora: "Lora,Georgia,serif", manrope: "Manrope,Inter,sans-serif"};
const C = (bg, surface, surface2, text, text2, text3, accent, onAccent, inv, onInv, onInv2, invAccent, line, accent2) => ({bg, surface, surface2, text, text2, text3, accent, onAccent, inv, onInv, onInv2, invAccent, line, accent2});
const THEMES = {
  alabaster: {name: 'Alabaster',             head: 'lora',      body: 'manrope',    light: C('#F7F5F0','#FFFFFF','#EAE5DA','#14151A','#4B4A47','#827D73','#B45309','#FFFFFF','#14151A','#F7F5F0','#CFC8BA','#E9A15F','#CFC8BA','#3E6B7C'),
                                                                                    dark:  C('#14151A','#1E2026','#282A31','#F7F5F0','#CFC8BA','#8F8A80','#E9A15F','#14151A','#F7F5F0','#14151A','#4B4A47','#B45309','#34363E','#7FA9BA')},
  lime:      {name: 'Lime',                  head: 'inter',     body: 'inter',      light: C('#E8EBE6','#FFFFFF','#E8EBE6','#0E0F0C','#454745','#868685','#9FE870','#0E0F0C','#0E0F0C','#FFFFFF','#C9CDC5','#9FE870','#D6DAD3','#38C8FF'),
                                                                                    dark:  C('#121410','#1E211B','#23271F','#F2F4EF','#B5BAB0','#80857B','#9FE870','#0E0F0C','#F2F4EF','#0E0F0C','#454745','#163300','#2A2D27','#38C8FF')},
  editorial: {name: 'Editorial Minimal',     head: 'playfair',  body: 'inter',      light: C('#FFFFFF','#F3F2EF','#E9E7E2','#111111','#3E3E3E','#8A8A8A','#1F3BFF','#FFFFFF','#111111','#FFFFFF','#BDBDBD','#8EA0FF','#DCDAD5','#FF5A36'),
                                                                                    dark:  C('#111111','#1B1B1B','#242424','#F4F4F2','#C4C4C0','#8A8A86','#8EA0FF','#0B0B0B','#F4F4F2','#111111','#555555','#1F3BFF','#2E2E2E','#FF7A5C')},
  neon:      {name: 'Cyberpunk Neon',        head: 'unbounded', body: 'inter',      light: C('#F4F0FF','#FFFFFF','#E9E1FF','#1A0B33','#4B3B6B','#8D80A8','#E0159C','#FFFFFF','#1A0B33','#FFFFFF','#BBA9E0','#00E5FF','#DCD2F2','#00B8D4'),
                                                                                    dark:  C('#0B0614','#160D26','#21133A','#F4F0FF','#C2B5E0','#7E6FA0','#FF2BD6','#0B0614','#00E5FF','#0B0614','#21133A','#7A0063','#2E1F4A','#00E5FF')},
  glass:     {name: 'Frosted Glass',         head: 'inter',     body: 'inter',      light: C('#DCE6F2','rgba(255,255,255,0.62)','rgba(255,255,255,0.38)','#0F1B2D','#3D4B60','#7A889C','#3A7BFF','#FFFFFF','#0F1B2D','#FFFFFF','#AFC0D8','#7FB0FF','rgba(15,27,45,0.12)','#A78BFA'),
                                                                                    dark:  C('#0C1424','rgba(255,255,255,0.10)','rgba(255,255,255,0.06)','#EAF1FB','#AFC0D8','#6F7F96','#7FB0FF','#0C1424','#EAF1FB','#0C1424','#3D4B60','#3A7BFF','rgba(255,255,255,0.12)','#C4B5FD')},
  sunset:    {name: 'Warm Sunset',           head: 'montserrat',body: 'montserrat', light: C('#FFF3EA','#FFFFFF','#FFE4D2','#2A140C','#5C3B2E','#9B7A6C','#FF6A3D','#FFFFFF','#2A140C','#FFF3EA','#D9B9A8','#FFB547','#F2D7C6','#FFB547'),
                                                                                    dark:  C('#1E0F0A','#2B1711','#371F17','#FFEDE2','#E0BCA9','#9B7A6C','#FF8A5C','#1E0F0A','#FFEDE2','#1E0F0A','#5C3B2E','#C2410C','#43261C','#FFC46B')},
  mono:      {name: 'Minimal Mono',          head: 'inter',     body: 'inter',      light: C('#FFFFFF','#F5F5F5','#EBEBEB','#0A0A0A','#3A3A3A','#8C8C8C','#0A0A0A','#FFFFFF','#0A0A0A','#FFFFFF','#A3A3A3','#FFFFFF','#E5E5E5','#6B6B6B'),
                                                                                    dark:  C('#0A0A0A','#161616','#202020','#F5F5F5','#BDBDBD','#7A7A7A','#F5F5F5','#0A0A0A','#F5F5F5','#0A0A0A','#5C5C5C','#0A0A0A','#2A2A2A','#9A9A9A')},
  ocean:     {name: 'Deep Ocean',            head: 'montserrat',body: 'inter',      light: C('#EEF6F8','#FFFFFF','#DDEDF1','#0B2533','#36515F','#7C929D','#0E9AA7','#FFFFFF','#0B2533','#EEF6F8','#9DB4BF','#5FE0E8','#CFE2E8','#F6B042'),
                                                                                    dark:  C('#061A24','#0B2533','#103140','#E6F3F6','#A8C2CC','#6D8792','#2FD4DC','#061A24','#E6F3F6','#061A24','#36515F','#0E7A83','#173B4B','#F6B042')},
  forest:    {name: 'Forest',                head: 'playfair',  body: 'inter',      light: C('#F2F1EA','#FFFFFF','#E4E3D6','#1E2A1E','#45503F','#868D7E','#2F6B3A','#FFFFFF','#1E2A1E','#F2F1EA','#A7AE9E','#B5D99C','#D7D6C6','#C98B3A'),
                                                                                    dark:  C('#141B14','#1D271D','#253125','#ECEFE4','#B9C2AF','#7F8977','#8FC47A','#141B14','#ECEFE4','#141B14','#45503F','#2F6B3A','#2E3A2E','#E0A85A')},
  pastel:    {name: 'Soft Pastel',           head: 'montserrat',body: 'montserrat', light: C('#FBF5FF','#FFFFFF','#F1E6FB','#2D2140','#5B4C70','#9A8CAB','#B07CF0','#FFFFFF','#2D2140','#FBF5FF','#C9BCD9','#F7B9D3','#EADDF5','#7FD8C3'),
                                                                                    dark:  C('#1C1528','#261D35','#302542','#F6EEFF','#CDBFE0','#8D80A0','#C9A2FF','#1C1528','#F6EEFF','#1C1528','#5B4C70','#7A4FC0','#382C4C','#8FE3CF')},
  brutal:    {name: 'Neo Brutal',            head: 'unbounded', body: 'inter',      light: C('#FFF8E1','#FFFFFF','#FFE97A','#111111','#2B2B2B','#666666','#FF4D2E','#FFFFFF','#111111','#FFE97A','#BDBDBD','#FFE97A','#111111','#2E5BFF'),
                                                                                    dark:  C('#111111','#1E1E1E','#2A2A2A','#FFF8E1','#D9D2BC','#8A8473','#FFE14D','#111111','#FFF8E1','#111111','#555555','#FF4D2E','#FFF8E1','#5C80FF')},
  corporate: {name: 'Corporate Blue',        head: 'inter',     body: 'inter',      light: C('#F4F7FB','#FFFFFF','#E7EEF7','#0F1E36','#3B4A60','#7D8A9C','#0B5FFF','#FFFFFF','#0F1E36','#FFFFFF','#9AA8BC','#66A3FF','#D9E2EE','#00B37E'),
                                                                                    dark:  C('#0A1426','#111E36','#172846','#EAF0F8','#AEBBCD','#6F7E93','#4D8DFF','#0A1426','#EAF0F8','#0A1426','#3B4A60','#0B5FFF','#1D2F50','#2DD4A0')},
  luxury:    {name: 'Black & Gold',          head: 'playfair',  body: 'montserrat', light: C('#F7F3EA','#FFFFFF','#EDE5D3','#141210','#3F3A33','#8A8273','#A8823E','#FFFFFF','#141210','#F7F3EA','#A59C8C','#D9B870','#DDD4C0','#5E4A2E'),
                                                                                    dark:  C('#0C0B0A','#171513','#211E1B','#F3EBDC','#C7BCA6','#857B6A','#D4AF6A','#0C0B0A','#F3EBDC','#0C0B0A','#4A443B','#A8823E','#2A2622','#B98E4C')},
  ufq:       {name: 'Amber',                 head: 'montserrat',body: 'inter',      light: C('#FBF6EE','#FFFFFF','#F3E7D4','#1F1A14','#4D453A','#8D8274','#E2A350','#1F1A14','#1F1A14','#FBF6EE','#B3A796','#F2C27E','#EADFCD','#3E7C8C'),
                                                                                    dark:  C('#15120E','#1F1A14','#2A241C','#FBF3E6','#CFC2AE','#8D8274','#E9AE5C','#15120E','#FBF3E6','#15120E','#4D453A','#B9782A','#332B21','#6FB3C4')},
  arch:      {name: 'Architectural Dark',    head: 'montserrat',body: 'inter',      light: C('#EDEBE7','#FFFFFF','#E2DFD9','#151617','#45474A','#8B8D90','#A8875A','#FFFFFF','#151617','#EDEBE7','#9FA1A4','#C8A97E','#D3D0CA','#5A7D8C'),
                                                                                    dark:  C('#121314','#1C1D1F','#26272A','#EDEDED','#B3B4B6','#76787B','#C8A97E','#121314','#EDEDED','#121314','#4A4B4E','#8A6A3E','#2C2D30','#7FA3B3')}
};
Object.assign(THEMES, /*@@THEMES40@@*/{});
const TOKENS = ['bg','surface','surface2','text','text2','text3','accent','accent2','onAccent','inv','onInv','onInv2','invAccent','line'];
function palette(doc, dark){
  const th = THEMES[doc.theme && doc.theme.preset] || THEMES.lime;
  const cu = (doc.theme && doc.theme.custom && doc.theme.custom[dark ? 'dark' : 'light']) || {};
  return Object.assign({}, dark ? th.dark : th.light, cu);
}
function fontsOf(doc){ const th = THEMES[doc.theme && doc.theme.preset] || THEMES.lime; return {head: (doc.theme && doc.theme.head) || th.head, body: (doc.theme && doc.theme.body) || th.body}; }
function applyTheme(el, doc, dark){
  const p = palette(doc, dark); TOKENS.forEach(k => el.style.setProperty('--t-' + k, p[k]));
  const f = fontsOf(doc); el.style.setProperty('--f-head', FONTS[f.head] || f.head); el.style.setProperty('--f-body', FONTS[f.body] || f.body);
}
const col = c => !c ? 'transparent' : (c[0] === '#' || c.startsWith('rgb') || c.startsWith('hsl') || c === 'transparent') ? c : `var(--t-${c})`;
const paint = (a, b, ang) => b ? `linear-gradient(${ang ?? 135}deg, ${col(a)}, ${col(b)})` : col(a);
const font = f => !f || f === 'body' ? 'var(--f-body)' : f === 'head' ? 'var(--f-head)' : (FONTS[f] || f);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

/* ---- icons (24px stroke) ---- */
const I = {
  box:'<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>', music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>', pin:'<path d="M12 22s7-7.5 7-12a7 7 0 1 0-14 0c0 4.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  arrowRight:'<path d="M5 12h14M13 6l6 6-6 6"/>', arrowLeft:'<path d="M19 12H5M11 6l-6 6 6 6"/>', arrowUpRight:'<path d="M7 17 17 7M8 7h9v9"/>', check:'<path d="m5 12 5 5L20 7"/>', checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  star:'<path d="m12 3 2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z"/>', heart:'<path d="M20.8 8.6a5 5 0 0 0-8.8-3.2 5 5 0 0 0-8.8 3.2c0 5.4 8.8 11 8.8 11s8.8-5.6 8.8-11z"/>',
  phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', pin:'<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>', home:'<path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>', chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  trend:'<path d="m3 17 6-6 4 4 8-8M15 7h6v6"/>', globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', camera:'<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="4"/>',
  play:'<path d="M7 4v16l13-8z"/>', download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', link:'<path d="M10 14a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1 1M14 10a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1-1"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/>', settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', mountain:'<path d="m8 3 4 8 5-5 5 15H2z"/>', snow:'<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>',
  car:'<path d="M5 17h14M5 17a2 2 0 1 1-4 0v-4l2-6h18l2 6v4a2 2 0 1 1-4 0"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>', plane:'<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
  wifi:'<path d="M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 20 0"/><circle cx="12" cy="20" r="1"/>', shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>', target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', award:'<circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/>',
  quote:'<path d="M3 21c3 0 7-1 7-8V5H3v8h4M14 21c3 0 7-1 7-8V5h-7v8h4"/>', image:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M18 6 6 18M6 6l12 12"/>', info:'<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>', layers:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'
};
const icon = (n, sw) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw || 2}" stroke-linecap="round" stroke-linejoin="round">${I[n] || I.star}</svg>`;

/* ---- shapes via clip-path ---- */
const MASK = {circle: 'ellipse(50% 50% at 50% 50%)', rounded: 'inset(0 round 12%)', arch: 'inset(0 round 50% 50% 0 0)', hexagon: 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)', triangle: 'polygon(50% 0,100% 100%,0 100%)',
  diamond: 'polygon(50% 0,100% 50%,50% 100%,0 50%)', star: 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)', leaf: 'inset(0 round 0 50% 0 50%)',
  blob: 'polygon(' + Array.from({length: 48}, (_, i) => { const a = i / 48 * Math.PI * 2, r = 46 + 4 * Math.sin(a * 3) + 2.5 * Math.cos(a * 5); return `${(50 + r * Math.cos(a)).toFixed(1)}% ${(50 + r * Math.sin(a)).toFixed(1)}%`; }).join(',') + ')'};
const CLIP = {
  triangle: 'polygon(50% 0,100% 100%,0 100%)', diamond: 'polygon(50% 0,100% 50%,50% 100%,0 50%)', hexagon: 'polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)',
  star: 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)', arrow: 'polygon(0 30%,62% 30%,62% 0,100% 50%,62% 100%,62% 70%,0 70%)',
  chevron: 'polygon(0 0,70% 0,100% 50%,70% 100%,0 100%,30% 50%)', parallelogram: 'polygon(20% 0,100% 0,80% 100%,0 100%)', blob: null
};

/* ---- assets ---- */
let ASSETS = {}; const blobs = {};
function setAssets(a){ ASSETS = a || {}; }
function addAsset(id, data){ ASSETS[id] = data; delete blobs[id]; }
function embedOf(u, e){
  let m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  if (m) return {iframe: true, kind: 'youtube', id: m[1], src: `https://www.youtube.com/embed/${m[1]}?rel=0&playsinline=1${e && e.autoplay ? '&autoplay=1&mute=1' : ''}${e && e.loop ? '&loop=1&playlist=' + m[1] : ''}${e && e.controls === false ? '&controls=0' : ''}`};
  m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return {iframe: true, kind: 'vimeo', id: m[1], src: `https://player.vimeo.com/video/${m[1]}?${e && e.autoplay ? 'autoplay=1&muted=1&' : ''}${e && e.loop ? 'loop=1&' : ''}playsinline=1`};
  return {iframe: false, kind: 'file', src: u};
}
const EMBLA = {slider: {w: 70}, loop: {w: 60}, autoscroll: {w: 34}, parallax: {w: 72}, scale: {w: 56}, opacity: {w: 56}, progress: {w: 44}, variable: {w: 0}, vertical: {w: 70}, cards: {w: 36}};
function emblaFx(box, e, pos){
  if (!box) return; const st = e.style, tr = box.querySelector('.etr'), slides = [...tr.children], vert = box.classList.contains('v'); if (!slides.length) return;
  const p = pos ?? +(box.dataset.pos || 0); box.dataset.pos = p; tr.style.transform = vert ? `translateY(${-p}px)` : `translateX(${-p}px)`;
  const view = vert ? box.clientHeight : box.clientWidth, ctr = p + view / 2;
  slides.forEach(s => { const c = (vert ? s.offsetTop + s.offsetHeight / 2 : s.offsetLeft + s.offsetWidth / 2), d = Math.min(1, Math.abs(c - ctr) / (view * 0.75));
    if (st === 'scale') s.style.transform = `scale(${1 - d * 0.22})`;
    if (st === 'opacity') s.style.opacity = 1 - d * 0.7;
    if (st === 'parallax'){ const m = s.querySelector('.mk-img,.mk-vid'); if (m){ m.style.transform = `translateX(${((c - ctr) / view) * -22}%) scale(1.35)`; } }
    if (st === 'cards') s.style.transform = `rotate(${(c - ctr) / view * 6}deg)`; });
  const pr = box.parentElement.querySelector('.eprog i'), max = Math.max(1, (vert ? tr.scrollHeight : tr.scrollWidth) - view); if (pr) pr.style.width = Math.min(100, p / max * 100) + '%';
}
function svgIcon(s, sw){ const [vb, at, inner] = s; return `<svg viewBox="${vb}" ${Object.entries(at || {}).map(([k, v]) => `${k.replace(/[A-Z]/g, m => '-' + m.toLowerCase())}="${k === 'strokeWidth' && sw ? sw : v}"`).join(' ')} ${!at || at.fill == null ? 'fill="currentColor"' : ''} stroke="${at && at.stroke ? 'currentColor' : 'none'}" width="100%" height="100%">${inner}</svg>`; }
function chartSVG(e, data, color, fs){
  const W = 1000, H = 600, mx = Math.max(...data.map(d => +d.v || 0), 0.0001), n = data.length;
  if (e.kind === 'pie' || e.kind === 'donut'){
    const tot = data.reduce((a, d) => a + Math.max(0, +d.v || 0), 0) || 1, R = 240, r0 = e.kind === 'donut' ? R * (e.hole ?? 0.58) : 0, cx = 300, cy = 300; let a0 = -Math.PI / 2, s = '';
    const mc = i => e.colors === 'single' ? `color-mix(in srgb, var(--t-accent) ${100 - (i % 6) * 14}%, var(--t-surface2))` : color(i);
    data.forEach((d, i) => { const a1 = a0 + Math.max(0, +d.v || 0) / tot * Math.PI * 2, L = a1 - a0 > Math.PI ? 1 : 0, P = (r, a) => `${cx + r * Math.cos(a)} ${cy + r * Math.sin(a)}`;
      s += `<path class="sl" style="--i:${i}" d="M${P(R, a0)} A${R} ${R} 0 ${L} 1 ${P(R, a1)} ${r0 ? `L${P(r0, a1)} A${r0} ${r0} 0 ${L} 0 ${P(r0, a0)}` : `L${cx} ${cy}`} Z" fill="${mc(i)}" stroke="var(--t-bg)" stroke-width="3"/>`; a0 = a1; });
    const leg = data.map((d, i) => `<div><i style="background:${mc(i)}"></i><span>${esc(d.l)}</span>${e.showV === false ? '' : `<b>${e.pct ? Math.round((+d.v || 0) / tot * 100) + '%' : esc(fmtNum(d.v, e.dec ?? 0, e.sep) + (e.unit ? (e.unit === '%' ? '' : ' ') + e.unit : ''))}</b>`}</div>`).join('');
    return `<div class="mk-pie" style="font-family:${font(e.font)};font-size:${fs}px;color:${col(e.color || 'text')}"><svg viewBox="0 0 600 600">${s}${e.kind === 'donut' && e.center ? `<text x="300" y="300" text-anchor="middle" dominant-baseline="central" font-size="${fs * 2.6}" font-weight="800" fill="currentColor">${esc(e.center)}</text>` : ''}</svg><div class="leg">${leg}</div></div>`;
  }
  const px = i => 40 + (n === 1 ? (W - 80) / 2 : i * (W - 80) / (n - 1)), py = v => H - 70 - (+v || 0) / mx * (H - 140);
  const pts = data.map((d, i) => [px(i), py(d.v)]), line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const smooth = e.smooth !== false && n > 2 ? pts.map((p, i) => { if (!i) return `M${p[0]} ${p[1]}`; const q = pts[i - 1], cx = (q[0] + p[0]) / 2; return `C${cx} ${q[1]} ${cx} ${p[1]} ${p[0]} ${p[1]}`; }).join(' ') : line;
  const c = col(e.barColor || 'accent');
  return `<div class="mk-line" style="font-family:${font(e.font)};font-size:${fs}px;color:${col(e.color || 'text')}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    ${e.grid !== false ? [0, .25, .5, .75, 1].map(k => `<line x1="40" x2="${W - 40}" y1="${H - 70 - k * (H - 140)}" y2="${H - 70 - k * (H - 140)}" stroke="var(--t-line)" stroke-width="1.5" vector-effect="non-scaling-stroke"/>`).join('') : ''}
    ${e.kind === 'area' ? `<defs><linearGradient id="ga${e.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".45"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs><path d="${smooth} L${px(n - 1)} ${H - 70} L${px(0)} ${H - 70} Z" fill="url(#ga${e.id})"/>` : ''}
    <path class="ln" d="${smooth}" fill="none" stroke="${c}" stroke-width="${e.lineW || 5}" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" pathLength="1"/></svg>
    <div class="pts">${pts.map((p, i) => `<span class="pt${i === e.hl ? ' hl' : ''}" style="left:${p[0] / W * 100}%;top:${p[1] / H * 100}%;--c:${i === e.hl ? col(e.hlColor || 'accent2') : c}">${e.showV === false ? '' : `<b>${esc(fmtNum(data[i].v, e.dec ?? 0, e.sep) + (e.unit ? (e.unit === '%' ? '' : ' ') + e.unit : ''))}</b>`}</span>`).join('')}</div>
    <div class="lbl">${data.map((d, i) => `<span style="left:${px(i) / W * 100}%">${esc(d.l)}</span>`).join('')}</div></div>`;
}
function widgetDoc(e){
  const P = e.params || {}, css = `html,body{margin:0;height:100%;background:transparent;font-family:Inter,system-ui,sans-serif;color:${P.color || '#111'};overflow:hidden}*{box-sizing:border-box}`;
  const W = {
    clock: `<div id="c" style="height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center"><b id="t" style="font-size:22vmin;font-weight:800;letter-spacing:-.03em"></b><span id="d" style="font-size:6vmin;opacity:.6"></span></div><script>const f=()=>{const n=new Date();t.textContent=n.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'${P.seconds ? ",second:'2-digit'" : ''}});d.textContent=n.toLocaleDateString([], {weekday:'long',day:'numeric',month:'long'})};f();setInterval(f,1000)<\/script>`,
    countdown: `<div style="height:100%;display:flex;align-items:center;justify-content:center;gap:4vmin;text-align:center">${['d', 'h', 'm', 's'].map(k => `<div><b id="${k}" style="display:block;font-size:20vmin;font-weight:800">0</b><span style="font-size:5vmin;opacity:.6">${{d: P.lD || 'days', h: P.lH || 'hours', m: P.lM || 'min', s: P.lS || 'sec'}[k]}</span></div>`).join('')}</div><script>const T=new Date(${JSON.stringify(P.date || '2027-01-01T00:00')}).getTime();const f=()=>{let x=Math.max(0,T-Date.now())/1000;d.textContent=Math.floor(x/86400);h.textContent=Math.floor(x%86400/3600);m.textContent=Math.floor(x%3600/60);s.textContent=Math.floor(x%60)};f();setInterval(f,1000)<\/script>`,
    marquee: `<div style="height:100%;display:flex;align-items:center;white-space:nowrap;overflow:hidden"><div id="m" style="display:inline-block;font-size:${P.size || 40}vmin;font-weight:800;animation:mq ${P.speed || 14}s linear infinite;padding-left:100%">${esc(P.text || 'MakeIt · ')}</div></div><style>@keyframes mq{to{transform:translateX(-100%)}}</style>`,
    typing: `<div style="height:100%;display:flex;align-items:center;font-size:${P.size || 14}vmin;font-weight:800"><span id="t"></span><span style="animation:b 1s steps(1) infinite">|</span></div><style>@keyframes b{50%{opacity:0}}</style><script>const W=${JSON.stringify((P.words || 'Design|Present|Share').split('|'))};let i=0,j=0,del=0;setInterval(()=>{const w=W[i%W.length];j+=del?-1:1;t.textContent=w.slice(0,j);if(j===w.length+6)del=1;if(del&&j===0){del=0;i++}},90)<\/script>`,
    ring: `<div style="height:100%;display:flex;align-items:center;justify-content:center;position:relative"><svg viewBox="0 0 120 120" style="height:90%;transform:rotate(-90deg)"><circle cx="60" cy="60" r="52" fill="none" stroke="${P.track || '#e5e5e5'}" stroke-width="10"/><circle id="r" cx="60" cy="60" r="52" fill="none" stroke="${P.accent || '#378ef0'}" stroke-width="10" stroke-linecap="round" stroke-dasharray="327" stroke-dashoffset="327" style="transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)"/></svg><b style="position:absolute;font-size:18vmin;font-weight:800">${+P.value || 72}%</b></div><script>setTimeout(()=>r.style.strokeDashoffset=327*(1-${(+P.value || 72) / 100}),150)<\/script>`,
    quotes: `<div id="q" style="height:100%;display:flex;flex-direction:column;justify-content:center;padding:6vmin;transition:opacity .6s"><p id="t" style="font-size:8vmin;font-weight:700;margin:0 0 3vmin;line-height:1.2"></p><span id="a" style="opacity:.6;font-size:5vmin"></span></div><script>const Q=${JSON.stringify((P.items || '“Simplicity is the ultimate sophistication.” — Leonardo da Vinci|“Design is how it works.” — Steve Jobs').split('|'))};let i=0;const s=()=>{const [x,y]=Q[i%Q.length].split(' — ');t.textContent=x;a.textContent=y?'— '+y:'';i++};s();setInterval(()=>{q.style.opacity=0;setTimeout(()=>{s();q.style.opacity=1},600)},${(+P.interval || 5) * 1000})<\/script>`,
    embed: `<iframe src="${esc(P.url || 'about:blank')}" style="border:0;width:100%;height:100%" allow="autoplay; fullscreen; clipboard-write; encrypted-media; picture-in-picture"></iframe>`,
    custom: P.html || '<div style="display:grid;place-items:center;height:100%;font:600 5vmin Inter">Your HTML</div>'
  };
  return `<!doctype html><meta charset="utf-8"><style>${css}${P.css || ''}</style>${W[e.widget || 'custom'] || W.custom}`;
}
function isVid(id){ const d = id && ASSETS[id]; if (!d) return false; return d.startsWith('data:video') || /^https?:\/\/.+\.(mp4|webm|mov|m4v|ogv)(\?|#|$)/i.test(d) || /youtu\.?be|vimeo\.com/i.test(d); }
function posterOf(id){ return ASSETS[id + '~p'] ? url(id + '~p') : null; }
/* one slot of media: image, video file or YouTube/Vimeo, live only while presenting */
function media(id, ctx, o){
  o = o || {}; const fit = o.fit || 'cover', u = url(id);
  if (!u) return `<div class="mk-ph">${icon('image', 1.6)}<span>${esc(ctx.phText || '')}</span></div>`;
  if (!isVid(id)) return `<img class="mk-img" src="${u}" alt="" draggable="false" style="object-fit:${fit}">`;
  const raw = ASSETS[id], emb = raw.startsWith('data:') ? null : embedOf(raw, {autoplay: true, loop: true}), pu = posterOf(id);
  if (ctx.mode === 'play' && !o.still){
    if (emb && emb.iframe) return `<iframe class="mk-vid" src="${emb.src.replace('autoplay=1&mute=1', 'autoplay=' + (o.autoplay === false ? 0 : 1) + '&mute=1')}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen frameborder="0"></iframe>`;
    return `<video class="mk-vid" src="${u}" ${pu ? `poster="${pu}"` : ''} muted playsinline loop ${o.autoplay === false ? '' : 'autoplay'} ${o.controls ? 'controls' : ''} preload="metadata" style="object-fit:${fit}"></video>`;
  }
  const still = pu ? `<img class="mk-img" src="${pu}" alt="" draggable="false" style="object-fit:${fit}">` : (raw.startsWith('data:') ? `<video class="mk-vid" src="${u}#t=0.5" muted preload="auto" style="object-fit:${fit}"></video>` : `<div class="mk-ph" style="background:#111;color:#fff">${icon('play', 1.6)}</div>`);
  return still + (ctx.mode !== 'static' ? `<div class="mk-vbadge sm"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></div>` : '');
}
/* gallery layouts: coverflow and stack positions are computed from the current index */
function galPos(box, e, cur){
  const items = [...box.querySelectorAll(':scope > .gi')], n = items.length; if (!n) return; cur = ((cur % n) + n) % n; box.dataset.cur = cur;
  items.forEach((it, i) => {
    let k = i - cur; if (e.loop !== false){ if (k > n / 2) k -= n; if (k < -n / 2) k += n; }
    if (e.style === 'coverflow'){ const a = Math.abs(k), sgn = Math.sign(k);
      it.style.transform = `translate(-50%,-50%) translateX(${k * 34}%) translateZ(${-a * 140}px) rotateY(${-sgn * Math.min(a, 1) * 42}deg) scale(${1 - Math.min(a, 3) * 0.06})`;
      it.style.zIndex = 50 - a; it.style.opacity = a > 2.5 ? 0 : 1; it.classList.toggle('on', k === 0); }
    else if (e.style === 'stack'){ const d = ((i - cur) % n + n) % n;
      it.style.transform = `translate(-50%,-50%) translate(${d * 3}%, ${d * 3}%) rotate(${d === 0 ? 0 : (d % 2 ? 1 : -1) * (2 + d * 1.5)}deg) scale(${1 - d * 0.04})`;
      it.style.zIndex = 50 - d; it.style.opacity = d > 3 ? 0 : 1; it.classList.toggle('on', d === 0); }
    else it.classList.toggle('on', i === cur);
  });
  box.parentElement.querySelectorAll('.g-thumbs .gt').forEach((t, i) => t.classList.toggle('on', i === cur));
  box.parentElement.querySelectorAll('.mk-dots i').forEach((d, i) => d.classList.toggle('on', i === cur));
}
function url(id){
  if (!id) return null;
  if (blobs[id]) return blobs[id];
  const d = ASSETS[id]; if (!d) return null;
  if (!d.startsWith('data:')) return blobs[id] = d;
  try {
    const i = d.indexOf(','), meta = d.slice(5, i), mime = meta.split(';')[0] || 'image/jpeg';
    const raw = meta.includes('base64') ? atob(d.slice(i + 1)) : decodeURIComponent(d.slice(i + 1));
    const u8 = new Uint8Array(raw.length); for (let k = 0; k < raw.length; k++) u8[k] = raw.charCodeAt(k);
    return blobs[id] = URL.createObjectURL(new Blob([u8], {type: mime}));
  } catch(e){ return blobs[id] = d; }
}
const hasAsset = id => !!ASSETS[id];

/* ---- number formatting ---- */
function fmtNum(v, dec, sep){
  const s = Number(v || 0).toFixed(dec || 0); let [a, b] = s.split('.');
  a = a.replace(/\B(?=(\d{3})+(?!\d))/g, sep === 'comma' ? ',' : sep === 'none' ? '' : ' ');
  return b ? a + (sep === 'comma' ? '.' : ',') + b : a;
}

/* ---- element → DOM ---- */
function shadowOf(e){ const s = e.shadow; return s && s.on ? `${s.x || 0}px ${s.y || 12}px ${s.b ?? 30}px ${col(s.c || 'rgba(0,0,0,0.25)')}` : ''; }
function elNode(e, ctx){
  const n = document.createElement('div');
  n.className = 'el t-' + e.type + (e.hidden ? ' hid' : '') + ((ctx.mode === 'play' || ctx.hoverDemo) && e.hover && e.hover !== 'none' ? ' hv-' + e.hover : '');
  if (e.hover && e.hover !== 'none'){ const H = e.hoverCfg || {}; if (H.i != null) n.style.setProperty('--hv-i', H.i); if (H.d != null) n.style.setProperty('--hv-d', H.d + 's'); if (H.c) n.style.setProperty('--hv-c', col(H.c)); }
  n.dataset.id = e.id;
  const s = n.style;
  s.left = e.x + 'px'; s.top = e.y + 'px'; s.width = e.w + 'px'; s.height = e.h + 'px';
  const tf = []; if (e.rot) tf.push(`rotate(${e.rot}deg)`); if (e.flipX) tf.push('scaleX(-1)'); if (e.flipY) tf.push('scaleY(-1)');
  if (tf.length) s.transform = tf.join(' ');
  if (e.opacity != null && e.opacity < 1) s.opacity = e.opacity;
  if (e.blend && e.blend !== 'normal') s.mixBlendMode = e.blend;
  const inn = document.createElement('div'); inn.className = 'in'; n.appendChild(inn);
  const is = inn.style, sh = shadowOf(e), strokeSh = e.stroke && e.strokeW ? `inset 0 0 0 ${e.strokeW}px ${col(e.stroke)}` : '';
  const boxSh = [strokeSh, sh].filter(Boolean).join(',');
  if (e.radius) is.borderRadius = e.radius + 'px';
  if (e.glass) { is.backdropFilter = is.webkitBackdropFilter = `blur(${e.glass}px) saturate(1.4)`; }
  const T = e.type;
  const typo = (o, x) => { o.fontFamily = font(x.font); o.fontSize = x.size + 'px'; o.fontWeight = x.weight; o.color = col(x.color); o.lineHeight = x.lh ?? 1.2; o.letterSpacing = (x.ls || 0) + 'em';
    if (x.upper) o.textTransform = 'uppercase'; if (x.italic) o.fontStyle = 'italic'; if (x.underline) o.textDecoration = 'underline'; };
  if (T === 'text'){
    is.background = paint(e.fill, e.fill2, e.gAngle); is.padding = (e.pad || 0) + 'px';
    is.alignItems = {top: 'flex-start', middle: 'center', bottom: 'flex-end'}[e.valign || 'top'];
    if (boxSh && (e.fill || e.stroke)) is.boxShadow = boxSh;
    const tx = document.createElement('div'); tx.className = 'tx'; typo(tx.style, e); tx.style.textAlign = e.align || 'left';
    if (e.cols > 1){ tx.style.columnCount = e.cols; tx.style.columnGap = (e.colGap ?? 40) + 'px'; tx.style.height = '100%'; }
    if (e.gradText && e.gradText.on){ tx.style.backgroundImage = `linear-gradient(${e.gradText.a ?? 90}deg, ${col(e.gradText.c1 || 'accent')}, ${col(e.gradText.c2 || 'accent2')})`; tx.style.webkitBackgroundClip = tx.style.backgroundClip = 'text'; tx.style.color = 'transparent'; }
    if (sh && !e.fill) tx.style.textShadow = `${e.shadow.x || 0}px ${e.shadow.y || 4}px ${e.shadow.b ?? 16}px ${col(e.shadow.c || 'rgba(0,0,0,0.3)')}`;
    let h = e.html || '';
    if (ctx.pageNo != null) h = h.replace(/\{page\}/g, ctx.pageNo).replace(/\{pages\}/g, ctx.pages);
    tx.innerHTML = h; inn.appendChild(tx);
  } else if (T === 'image'){
    if (boxSh) is.boxShadow = boxSh;
    const u = url(e.asset);
    if (u){ const im = document.createElement('img'); im.className = 'mk-img'; im.src = u; im.alt = e.caption || ''; im.draggable = false;
      im.style.objectFit = e.fit || 'cover'; im.style.objectPosition = `${e.px ?? 50}% ${e.py ?? 50}%`;
      const f = e.filters || {}; const fs = [];
      if (f.b != null && f.b !== 100) fs.push(`brightness(${f.b}%)`); if (f.c != null && f.c !== 100) fs.push(`contrast(${f.c}%)`); if (f.s != null && f.s !== 100) fs.push(`saturate(${f.s}%)`);
      if (f.g) fs.push(`grayscale(${f.g}%)`); if (f.blur) fs.push(`blur(${f.blur}px)`); if (f.h) fs.push(`hue-rotate(${f.h}deg)`); if (fs.length) im.style.filter = fs.join(' ');
      if (f.sep) fs.push(`sepia(${f.sep}%)`); if (f.inv) fs.push(`invert(${f.inv}%)`); if (fs.length) im.style.filter = fs.join(' ');
      if (e.zoom && e.zoom !== 100) im.style.transform = `scale(${e.zoom / 100})`, im.style.transformOrigin = `${e.px ?? 50}% ${e.py ?? 50}%`;
      inn.appendChild(im);
      if (e.tint){ const o = document.createElement('div'); o.style.cssText = `position:absolute;inset:0;background:${col(e.tint)};mix-blend-mode:${e.tintBlend || 'color'};opacity:${e.tintO ?? 1};pointer-events:none`; inn.appendChild(o); }
      if (e.vignette){ const o = document.createElement('div'); o.style.cssText = `position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,${e.vignette}) 100%);pointer-events:none`; inn.appendChild(o); }
      if (e.overlay){ const o = document.createElement('div'); o.style.cssText = `position:absolute;inset:0;background:${paint(e.overlay, e.overlay2, e.overlayA ?? 180)};opacity:${e.overlayO ?? 0.4};pointer-events:none`; inn.appendChild(o); }
    } else inn.innerHTML = `<div class="mk-ph">${icon('image', 1.6)}<span>${esc(ctx.phText || '')}</span></div>`;
  } else if (T === 'path'){
    const W = Math.max(1, e.w), H = Math.max(1, e.h), d = pathD(e.pts || [], W, H, e.closed);
    let fill = 'none', defs = '';
    if (e.fill && e.closed !== false){ if (e.fill2){ const a = (e.gAngle ?? 135) * Math.PI / 180, sx = Math.sin(a) / 2, sy = Math.cos(a) / 2, gi = 'pg' + e.id;
        defs = `<defs><linearGradient id="${gi}" x1="${.5 - sx}" y1="${.5 + sy}" x2="${.5 + sx}" y2="${.5 - sy}"><stop offset="0" style="stop-color:${col(e.fill)}"/><stop offset="1" style="stop-color:${col(e.fill2)}"/></linearGradient></defs>`; fill = `url(#${gi})`; }
      else fill = col(e.fill); }
    const sw = e.stroke ? (e.strokeW ?? 4) : 0, dash = e.dash === 'dash' ? `${sw * 3} ${sw * 2}` : e.dash === 'dot' ? `0 ${sw * 2}` : '';
    inn.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="position:absolute;left:0;top:0;overflow:visible">${defs}<path d="${d}" style="fill:${fill};stroke:${e.stroke ? col(e.stroke) : 'none'};stroke-width:${sw};stroke-linecap:${e.cap || (e.dash === 'dot' ? 'round' : 'round')};stroke-linejoin:${e.join || 'round'}${dash ? ';stroke-dasharray:' + dash : ''}"/></svg>`;
    if (sh) s.filter = `drop-shadow(${e.shadow.x || 0}px ${e.shadow.y || 12}px ${(e.shadow.b ?? 30) / 2}px ${col(e.shadow.c || 'rgba(0,0,0,0.25)')})`;
  } else if (T === 'shape'){
    const clip = CLIP[e.shape];
    is.background = paint(e.fill, e.fill2, e.gAngle);
    if (e.shape === 'ellipse') is.borderRadius = '50%';
    if (clip){ is.clipPath = clip; is.borderRadius = '0'; if (sh) s.filter = `drop-shadow(${e.shadow.x || 0}px ${e.shadow.y || 12}px ${(e.shadow.b ?? 30) / 2}px ${col(e.shadow.c || 'rgba(0,0,0,0.25)')})`; }
    else if (boxSh) is.boxShadow = boxSh;
  } else if (T === 'button'){
    const st = e.variant || 'solid';
    typo(is, e); is.padding = `0 ${e.pad ?? 28}px`; is.borderRadius = (e.radius ?? 999) + 'px';
    if (st === 'solid') is.background = paint(e.fill, e.fill2, e.gAngle);
    if (st === 'outline') { is.background = 'transparent'; is.boxShadow = `inset 0 0 0 ${e.strokeW || 2}px ${col(e.fill)}`; }
    if (st === 'glow') { is.background = paint(e.fill, e.fill2, e.gAngle); is.boxShadow = `0 0 0 1px ${col(e.fill)}, 0 0 32px ${col(e.fill)}`; }
    if (st === 'ghost') is.background = 'transparent';
    if (st === 'solid' && sh) is.boxShadow = sh;
    is.justifyContent = {left: 'flex-start', center: 'center', right: 'flex-end'}[e.align || 'center'];
    inn.innerHTML = (e.icon && e.iconPos !== 'right' ? (e.iconSvg ? svgIcon(e.iconSvg) : icon(e.icon, 2.2)) : '') + `<span>${e.html || ''}</span>` + (e.icon && e.iconPos === 'right' ? (e.iconSvg ? svgIcon(e.iconSvg) : icon(e.icon, 2.2)) : '');
  } else if (T === 'icon'){
    is.color = col(e.color); if (e.fill){ is.background = paint(e.fill, e.fill2, e.gAngle); is.padding = (e.pad ?? 18) + 'px'; } if (boxSh) is.boxShadow = boxSh;
    inn.innerHTML = e.svg ? svgIcon(e.svg, e.strokeW) : icon(e.icon, e.strokeW || 2);
  } else if (T === 'counter'){
    is.alignItems = {top: 'flex-start', middle: 'center', bottom: 'flex-end'}[e.valign || 'middle'];
    const tx = document.createElement('div'); tx.className = 'tx'; typo(tx.style, e); tx.style.textAlign = e.align || 'left'; tx.style.width = '100%'; tx.style.fontVariantNumeric = 'tabular-nums';
    tx.innerHTML = `${esc(e.prefix || '')}<span class="cv">${fmtNum(e.value, e.dec, e.sep)}</span><span style="font-size:${e.suffixScale ?? 0.4}em;font-weight:600">${esc(e.suffix || '')}</span>`;
    inn.appendChild(tx);
  } else if (T === 'chart'){
    is.background = col(e.fill); is.padding = (e.pad || 0) + 'px'; if (boxSh) is.boxShadow = boxSh;
    const data = e.data || [], mx = Math.max(...data.map(d => +d.v || 0), 0.0001);
    const fs = e.size || 20, br = e.barRadius ?? 10;
    const color = (i) => e.colors === 'multi' ? `var(--t-${['accent', 'accent2', 'text', 'text3', 'invAccent', 'text2'][i % 6]})` : (i === e.hl ? col(e.hlColor || 'accent2') : col(e.barColor || 'accent'));
    if (['line', 'area', 'pie', 'donut'].includes(e.kind)){ inn.innerHTML = chartSVG(e, data, color, fs); }
    else if (e.kind === 'hbar'){
      inn.innerHTML = `<div class="mk-hchart" style="font-family:${font(e.font)};font-size:${fs}px;color:${col(e.color || 'text')}">` + data.map((d, i) =>
        `<div class="r"><span class="l">${esc(d.l)}</span><span class="tr" style="--trk:${col(e.track || 'surface2')}"><i class="b" style="width:${(+d.v || 0) / mx * 100}%;background:${color(i)}"></i></span><span class="v">${e.showV === false ? '' : esc(fmtNum(d.v, e.dec ?? 0, e.sep) + (e.unit ? (e.unit === '%' ? '' : ' ') + e.unit : ''))}</span></div>`).join('') + '</div>';
    } else {
      inn.innerHTML = `<div class="mk-chart" style="--br:${br}px;font-family:${font(e.font)};font-size:${fs}px;color:${col(e.color || 'text')}">` + data.map((d, i) =>
        `<div class="c">${e.showV === false ? '' : `<span class="v">${esc(fmtNum(d.v, e.dec ?? 0, e.sep) + (e.unit ? (e.unit === '%' ? '' : ' ') + e.unit : ''))}</span>`}<i class="b" style="height:${(+d.v || 0) / mx * 78}%;background:${color(i)}"></i><span class="l">${esc(d.l)}</span></div>`).join('') + '</div>';
    }
  } else if (T === 'table'){
    is.background = col(e.fill); is.borderRadius = (e.radius || 0) + 'px'; is.overflow = 'hidden'; is.padding = (e.pad || 0) + 'px'; if (boxSh) is.boxShadow = boxSh;
    const rows = e.rows || [], nc = Math.max(1, ...rows.map(r => r.length));
    const tb = document.createElement('table'); tb.className = 'mk-table b-' + (e.borders || 'rows'); typo(tb.style, e);
    tb.style.setProperty('--tl', col(e.lineColor || 'line')); tb.style.setProperty('--tw', (e.lineW ?? 1) + 'px');
    if (e.cpad != null) tb.style.setProperty('--cp', `${e.cpad * 0.55}px ${e.cpad}px`); if (e.vcell) tb.style.setProperty('--va', e.vcell);
    if (e.fillH) tb.style.height = '100%';
    if (e.colW && e.colW.length === nc){ const sum = e.colW.reduce((a, b) => a + (+b || 1), 0), cg = document.createElement('colgroup'); e.colW.forEach(w => { const c = document.createElement('col'); c.style.width = ((+w || 1) / sum * 100) + '%'; cg.appendChild(c); }); tb.appendChild(cg); }
    const cover = new Set(), mAt = {};
    (e.merge || []).forEach(m => { mAt[m.r + ',' + m.c] = m; for (let r = m.r; r < m.r + m.rs; r++) for (let c = m.c; c < m.c + m.cs; c++) if (r !== m.r || c !== m.c) cover.add(r + ',' + c); });
    const tbody = document.createElement('tbody'); tb.appendChild(tbody);
    rows.forEach((r, ri) => { const tr = tbody.insertRow(); const isH = ri === 0 && e.header, isF = e.footer && ri === rows.length - 1 && rows.length > 1;
      if (isH){ tr.className = 'mk-th'; tr.style.background = col(e.headFill || 'inv'); tr.style.color = col(e.headColor || 'onInv'); }
      else if (isF){ tr.className = 'mk-tf'; if (e.footFill) tr.style.background = col(e.footFill); }
      else if (e.stripe && ri % 2 === (e.header ? 0 : 1)) tr.style.background = col(e.stripeFill || 'surface2');
      for (let ci = 0; ci < nc; ci++){ const k = ri + ',' + ci; if (cover.has(k)) continue;
        const td = tr.insertCell(); td.dataset.r = ri; td.dataset.c = ci; td.innerHTML = r[ci] ?? '';
        const m = mAt[k]; if (m){ if (m.rs > 1) td.rowSpan = m.rs; if (m.cs > 1) td.colSpan = m.cs; }
        td.style.textAlign = (e.colAlign && e.colAlign[ci]) || (ci > 0 && e.numRight ? 'right' : 'left');
        if (e.firstCol && ci === 0 && !isH) td.classList.add('fc');
        const cs = e.cells && e.cells[k]; if (cs){ if (cs.fill) td.style.background = col(cs.fill); if (cs.color) td.style.color = col(cs.color); if (cs.bold) td.style.fontWeight = 800; if (cs.align) td.style.textAlign = cs.align; if (cs.italic) td.style.fontStyle = 'italic'; }
      } });
    inn.appendChild(tb);
  } else if (T === 'video'){
    if (boxSh) is.boxShadow = boxSh; is.background = '#000'; is.overflow = 'hidden';
    const live = ctx.mode === 'play', emb = e.embed ? embedOf(e.embed, e) : null;
    if (live && emb && emb.iframe){ const f = document.createElement('iframe'); f.className = 'mk-vid'; f.src = emb.src; f.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media'; f.allowFullscreen = true; f.setAttribute('frameborder', '0'); inn.appendChild(f); }
    else if (live && (e.asset || (emb && !emb.iframe))){ const v = document.createElement('video'); v.className = 'mk-vid'; v.src = e.asset ? url(e.asset) : emb.src; if (e.poster) v.poster = url(e.poster);
      v.playsInline = true; v.muted = e.muted !== false; v.loop = !!e.loop; v.controls = e.controls !== false; v.preload = 'metadata'; v.style.objectFit = e.fit || 'cover'; inn.appendChild(v); }
    else { const pu = e.poster ? url(e.poster) : null;
      if (pu){ const im = document.createElement('img'); im.className = 'mk-img'; im.src = pu; im.draggable = false; im.style.objectFit = e.fit || 'cover'; inn.appendChild(im); }
      else { is.background = 'linear-gradient(135deg,#1b1b1b,#3a3a3a)'; }
      if (ctx.mode !== 'static') inn.insertAdjacentHTML('beforeend', `<div class="mk-vbadge"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></div>`); }
  } else if (T === 'carousel'){
    if (boxSh) is.boxShadow = boxSh; is.background = col(e.fill || 'surface2');
    const list = (e.assets || []).filter(Boolean);
    const tr = document.createElement('div'); tr.className = 'mk-car' + (e.trans === 'fade' ? ' fade' : '');
    (list.length ? list : [null]).forEach((a, i) => { const d = document.createElement('div'); if (i === 0) d.className = 'on';
      d.innerHTML = media(a, ctx, {fit: e.fit || 'cover', still: i > 0 && ctx.mode === 'play' ? false : undefined}); tr.appendChild(d); });
    inn.appendChild(tr);
    if (e.arrows !== false && list.length > 1) inn.insertAdjacentHTML('beforeend', '<button class="mk-arr p" aria-label="prev">‹</button><button class="mk-arr n" aria-label="next">›</button>');
    if (e.dots !== false && list.length > 1) inn.insertAdjacentHTML('beforeend', `<div class="mk-dots">${list.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`);
  } else if (T === 'gallery'){
    if (boxSh) is.boxShadow = boxSh; is.background = col(e.fill); is.overflow = 'hidden';
    const items = (e.items || []).filter(Boolean), st = e.style || 'grid', gap = e.gap ?? 12, r = e.itemR ?? 10, list = items.length ? items : [null, null, null];
    const cell = (a, i, extra) => `<div class="gi" data-i="${i}" style="border-radius:${r}px${extra || ''}">${media(a, ctx, {fit: e.fit || 'cover', autoplay: st === 'grid' || st === 'masonry' || st === 'strip' ? true : undefined})}</div>`;
    let h = '';
    if (st === 'grid'){ const cols = Math.max(1, e.cols || 3), rows = Math.ceil(list.length / cols); h = `<div class="mk-gal g-grid" style="grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr);gap:${gap}px">${list.map((a, i) => cell(a, i)).join('')}</div>`; }
    else if (st === 'masonry'){ h = `<div class="mk-gal g-masonry" style="column-count:${Math.max(1, e.cols || 3)};column-gap:${gap}px">${list.map((a, i) => cell(a, i, `;margin-bottom:${gap}px;aspect-ratio:${[4 / 5, 1, 3 / 4, 4 / 3, 1, 5 / 4][i % 6]}`)).join('')}</div>`; }
    else if (st === 'strip'){ h = `<div class="mk-gal g-strip" style="gap:${gap}px">${list.map((a, i) => cell(a, i, `;flex:0 0 ${e.itemW || 42}%`)).join('')}</div>`; }
    else if (st === 'thumbs'){ const th = e.thumbH ?? 18; h = `<div class="mk-gal g-thumbs-wrap" style="gap:${gap}px"><div class="g-main" style="flex:1">${list.map((a, i) => cell(a, i)).join('')}</div><div class="g-thumbs" style="height:${th}%;gap:${Math.max(4, gap * 0.6)}px">${list.map((a, i) => `<div class="gt${i ? '' : ' on'}" data-i="${i}" style="border-radius:${Math.max(0, r - 4)}px">${media(a, Object.assign({}, ctx, {mode: ctx.mode === 'play' ? 'thumb' : ctx.mode}), {fit: 'cover', still: true})}</div>`).join('')}</div></div>`; }
    else if (EMBLA[st]){ const vert = st === 'vertical', sz = st === 'variable' ? null : (e.itemW || EMBLA[st].w);
      const cards = list.map((a, i) => { const ws = st === 'variable' ? [38, 24, 46, 30, 52, 28][i % 6] : sz; const isObj = a && typeof a === 'object';
        const inner = isObj && a.k === 'text' ? `<div class="gtc" style="background:${col(a.bg || 'surface')};color:${col(a.color || 'text')}"><b style="font-family:${font(e.font || 'head')}">${esc(a.title || '')}</b><p>${esc(a.body || '')}</p></div>` : media(isObj ? a.id : a, ctx, {fit: e.fit || 'cover'});
        return `<div class="gi es" data-i="${i}" style="${vert ? 'height' : 'width'}:${ws}%;border-radius:${r}px;${vert ? 'margin-bottom' : 'margin-right'}:${gap}px">${inner}${e.captions && isObj && a.cap ? `<span class="gcap">${esc(a.cap)}</span>` : ''}</div>`; }).join('');
      h = `<div class="mk-gal g-embla ${vert ? 'v' : 'hz'} e-${st}"><div class="etr">${cards}</div></div>${st === 'progress' ? '<div class="eprog"><i></i></div>' : ''}`; }
    else { h = `<div class="mk-gal g-${st}">${list.map((a, i) => cell(a, i)).join('')}</div>`; }
    if (EMBLA[st] && e.arrows !== false && items.length > 1 && st !== 'autoscroll') h += '<button class="mk-arr p" aria-label="prev">‹</button><button class="mk-arr n" aria-label="next">›</button>';
    if (EMBLA[st] && e.dots !== false && items.length > 1 && !['autoscroll', 'progress'].includes(st)) h += `<div class="mk-dots">${items.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
    if ((st === 'coverflow' || st === 'stack' || st === 'thumbs') && e.arrows !== false && items.length > 1) h += '<button class="mk-arr p" aria-label="prev">‹</button><button class="mk-arr n" aria-label="next">›</button>';
    if (st === 'strip' && e.arrows !== false && items.length > 1) h += '<button class="mk-arr p" aria-label="prev">‹</button><button class="mk-arr n" aria-label="next">›</button>';
    if ((st === 'coverflow' || st === 'stack') && e.dots !== false && items.length > 1) h += `<div class="mk-dots">${items.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>`;
    inn.innerHTML = h;
    const box = inn.querySelector('.g-coverflow,.g-stack,.g-main'); if (box) galPos(box, e, st === 'coverflow' ? (e.start ?? Math.floor((list.length - 1) / 2)) : (e.start || 0));
    const etr = inn.querySelector('.etr'); if (etr) requestAnimationFrame(() => emblaFx(inn.querySelector('.g-embla'), e));
  } else if (T === 'model'){
    if (boxSh) is.boxShadow = boxSh; is.background = e.bg ? col(e.bg) : 'transparent'; is.overflow = 'hidden';
    const pu = e.poster ? url(e.poster) : null, emb = e.embed && /sketchfab\.com/.test(e.embed);
    if (ctx.mode === 'play' && emb){ const m = e.embed.match(/([0-9a-f]{32})/); inn.innerHTML = `<iframe class="mk-vid" src="https://sketchfab.com/models/${m ? m[1] : ''}/embed?autostart=1&ui_infos=0&ui_controls=0&ui_watermark=0${e.autoRotate !== false ? '&autospin=0.3' : ''}" allow="autoplay; fullscreen; xr-spatial-tracking" frameborder="0"></iframe>`; }
    else inn.innerHTML = `<div class="mk-3d">${pu ? `<img class="mk-img" src="${pu}" style="object-fit:contain" draggable="false">` : `<div class="mk-ph">${icon('box', 1.6)}<span>${esc(e.name || '3D')}</span></div>`}${ctx.mode !== 'static' && !pu ? '' : ''}</div>`;
  } else if (T === 'audio'){
    const st = e.style || 'bar'; is.color = col(e.color || 'text'); is.background = st === 'hidden' ? 'transparent' : paint(e.fill || 'surface', e.fill2, e.gAngle); if (boxSh && st !== 'hidden') is.boxShadow = boxSh;
    if (st === 'hidden'){ inn.innerHTML = ctx.mode === 'play' ? '' : `<div class="mk-aud-h">${icon('music', 2)}</div>`; }
    else inn.innerHTML = `<div class="mk-aud s-${st}"><button class="ap" style="background:${col(e.accent || 'accent')};color:${col(e.onAccent || 'onAccent')}" aria-label="play"><svg viewBox="0 0 24 24"><path class="pl" d="M8 5v14l11-7z" fill="currentColor"/><path class="pa" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg></button>${st === 'bar' ? `<div class="ai"><b style="font-family:${font(e.font)}">${esc(e.title || '')}</b><span>${esc(e.artist || '')}</span><div class="pr"><i></i></div></div><em class="tm">0:00</em>` : ''}</div>`;
  } else if (T === 'widget'){
    if (boxSh) is.boxShadow = boxSh; is.background = e.fill ? col(e.fill) : 'transparent'; is.overflow = 'hidden';
    if (ctx.mode === 'static' || ctx.mode === 'thumb') inn.innerHTML = `<div class="mk-wph">${icon('code', 1.6)}<span>${esc(e.name || 'Widget')}</span></div>`;
    else { const f = document.createElement('iframe'); f.className = 'mk-wf'; f.setAttribute('sandbox', 'allow-scripts allow-popups allow-same-origin'); f.setAttribute('frameborder', '0'); f.setAttribute('scrolling', 'no'); f.style.colorScheme = 'normal';
      if (e.src) f.src = e.src; else f.srcdoc = widgetDoc(e); if (ctx.mode !== 'play') f.style.pointerEvents = 'none'; inn.appendChild(f); }
  } else if (T === 'map'){
    if (boxSh) is.boxShadow = boxSh; is.overflow = 'hidden'; is.background = '#e8e4dc';
    inn.innerHTML = mapInner(e, ctx, e.w, e.h);
  } else if (T === 'compare'){
    if (boxSh) is.boxShadow = boxSh;
    const ua = url(e.a), ub = url(e.b), pos = e.pos ?? 50;
    const img = (u, id) => media(id, ctx, {fit: 'cover'});
    inn.innerHTML = `<div class="mk-cmp">${img(ua, e.a)}<div class="after" style="clip-path:inset(0 0 0 ${pos}%)">${img(ub, e.b)}</div><div class="bar" style="left:${pos}%"><div class="knob">⇆</div></div>${e.la ? `<span class="lab a">${esc(e.la)}</span>` : ''}${e.lb ? `<span class="lab b">${esc(e.lb)}</span>` : ''}</div>`;
  }
  if (e.mask && MASK[e.mask]){ is.clipPath = MASK[e.mask]; if (e.mask === 'circle') is.borderRadius = '0'; }
  return n;
}
function pathD(pts, W, H, closed){
  if (!pts.length) return '';
  const X = v => +(v * W).toFixed(2), Y = v => +(v * H).toFixed(2);
  let d = `M${X(pts[0].x)} ${Y(pts[0].y)}`;
  const seg = (a, b) => (a.ox == null && b.ix == null) ? ` L${X(b.x)} ${Y(b.y)}` : ` C${X(a.ox ?? a.x)} ${Y(a.oy ?? a.y)} ${X(b.ix ?? b.x)} ${Y(b.iy ?? b.y)} ${X(b.x)} ${Y(b.y)}`;
  for (let i = 1; i < pts.length; i++) d += seg(pts[i - 1], pts[i]);
  if (closed && pts.length > 2){ d += seg(pts[pts.length - 1], pts[0]) + ' Z'; }
  return d;
}
function renderPage(page, doc, stage, ctx){
  ctx = ctx || {};
  stage.innerHTML = ''; stage.style.width = doc.w + 'px'; stage.style.height = doc.h + 'px';
  stage.style.background = paint(page.bg || 'bg', page.bg2, page.bgAngle);
  const f = document.createDocumentFragment();
  if (doc.master && page.useMaster !== false && ctx.mode !== 'master') doc.master.elements.forEach(e => { const n = elNode(e, ctx); n.classList.add('ms'); f.appendChild(n); });
  page.elements.forEach(e => f.appendChild(elNode(e, ctx)));
  stage.appendChild(f);
}
/* ---------- maps: tile providers, Google / Yandex embeds, 2GIS, animations ---------- */
const MAPP = {
  osm: {n: 'OpenStreetMap', u: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', max: 19, at: '© OpenStreetMap'},
  voyager: {n: 'Carto Voyager', u: 'https://a.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}@2x.png', max: 20, at: '© OpenStreetMap © CARTO'},
  light: {n: 'Carto Light', u: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}@2x.png', max: 20, at: '© OpenStreetMap © CARTO'},
  dark: {n: 'Carto Dark', u: 'https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png', max: 20, at: '© OpenStreetMap © CARTO'},
  sat: {n: 'Esri Satellite', u: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', max: 19, at: '© Esri, Maxar, Earthstar'},
  hybrid: {n: 'Esri Hybrid', u: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', o: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', max: 19, at: '© Esri'},
  topo: {n: 'OpenTopoMap', u: 'https://a.tile.opentopomap.org/{z}/{x}/{y}.png', max: 17, at: '© OpenTopoMap'},
  google: {n: 'Google Maps', embed: 1}, yandex: {n: 'Yandex Maps', embed: 1}, '2gis': {n: '2GIS'}
};
const MAPANIM = {
  none: null,
  zoomIn: (i) => [{transform: 'scale(1)'}, {transform: `scale(${1 + 0.6 * i})`}],
  zoomOut: (i) => [{transform: `scale(${1 + 0.6 * i})`}, {transform: 'scale(1)'}],
  kenburns: (i) => [{transform: 'scale(1.05) translate(2%,1.5%)'}, {transform: `scale(${1.05 + 0.4 * i}) translate(-3%,-2%)`}],
  panL: (i) => [{transform: `scale(1.3) translateX(${8 * i}%)`}, {transform: `scale(1.3) translateX(${-8 * i}%)`}],
  panR: (i) => [{transform: `scale(1.3) translateX(${-8 * i}%)`}, {transform: `scale(1.3) translateX(${8 * i}%)`}],
  panU: (i) => [{transform: `scale(1.3) translateY(${8 * i}%)`}, {transform: `scale(1.3) translateY(${-8 * i}%)`}],
  panD: (i) => [{transform: `scale(1.3) translateY(${-8 * i}%)`}, {transform: `scale(1.3) translateY(${8 * i}%)`}],
  swing: (i) => [{transform: `scale(1.3) rotate(${-4 * i}deg)`}, {transform: `scale(1.3) rotate(${4 * i}deg)`}],
  orbit: () => [{transform: 'scale(2.1) rotate(0deg)'}, {transform: 'scale(2.1) rotate(360deg)'}],
  dive: (i) => [{transform: 'scale(1) rotate(0deg)'}, {transform: `scale(${1 + 1.2 * i}) rotate(${12 * i}deg)`}]
};
const mapMaxScale = e => { const a = e.mapAnim; if (!a || !MAPANIM[a.type]) return 1; return {zoomIn: 1 + 0.6 * (a.int ?? 1), zoomOut: 1 + 0.6 * (a.int ?? 1), kenburns: 1.05 + 0.4 * (a.int ?? 1), orbit: 2.1, dive: 1 + 1.2 * (a.int ?? 1)}[a.type] || 1.3; };
const wx = (lng, z) => (lng + 180) / 360 * 256 * Math.pow(2, z);
const wy = (lat, z) => { const s = Math.sin(Math.max(-85.05, Math.min(85.05, lat)) * Math.PI / 180); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * 256 * Math.pow(2, z); };
const unx = (x, z) => x / (256 * Math.pow(2, z)) * 360 - 180;
const uny = (y, z) => { const n = Math.PI - 2 * Math.PI * y / (256 * Math.pow(2, z)); return 180 / Math.PI * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n))); };
function tileProv(e){ const p = e.provider || 'osm'; if (MAPP[p] && MAPP[p].u) return p; if (p === 'google' || p === 'yandex') return /^(k|h|sat|skl)$/.test(e.mtype || '') ? (e.mtype === 'k' || e.mtype === 'sat' ? 'sat' : 'hybrid') : 'voyager'; return 'voyager'; }
/* tiles as absolutely positioned <img>s covering w×h (+ overscan) around the centre at a fractional zoom */
function mapTiles(e, w, h, view){
  const P = MAPP[tileProv(e)], zoom = Math.max(1, Math.min(P.max, +(view ? view.zoom : e.zoom) || 14)), lat = +(view ? view.lat : e.lat) || 0, lng = +(view ? view.lng : e.lng) || 0;
  const S = view ? 1 : mapMaxScale(e), extra = S > 1.25 ? 1 : 0, zi = Math.min(P.max, Math.floor(zoom) + extra), k = Math.pow(2, zoom - zi);
  const ov = S > 1.25 && /orbit|dive/.test((e.mapAnim || {}).type || '') ? 1.6 : view ? 1.5 : 1.1;
  const cx = wx(lng, zi), cy = wy(lat, zi), vw = w * ov / k, vh = h * ov / k, x0 = cx - vw / 2, y0 = cy - vh / 2, n = Math.pow(2, zi);
  let t = ''; const urlT = (u, x, y) => u.replace('{z}', zi).replace('{x}', ((x % n) + n) % n).replace('{y}', y);
  for (let ty = Math.floor(y0 / 256); ty <= Math.floor((y0 + vh) / 256); ty++){ if (ty < 0 || ty >= n) continue;
    for (let tx = Math.floor(x0 / 256); tx <= Math.floor((x0 + vw) / 256); tx++){ const l = (tx * 256 - x0), tp = (ty * 256 - y0);
      t += `<img src="${urlT(P.u, tx, ty)}" crossorigin="anonymous" draggable="false" alt="" onerror="this.style.visibility='hidden'" style="left:${l}px;top:${tp}px">`; if (P.o) t += `<img src="${urlT(P.o, tx, ty)}" crossorigin="anonymous" draggable="false" alt="" onerror="this.style.visibility='hidden'" style="left:${l}px;top:${tp}px">`; } }
  const left = (w - vw * k) / 2, top = (h - vh * k) / 2;
  return {html: `<div class="mk-mapl" style="left:${left}px;top:${top}px;width:${vw}px;height:${vh}px;transform:scale(${k})">${t}</div>`, zoom, lat, lng};
}
function mapPins(e, w, h, view){
  const z = +(view ? view.zoom : e.zoom) || 14, lat = +(view ? view.lat : e.lat) || 0, lng = +(view ? view.lng : e.lng) || 0, cx = wx(lng, z), cy = wy(lat, z);
  return (e.markers || []).filter(m => m && isFinite(+m.lat) && isFinite(+m.lng)).map((m, i) => { const x = w / 2 + wx(+m.lng, z) - cx, y = h / 2 + wy(+m.lat, z) - cy;
    const ps = e.pinStyle || 'pin'; if (ps !== 'pin') return `<div class="mk-pin p-${esc(ps)}" style="left:${x / w * 100}%;top:${y / h * 100}%;--pc:${m.color || e.pinColor || '#e5484d'};--i:${i};--ps:${+e.pinS || 1}"><i>${ps === 'num' ? i + 1 : ''}</i>${m.label ? `<b>${esc(m.label)}</b>` : ''}</div>`;
    return `<div class="mk-pin" style="--ps:${+e.pinS || 1};left:${x / w * 100}%;top:${y / h * 100}%;--pc:${m.color || e.pinColor || '#e5484d'};--i:${i}"><svg viewBox="0 0 24 32"><path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0z" fill="var(--pc)"/><circle cx="12" cy="11.5" r="4.6" fill="#fff"/></svg>${m.label ? `<b>${esc(m.label)}</b>` : ''}</div>`; }).join('');
}
/* look: colour adjustments of the map picture (pins and drawings keep their own colours) */
const MAPLOOK = {none: {}, mono: {s: 0, c: 105}, dark: {inv: 100, h: 180, b: 92, c: 92, s: 70}, blueprint: {s: 0, inv: 100, c: 110, tint: '#0B4BA8', tintO: .62}, sepia: {sep: 60, s: 80, b: 104}, warm: {s: 115, tint: '#FFB067', tintO: .22}, cold: {s: 90, tint: '#5EA8FF', tintO: .22}, pale: {s: 45, b: 112, c: 85}, vivid: {s: 165, c: 108}, contrast: {s: 0, c: 170, b: 108}, brass: {s: 0, tint: '#C98A4B', tintO: .4}};
function mapFilter(e){ const f = e.mapF || {}, a = []; if (f.b != null && f.b !== 100) a.push(`brightness(${f.b}%)`); if (f.c != null && f.c !== 100) a.push(`contrast(${f.c}%)`); if (f.inv) a.push(`invert(${f.inv}%)`); if (f.h) a.push(`hue-rotate(${f.h}deg)`); if (f.s != null && f.s !== 100) a.push(`saturate(${f.s}%)`); if (f.sep) a.push(`sepia(${f.sep}%)`); if (f.blur) a.push(`blur(${f.blur}px)`); return a.join(' '); }
const mapTint = e => e.mapF && e.mapF.tint && e.mapF.tintO ? `<div class="mk-mapti" style="background:${esc(e.mapF.tint)};opacity:${+e.mapF.tintO}"></div>` : '';
function mapShapes(e, w, h, view){
  if (!(e.shapes || []).length) return ''; const z = +(view ? view.zoom : e.zoom) || 14, lat = +(view ? view.lat : e.lat) || 0, lng = +(view ? view.lng : e.lng) || 0, cx = wx(lng, z), cy = wy(lat, z);
  const P = p => [w / 2 + wx(+p[1], z) - cx, h / 2 + wy(+p[0], z) - cy]; let s = '', lb = '';
  e.shapes.forEach((g, i) => { const pts = (g.pts || []).map(P); if (!pts.length) return; const col = esc(g.color || '#e5484d'), sw = +g.w || 5, fo = g.fo ?? .22; let c = pts[0];
    if (g.t === 'circle'){ const mpp = 156543.03392 * Math.cos(+g.pts[0][0] * Math.PI / 180) / Math.pow(2, z), r = (+g.r || 300) / mpp; s += `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="${col}" fill-opacity="${fo}" stroke="${col}" stroke-width="${sw}"/>`; }
    else { const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (g.t === 'area' ? 'Z' : ''); s += `<path d="${d}" pathLength="1" class="${g.t === 'line' && !g.dash ? 'mk-route' : ''}" style="--i:${i}" fill="${g.t === 'area' ? col : 'none'}" fill-opacity="${fo}" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${g.dash ? 'stroke-dasharray=".012 .012"' : ''}/>`;
      c = g.t === 'area' ? [pts.reduce((a, p) => a + p[0], 0) / pts.length, pts.reduce((a, p) => a + p[1], 0) / pts.length] : pts[Math.floor(pts.length / 2)]; }
    if (g.label) lb += `<div class="mk-mlab" style="left:${c[0]}px;top:${c[1]}px;color:${col}">${esc(g.label)}</div>`; });
  return `<svg class="mk-mapsh" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>${lb}`;
}
function mapLayer(e, w, h, view){ const f = mapFilter(e); return `<div class="mk-mapf"${f ? ` style="filter:${f}"` : ''}>${mapTiles(e, w, h, view).html}</div>${mapTint(e)}${mapShapes(e, w, h, view)}<div class="mk-pins">${mapPins(e, w, h, view)}</div>`; }
function mapEmbedURL(e){ const lat = +e.lat || 0, lng = +e.lng || 0, z = Math.round(+e.zoom || 14);
  if (e.provider === 'google') return `https://maps.google.com/maps?q=${lat},${lng}&t=${e.mtype || 'm'}&z=${z}&hl=${e.lang || 'en'}&output=embed`;
  if (e.provider === 'yandex') return `https://yandex.com/map-widget/v1/?ll=${lng},${lat}&z=${z}&l=${e.mtype || 'map'}${(e.markers || []).length ? '&pt=' + e.markers.map(m => `${m.lng},${m.lat},pm2rdm`).join('~') : ''}&lang=${e.lang || 'en_US'}`;
  return ''; }
function mapInner(e, ctx, w, h){
  const P = MAPP[e.provider] || MAPP.osm, live = ctx.mode === 'play' || ctx.mode === 'edit', attr = `<div class="mk-mattr">${esc(P.at || P.n)}</div>`;
  const F = mapFilter(e), over = `${mapTint(e)}${e.interactive === false || ctx.mode === 'edit' ? mapShapes(e, w, h) + `<div class="mk-pins">${mapPins(Object.assign({}, e, {zoom: Math.round(+e.zoom || 14)}), w, h)}</div>` : ''}`;
  if (P.embed && live) return `<div class="mk-map2"><div class="mk-mapa"><iframe class="mk-mapif" src="${mapEmbedURL(e)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen ${ctx.mode !== 'play' || e.interactive === false ? 'tabindex="-1"' : ''} style="${ctx.mode !== 'play' || e.interactive === false ? 'pointer-events:none;' : ''}${F ? 'filter:' + F : ''}"></iframe>${over}</div>${e.title ? `<div class="mk-mapt">${esc(e.title)}</div>` : ''}</div>`;
  if (e.provider === '2gis'){ const stat = e.poster ? url(e.poster) : `https://static.maps.2gis.com/1.0?s=${Math.min(1200, Math.round(w))}x${Math.min(1200, Math.round(h))}&c=${e.lat},${e.lng}&z=${Math.round(e.zoom || 15)}${(e.markers || []).map(m => `&pt=${m.lat},${m.lng}~k:p~c:rd`).join('')}`;
    return `<div class="mk-map2"><div class="mk-mapa"><img class="mk-img" src="${stat}" style="object-fit:cover;${F ? 'filter:' + F : ''}" draggable="false" onerror="this.style.opacity=0">${mapTint(e)}${mapShapes(e, w, h)}</div><div class="mk-mattr">© 2GIS</div>${e.title ? `<div class="mk-mapt">${esc(e.title)}</div>` : ''}</div>`; }
  return `<div class="mk-map2"><div class="mk-mapa">${mapLayer(e, w, h)}</div>${P.embed ? `<div class="mk-mattr">${esc(P.n)} · ${esc(MAPP[tileProv(e)].at)}</div>` : attr}${e.title ? `<div class="mk-mapt">${esc(e.title)}</div>` : ''}</div>`;
}
function mapAnimate(n, e, delay){
  const a = e.mapAnim, f = a && MAPANIM[a.type]; const box = n.querySelector('.mk-mapa'); if (!f || !box) return null;
  return box.animate(f(a.int ?? 1), {duration: (a.dur ?? 8) * 1000, delay: ((a.delay || 0) + (delay || 0)) * 1000, easing: a.ease || 'ease-in-out', fill: 'both', iterations: a.loop === 'once' || !a.loop ? 1 : Infinity, direction: a.loop === 'alternate' ? 'alternate' : 'normal'});
}
/* drag to pan, wheel / buttons to zoom; re-renders tiles in place. onChange(view) gets {lat,lng,zoom}. */
function mapInteract(host, e, onChange, opt){
  opt = opt || {}; if (MAPP[e.provider || 'osm'] && (MAPP[e.provider].embed || e.provider === '2gis') && !opt.force) return () => {};
  const v = {lat: +e.lat || 0, lng: +e.lng || 0, zoom: +e.zoom || 14}, W = () => host.clientWidth, H = () => host.clientHeight, P = MAPP[tileProv(e)];
  const scaleK = () => opt.scale || (host.getBoundingClientRect().width / W()) || 1;
  const draw = () => { const w = e.w, h = e.h; host.querySelector('.mk-mapa').innerHTML = mapLayer(e, w, h, v); onChange && onChange(Object.assign({}, v)); };
  let d = null; const lay = () => host.querySelector('.mk-mapa');
  const down = ev => { if (ev.button !== 0 || ev.target.closest('button')) return; ev.stopPropagation(); d = {x: ev.clientX, y: ev.clientY, moved: false}; host.setPointerCapture(ev.pointerId); host.classList.add('drag'); };
  const move = ev => { if (!d) return; const dx = ev.clientX - d.x, dy = ev.clientY - d.y; if (Math.abs(dx) + Math.abs(dy) > 3) d.moved = true; lay().style.transform = `translate(${dx / scaleK() / (W() ? host.clientWidth / e.w : 1)}px,${dy / scaleK() / (W() ? host.clientWidth / e.w : 1)}px)`; };
  const up = ev => { if (!d) return; host.classList.remove('drag'); const k = scaleK() * (host.clientWidth / e.w), dx = (ev.clientX - d.x) / k, dy = (ev.clientY - d.y) / k, moved = d.moved; d = null; lay().style.transform = '';
    if (moved){ v.lng = unx(wx(v.lng, v.zoom) - dx, v.zoom); v.lat = uny(wy(v.lat, v.zoom) - dy, v.zoom); draw(); ev.stopPropagation(); host.addEventListener('click', x => x.stopPropagation(), {capture: true, once: true}); }
    else if (opt.onClick){ const r = host.getBoundingClientRect(), px = (ev.clientX - r.left) / k - e.w / 2, py = (ev.clientY - r.top) / k - e.h / 2; opt.onClick({lng: unx(wx(v.lng, v.zoom) + px, v.zoom), lat: uny(wy(v.lat, v.zoom) + py, v.zoom)}, v, draw); } };
  const wheel = ev => { ev.preventDefault(); ev.stopPropagation(); v.zoom = Math.max(2, Math.min(P.max, v.zoom + (ev.deltaY < 0 ? 0.5 : -0.5))); draw(); };
  host.addEventListener('pointerdown', down); host.addEventListener('pointermove', move); host.addEventListener('pointerup', up); host.addEventListener('wheel', wheel, {passive: false});
  let btns = null; if (opt.buttons !== false){ btns = document.createElement('div'); btns.className = 'mk-mapz'; btns.innerHTML = '<button data-z="1">+</button><button data-z="-1">−</button>'; host.appendChild(btns);
    btns.onclick = ev => { const b = ev.target.closest('[data-z]'); if (!b) return; ev.stopPropagation(); v.zoom = Math.max(2, Math.min(P.max, v.zoom + +b.dataset.z)); draw(); }; btns.onpointerdown = ev => ev.stopPropagation(); }
  return {view: v, draw, set(o){ Object.assign(v, o); draw(); }, dispose(){ host.removeEventListener('pointerdown', down); host.removeEventListener('pointermove', move); host.removeEventListener('pointerup', up); host.removeEventListener('wheel', wheel); btns && btns.remove(); }};
}
return {MAPLOOK, mapLayer, mapFilter, wx, wy, unx, uny, MAPP, MAPANIM, mapTiles, mapPins, mapInner, mapAnimate, mapInteract, mapEmbedURL, tileProv, EMBLA, emblaFx, svgIcon, widgetDoc, isVid, posterOf, media, galPos, embedOf, MASK, pathD, FONTS, THEMES, TOKENS, palette, fontsOf, applyTheme, col, paint, font, esc, icon, ICONS: I, CLIP, setAssets, addAsset, url, hasAsset, fmtNum, elNode, renderPage};
})();
