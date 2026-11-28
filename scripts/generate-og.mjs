// Gera public/og.png (1200×630) para compartilhamento em redes sociais.
// Uso: npm run og
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));

const svg = /* svg */ `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0f0616"/><stop offset="1" stop-color="#2b0f40"/>
    </linearGradient>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#a064cf" stop-opacity=".55"/><stop offset="1" stop-color="#a064cf" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="body" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#5d8c16"/><stop offset=".3" stop-color="#a6d644"/>
      <stop offset=".46" stop-color="#d6f28c"/><stop offset=".64" stop-color="#a4d343"/><stop offset="1" stop-color="#4f7a10"/>
    </linearGradient>
    <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ecfbbd"/><stop offset=".5" stop-color="#bfe766"/><stop offset="1" stop-color="#86b72a"/>
    </linearGradient>
    <radialGradient id="acai" cx=".38" cy=".25" r=".85">
      <stop offset="0" stop-color="#9a5cc6"/><stop offset=".22" stop-color="#6f2e9a"/>
      <stop offset=".55" stop-color="#42125f"/><stop offset="1" stop-color="#1e0629"/>
    </radialGradient>
    <radialGradient id="berry" cx=".35" cy=".3" r=".75">
      <stop offset="0" stop-color="#6c3a8f"/><stop offset=".55" stop-color="#2c0d3d"/><stop offset="1" stop-color="#12041a"/>
    </radialGradient>
    <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5fae4f"/><stop offset="1" stop-color="#1f5a2c"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="900" cy="300" r="380" fill="url(#glow)"/>

  <g transform="translate(640 120) scale(1.25)">
    <ellipse cx="210" cy="326" rx="150" ry="14" fill="#000" opacity=".4"/>
    <path d="M26 152 C 32 246, 108 306, 210 306 C 312 306, 388 246, 394 152 Z" fill="url(#body)"/>
    <ellipse cx="210" cy="152" rx="184" ry="40" fill="url(#rim)"/>
    <ellipse cx="210" cy="155" rx="170" ry="32" fill="#1a0523"/>
    <path d="M44 160 C 50 98, 126 56, 210 54 C 294 56, 370 98, 376 160 C 330 182, 90 182, 44 160 Z" fill="url(#acai)"/>
    <path d="M76 140 C 118 110, 178 98, 234 102 C 288 106, 324 122, 344 140" stroke="#b27ad8" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M110 113 C 154 85, 214 79, 268 91" stroke="#c18ae2" stroke-opacity=".35" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="150" cy="96" rx="58" ry="13" transform="rotate(-14 150 96)" fill="#fff" opacity=".2"/>
    <g transform="translate(250 54) rotate(-18)"><path d="M0 0 C 18 -34, 62 -40, 84 -22 C 60 -4, 26 8, 0 0 Z" fill="url(#leaf)"/></g>
    <g transform="translate(244 58) rotate(-120)"><path d="M0 0 C 14 -26, 48 -30, 64 -16 C 46 -2, 20 6, 0 0 Z" fill="url(#leaf)"/></g>
    <circle cx="258" cy="78" r="15" fill="url(#berry)"/><circle cx="284" cy="86" r="14" fill="url(#berry)"/>
    <circle cx="268" cy="100" r="14" fill="url(#berry)"/><circle cx="236" cy="92" r="12" fill="url(#berry)"/>
    <circle cx="253" cy="73" r="3.5" fill="#fff" opacity=".7"/><circle cx="279" cy="81" r="3" fill="#fff" opacity=".65"/>
  </g>

  <text x="80" y="150" fill="#d2f08a" font-family="DejaVu Sans" font-weight="700" font-size="22" letter-spacing="5">303 NORTE · BRASÍLIA · DESDE 2011</text>
  <text x="76" y="290" fill="#ffffff" font-family="C059" font-style="italic" font-size="112" letter-spacing="-3">Açaí</text>
  <text x="76" y="400" fill="#ffffff" font-family="C059" font-weight="700" font-size="112" letter-spacing="-3">Floresta</text>
  <text x="80" y="480" fill="#e0cff9" font-family="DejaVu Sans" font-size="30">Açaí com autenticidade.</text>
  <text x="80" y="522" fill="#e0cff9" font-family="DejaVu Sans" font-size="30">Origem e qualidade comprovadas.</text>
  <rect x="0" y="606" width="1200" height="24" fill="#b9e45a"/>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('OG gerada em', out);
