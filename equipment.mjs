// Keep the manufacturer's photos and demonstrations on their original pages.
import {illustration as photo} from './academy.mjs?v=2026123001';
import {parts} from './component-data.mjs?v=2026123001';
export {photo};
const sylex = product => ['SYLEX',`https://www.sylex.sk/product/${product}/`];
const flex = product => ['FLEXOPTIX',`https://www.flexoptix.net/en/${product}.html`];
const fluke = product => ['Fluke Networks',`https://www.flukenetworks.com/datacom-cabling/fiber-testing/${product}`];
const inspection = post => ['Fluke Networks',`https://www.flukenetworks.com/blog/cabling-chronicles/${post}`];
const mmc='1x16f-mmc-to-1x16f-mmc-16-fiber-cable';
const cleaning='best-practices-cleaning-your-fiber-cleaning';
export const equipment={
  mmc:['MMC head','Find the green housing and black push-pull boot. The ferrule aligns several fibers at once.',
    ...sylex(mmc)],
  fiber:['Fiber','Follow the yellow jacket between the two MMC heads. The glass fibers are inside.',
    ...sylex(mmc)],
  bundle:['Fanout','Follow one head to the separate LC ends. The linked 16-fiber product differs from this 12-leg exercise.',
    ...sylex('1x16f-mmc-to-1x16f-lc-16-fiber-duralino-fanout')],
  optic:['Optic','Look for the duplex LC socket. This module has one pair; the practice diagram has two positions.',
    ...flex('p-1396-10')],
  lc:['LC connector','Find the two tips in each duplex connector. Match TX at one end to RX at the other.',
    ...flex('s2-ll-x')],
  panel:['Rack view','Find the row of modules in this 1U panel. Match the rack and height before choosing a port.',
    ...sylex('vertex-1u-19-high-density-panel-12-module-capacity')],
  lcModule:['LC patching module','Follow the fibers behind the front ports. This LC module is different from the fictional 32-port MMC cassette.',
    ...sylex('vertex-6x-lc-duplex-patching-module')],
  lcLoop:['LC loopback','The short loop joins the two LC tips. A direct loop leaves the installed route out of the test.',
    'Infinite Cables','https://www.infinitecables.com/products/loopback-tester-singlemode-lc-lc-9-micron-yellow'],
  mmcLoop:['MMC loopback','The return cord ends at one MMC head. Verify the loop mapping and required attenuation before testing.',
    ...sylex('mmc-16f-loopback')],
  vfl:['VFL','Trace isolated fiber with visible light. Use the correct LC adapter and never look into the end.',
    ...fluke('VisiFault-Visual-Fault-Locator')],
  power:['Optical power meter','Read power in dBm at the correct wavelength. Compare it with the installed optic’s limits.',
    ...fluke('SimpliFiber-Pro-Optical-Power-Meter-and-Fiber-Test-Kits')],
  inspect:['End-face inspection','Use a compatible probe on an isolated connector. Inspect again after cleaning.',
    ...inspection('golden-rule-fiber-inspection-keeps-times')],
  residue:['Surface residue','Look at the marks across the center. A dark channel alone cannot identify contamination.',
    ...inspection(cleaning)],
  clear:['Clear end face','Compare the center with the residue example. Use the inspection criteria for the connector.',
    ...inspection(cleaning)]
};

// Introduce each part once. Later lessons use their own working diagrams.
const lessonPhotos={
  optics:['optic','vfl'],path:['lc','fiber'],'mmc-fanout':['mmc','bundle'],
  readings:['power'],'fault-evidence':['inspect'],cleaning:['residue','clear'],
  loopbacks:['lcLoop','mmcLoop']
};
const demos={
  mmc:'https://www.youtube.com/watch?v=tXFPiskgfMo',
  lc:'https://www.youtube.com/watch?v=Wi-XeIaR34Y'
};
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
function sources(key,expanded=false) {
  const [label,,maker,url]=equipment[key];
  return `<div class="equipment-links"><a class="part-link" href="./components.html#part-${key}"><span>How it works</span><span class="sr-only">: <span>${label}</span></span></a>${link(url,`<span>Photos</span> · <bdi>${maker}</bdi>`)}${demos[key]?link(demos[key],'<span>Watch US Conec</span>'):''}
    ${expanded&&key==='mmc'?link('https://www.usconec.com/featured-products/mmc-connector-solutions/speed-of-deployment','<span>US Conec: MMC alignment &amp; polarity</span>'):''}</div>`;
}
export function photoGroup(keys) {
  return `<div class="equipment-group">${keys.map(key=>{
    const [label]=equipment[key];
    return `<div class="equipment-item">${photo(key)}<div><strong>${label}</strong><p>${parts[key].role}</p></div>${sources(key)}</div>`;
  }).join('')}</div>`;
}
export function mountEquipment() {
  if(document.querySelector('.component-guide'))return;
  for(const section of document.querySelectorAll('.course .lesson-section')) {
    const keys=lessonPhotos[section.id];
    if(keys)section.querySelector('.lesson-objective').insertAdjacentHTML('afterend',photoGroup(keys));
  }
  document.querySelector('.site-credit')?.insertAdjacentHTML('beforeend',`<details class="academy-data"><summary>Equipment sources</summary>
    ${Object.entries(equipment).map(([key,[label,cue]])=>`<div class="equipment-source">${photo(key)}<div><strong>${label}</strong><p>${cue}</p>${sources(key,true)}</div></div>`).join('')}</details>`);
}
