import {mmcHead,mmcLoopback} from './loop-visuals.mjs?v=2026110103';
import {lcLoopback} from './test-tool-visuals.mjs?v=20261101';
const paints = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${Object.entries({
    shell:['#637080','#eff4fa','#a6b4c5','#4d5868','#c8d1d9'],
    cobalt:['#004788','#51b9ff','#027be0','#004fb9','#002a62'],
    graphite:['#181c25','#535e6d','#242e3b','#10151e','#364152'],
    gold:['#c47a00','#fff3b6','#ffc42e','#e89500','#ffcc49'],
    green:['#176948','#68e5b2','#139669','#066247','#063c2c']
  }).map(([id,colors])=>`<linearGradient id="art-${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/4}" stop-color="${c}"/>`).join('')}</linearGradient>`).join('')}
</defs></svg>`;
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const endFace=`<circle cx="120" cy="68" r="62" fill="url(#art-graphite)"/>
  <circle cx="120" cy="68" r="54" fill="url(#art-shell)" stroke="#637080" stroke-width="2"/>
  <circle cx="120" cy="68" r="34" fill="#e6f1f4" stroke="#849ba4"/>
  <circle cx="120" cy="68" r="5" fill="#91a5af" stroke="#667f8a"/>`;
const drawings={
  port:`<rect x="9" y="36" width="222" height="64" rx="6" fill="url(#art-graphite)"/>
    ${repeat(4,i=>`<rect x="${22+i*51}" y="52" width="42" height="32" rx="3" fill="url(#art-shell)"/>
      <rect x="${26+i*51}" y="56" width="34" height="24" fill="#142030"/>
      <path d="M${30+i*51} 76h26" stroke="#dbab49" stroke-width="3" stroke-dasharray="2 2"/>`)}
    <rect x="72" y="51" width="44" height="34" rx="3" fill="none" stroke="#56bcff" stroke-width="4"/>`,
  ferrule:`<rect x="28" y="49" width="146" height="38" fill="url(#art-shell)"/>
    <rect x="0" y="44" width="66" height="48" rx="4" fill="url(#art-cobalt)"/>
    <ellipse cx="174" cy="68" rx="9" ry="19" fill="#f6f8fa" stroke="#8c9aab"/>
    <path d="M15 68H174" stroke="#0571bd" stroke-width="4" stroke-dasharray="6 3"/><circle cx="174" cy="68" r="4" fill="#126fc4"/>`,
  splice:`<path d="M0 68H240" stroke="#fab916" stroke-width="16"/>
    <path d="M55 68H185" stroke="url(#art-shell)" stroke-width="16"/>
    <rect x="54" y="48" width="132" height="40" rx="10" fill="#d7e7ef" stroke="#879dae" stroke-width="2"/>
    <path d="M54 68H186" stroke="#1281c2" stroke-width="5"/><circle cx="120" cy="68" r="9" fill="none" stroke="#06497b" stroke-width="2"/>`,
  fiber:`<path d="M105 31H68C-5 31 -5 105 68 105H105" stroke="#e6a307" stroke-width="9" fill="none"/>
    <path d="M105 30H68C-5 30 -5 104 68 104H105" stroke="#ffda43" stroke-width="6" fill="none"/>
    ${mmcHead(124,7,false)}${mmcHead(124,81,false)}`,
  mmc:`<g transform="translate(72 39) rotate(-15 48 29) scale(1.86)">
    <path d="M-65 24H-20" stroke="#ffbf17" stroke-width="7"/>${mmcHead(0,0,false)}</g>`,
  mmcLoop:mmcLoopback(138,58),
  lcLoop:lcLoopback(205,32,{scale:1.55}),
  clear:endFace,
  residue:endFace+[[102,80,4],[107,86,2],[119,68,3],[124,64,1.5],[145,51,4],[93,46,2],[136,97,1]].map(([x,y,r])=>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="#32363b"/>`).join(''),
  inspect:`<g transform="translate(120 0) scale(.55)">${endFace}</g>
    <g transform="rotate(-18 90 88)"><rect x="14" y="68" width="116" height="42" rx="16" fill="url(#art-cobalt)"/>
    <rect x="103" y="72" width="39" height="34" rx="6" fill="url(#art-graphite)"/>
    <path d="M142 76L184 82V96L142 102Z" fill="url(#art-shell)"/><circle cx="76" cy="88" r="10" fill="#172337"/></g>`,
  panel:`<rect x="2" y="49" width="236" height="38" rx="3" fill="url(#art-graphite)"/>
    ${repeat(12,i=>`<rect x="${13+i*18}" y="55" width="16" height="26" rx="2" fill="url(#art-shell)"/>`)}`,
  lcModule:`<rect x="17" y="34" width="206" height="68" rx="6" fill="url(#art-graphite)"/>
    ${repeat(6,i=>`<rect x="${25+i*32}" y="49" width="30" height="38" rx="3" fill="url(#art-cobalt)"/>
    <path d="M${33+i*32} 57v22m14-22v22" stroke="#102b46" stroke-width="9"/>`)}`,
  bundle:`${repeat(12,i=>`<path d="M78 68 C129 68 140 ${13+i*10} 197 ${13+i*10}" fill="none" stroke="${i===6?'#b73c16':'#e3a100'}" stroke-width="${i===6?4:2.5}"/>
    <rect x="188" y="${9+i*10}" width="26" height="8" rx="2" fill="url(#art-cobalt)"/>`)}
    <rect x="12" y="48" width="54" height="40" rx="4" fill="url(#art-green)"/>
    <rect x="56" y="53" width="39" height="30" rx="4" fill="url(#art-graphite)"/>`,
  list:`<rect x="65" y="6" width="110" height="124" rx="11" fill="url(#art-shell)"/><rect x="71" y="12" width="98" height="112" rx="9" fill="white"/>
    ${repeat(4,i=>`<path d="M83 ${32+i*24}l5 5 9-10" fill="none" stroke="#0066cc" stroke-width="4"/>
      <path d="M107 ${32+i*24}h47" stroke="#8595a5" stroke-width="5"/>`)}`,
  lc:`<g transform="rotate(-18 120 70)">${repeat(2,i=>`<g transform="translate(${i*7} ${i*35+43})">
    <path d="M-22 0H85" stroke="#d79200" stroke-width="9"/><path d="M-22 -1H85" stroke="#ffce31" stroke-width="6"/>
    <path d="M-22 -3H85" stroke="#ffe797" stroke-width="1.5"/>
    <path d="M58-6L110-13H125V13H110L58 6Z" fill="url(#art-cobalt)"/>
    ${repeat(6,j=>`<path d="M${65+j*7} ${-7-j}q3 ${7+j} 0 ${14+j*2}" stroke="#033e8b" stroke-width="2.2" fill="none"/>`)}
    <rect x="171" y="-6" width="24" height="12" fill="url(#art-shell)"/>
    <rect x="112" y="-15" width="67" height="30" rx="3" fill="url(#art-cobalt)"/>
    <path d="M133 -14l-10 -13h11l24 13H149l-17-9 7 9" fill="#2c98f8" stroke="#0066cc"/>
    <path d="M149 -9V9M156-9V9M163-9V9" stroke="#0559b1" stroke-width="3"/>
    <rect x="108" y="-14" width="10" height="28" rx="2" fill="url(#art-shell)"/>
  </g>`)}</g>`,
  cas:`<g transform="translate(15 29) skewY(6)">
    <path d="M0 0L22-17H207L185 0" fill="url(#art-shell)"/><path d="M185 0L207-17V51L185 68" fill="#313947"/>
    <rect width="186" height="68" rx="3" fill="url(#art-graphite)"/>
    ${repeat(16,i=>`<g transform="translate(${6+i*11} 9)">${repeat(2,j=>`<rect y="${j*28}" width="9" height="22" rx="1" fill="#0e2520" stroke="#669487"/>
    <rect x="1.6" y="${2+j*28}" width="6" height="16" rx="1" fill="${i===11&&!j?'url(#art-gold)':'url(#art-green)'}"/>
    <rect x="3" y="${5+j*28}" width="3" height="10" fill="#081d1a"/>`)}</g>`)}
  </g>`,
  vfl:`<g transform="rotate(-24 120 66)">
    <rect x="19" y="48" width="163" height="36" rx="8" fill="url(#art-graphite)"/>
    <rect x="27" y="48" width="7" height="36" fill="url(#art-shell)"/>
    <rect x="39" y="57" width="68" height="18" rx="3" fill="#131923"/>
    <text x="73" y="70" text-anchor="middle" style="font:bold 12px system-ui;fill:white;letter-spacing:3px">VFL</text>
    <rect x="75" y="42" width="24" height="7" rx="3" fill="#d12e34"/>
    ${repeat(9,i=>`<rect x="${127+i*5}" y="48" width="3" height="36" fill="#11151c"/>`)}
    <path d="M178 48L199 56V76L178 84Z" fill="url(#art-shell)"/>
    <rect x="199" y="58" width="13" height="16" rx="2" fill="url(#art-graphite)"/>
    <path d="M212 66H274" stroke="#ff3c37" stroke-width="3"/><circle cx="213" cy="66" r="4" fill="#ff4646"/>
  </g>`,
  power:`<g transform="rotate(-9 120 65)"><rect x="74" y="5" width="92" height="120" rx="14" fill="url(#art-cobalt)"/>
    <rect x="80" y="11" width="80" height="108" rx="10" fill="#242e3b"/>
    <rect x="86" y="24" width="68" height="47" rx="4" fill="#e0ffef"/>
    <text x="120" y="47" text-anchor="middle" style="font:bold 19px monospace;fill:#0c3936">−4.2</text>
    <text x="120" y="62" text-anchor="middle" style="font:11px system-ui;fill:#0c3936">dBm</text>
    ${repeat(3,i=>`<circle cx="${96+24*i}" cy="94" r="8" fill="url(#art-shell)"/>`)}</g>`,
  badge:`<path d="M95 70L70 116L92 111L104 129L126 80L141 129L151 111L172 116L148 66" fill="#0066cc"/>
    <circle cx="120" cy="54" r="48" fill="url(#art-shell)"/><circle cx="120" cy="54" r="42" fill="#063265"/>
    <circle cx="120" cy="54" r="37" fill="url(#art-cobalt)" stroke="#8fd2ff" stroke-width="2"/>
    <path d="M101 55l13 13 25-28" fill="none" stroke="white" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>`
};
export function illustration(key,alt='') {
  const style=`class="equipment-photo photo-${key}"`;
  if(key==='optic')return `<img ${style} src="./assets/optic.svg" alt="${alt}" draggable="false">`;
  if(!Object.hasOwn(drawings,key))return '';
  return `<svg ${style} viewBox="0 0 240 136" ${alt?`role="img" aria-label="${alt}"`:'aria-hidden="true"'} dir="ltr">${drawings[key]}</svg>`;
}
export function art(key) {
  const drawing=illustration(key);
  return drawing?`<i class="academy-art">${drawing}</i>`:'';
}
const mark=`<svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
  <rect width="32" height="32" rx="9" fill="#0066cc"/>
  <path d="M0 13h8Q14 13 16 7h7M0 16H26M0 19h8Q14 19 16 25h7" fill="none" stroke="white" stroke-width="1.7"/>
  <g fill="white"><circle cx="23" cy="7" r="2.2"/><circle cx="26" cy="16" r="2.2"/><circle cx="23" cy="25" r="2.2"/></g></svg>`;

export function mountAcademy() {
  const header=document.querySelector('main > header');
  const workbench=document.querySelector('#troubleshoot-workbench');
  const brand=header.querySelector('.brand');
  if(workbench) header.after(brand.querySelector('h1'));
  brand?.remove();
  document.body.insertAdjacentHTML('afterbegin',paints);
  document.body.prepend(header);
  header.classList.add('academy-bar');
  header.insertAdjacentHTML('afterbegin',`<a class="academy-brand" href="./home.html">${mark}<span>Fiber Optics Fundamentals</span></a>
    <nav class="academy-links" aria-label="Learning resources">
      <a href="./learn.html">Learn</a><a href="./simulations.html">Simulations</a>
      <a href="./index.html">Troubleshoot</a><a href="./quiz.html">Exams</a>
      <a href="./quiz.html#progress">My progress</a>
      <button type="button" data-reference="">Quick reference</button>
    </nav>`);
  const updateActive=()=>{
    const page=location.pathname.endsWith('fanout-replacement.html')?'simulations.html':location.pathname.split('/').pop();
    for(const a of header.querySelectorAll('.academy-links a')){
      if(a.getAttribute('href')===`./${page}${location.hash==='#progress'?'#progress':''}`) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
  };
  updateActive();
  window.addEventListener('hashchange',updateActive);
  document.querySelectorAll('.academy-grid a').forEach((a,i)=>a.insertAdjacentHTML('afterbegin',art(['optic','lc','vfl','power'][i])));
  document.querySelectorAll('.fg-steps > li').forEach((li,i)=>li.insertAdjacentHTML('afterbegin',art(['bundle','mmc','list','lc','power'][i])));
  document.querySelector('.site-credit')?.insertAdjacentHTML('beforeend',`<details class="academy-data">
    <summary>Privacy</summary><p>Progress stays in this browser. The course counter stores a random browser ID without an expiry and counts exam completions and active time. It does not receive answers or scores.</p>
    <p>Equipment illustrations are local. Manufacturer photos and demonstrations open on external sites.</p></details>`);
}
