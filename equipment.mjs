// Keep the manufacturer's photos and demonstrations on their original pages.
import {illustration as photo} from './academy.mjs?v=20261230';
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

// Rack and port lessons lead with their interactive maps. The real panel and
// LC module are optional examples in Equipment sources, not the practice CAS.
const lessonPhotos={
  optics:['optic','vfl'],path:['lc','fiber'], 'trace-loops':['optic','lc'],
  viewpoint:['lc','optic'],'mmc-fanout':['mmc','bundle'],
  'fim-path':['bundle','mmc'],'lc-position':['lc','optic'],
  'worked-ticket':['lc','mmc'],'lldp-neighbors':['optic'],readings:['power','optic'],
  'polarity-checks':['lc','mmc'],'fault-evidence':['mmc','inspect'],cleaning:['residue','clear'],
  vfl:['vfl','lc'],'test-evidence':['vfl','power'],loopbacks:['lcLoop','mmcLoop'],
  'compare-loops':['lcLoop','mmcLoop'],'change-evidence':['inspect','power'],'connected-case':['vfl','power']
};
const demos={
  mmc:'https://www.youtube.com/watch?v=tXFPiskgfMo',
  lc:'https://www.youtube.com/watch?v=Wi-XeIaR34Y'
};
const fullComparisons=new Set(['optics','path','mmc-fanout','lc-position','readings','cleaning','test-evidence','loopbacks']);
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
function sources(key,expanded=false) {
  const [,,maker,url]=equipment[key];
  return `<div class="equipment-links">${link(url,`<span>Photos</span> · <bdi>${maker}</bdi>`)}${demos[key]?link(demos[key],'<span>Watch US Conec</span>'):''}
    ${expanded&&key==='mmc'?link('https://www.usconec.com/featured-products/mmc-connector-solutions/speed-of-deployment','<span>US Conec: MMC alignment &amp; polarity</span>'):''}</div>`;
}
export function photoGroup(keys,compact=false) {
  return `<div class="equipment-group${compact?' compact-photos':''}">${keys.map(key=>{
    const [label,cue]=equipment[key];
    return `<div class="equipment-item"><button type="button" data-photo="${key}" aria-haspopup="dialog">${photo(key)}<strong>${label}</strong></button>
      ${compact?'':`<p>${cue}</p>${sources(key)}`}</div>`;
  }).join('')}</div>`;
}
export function mountEquipment() {
  const modal=document.createElement('dialog');
  modal.className='equipment-dialog';
  modal.setAttribute('aria-labelledby','equipment-title');
  document.body.append(modal);
  document.addEventListener('click',event=>{
    const key=event.target.closest('[data-photo]')?.dataset.photo;
    if(!key)return;
    const [label,cue]=equipment[key];
    modal.innerHTML=`<form method="dialog"><h2 id="equipment-title">${label}</h2><button autofocus>Close ×</button></form>
      ${photo(key,label)}<p>${cue}</p>${sources(key,true)}`;
    modal.showModal();
    modal.scrollTop=0;
  });
  const hero=document.querySelector('.academy-model');
  if(hero)hero.insertAdjacentHTML('afterbegin',`<button type="button" class="hero-photo" data-photo="mmc" aria-haspopup="dialog">
    ${photo('mmc')}<span>MMC head</span></button>${sources('mmc')}`);
  for(const section of document.querySelectorAll('.course .lesson-section')) {
    const keys=lessonPhotos[section.id];
    if(keys)section.querySelector('.lesson-objective').insertAdjacentHTML('afterend',photoGroup(keys,!fullComparisons.has(section.id)));
  }
  document.querySelector('.site-credit')?.insertAdjacentHTML('beforeend',`<details class="academy-data"><summary>Equipment sources</summary>
    ${Object.entries(equipment).map(([key,[label]])=>`<div class="equipment-source"><button type="button" data-photo="${key}" aria-haspopup="dialog">${label}</button>${sources(key)}</div>`).join('')}</details>`);
}
