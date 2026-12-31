import {parts} from './component-data.mjs?v=2026123001';
import {equipment,photo} from './equipment.mjs?v=2026123001';

const groups=[
  ['Light and connectors',['port','optic','fiber','lc','ferrule']],
  ['Patching and routing',['mmc','bundle','panel','lcModule','cas','splice']],
  ['Test tools',['lcLoop','mmcLoop','vfl','power']],
  ['Inspection and cleaning',['inspect','residue','clear']]
];
const labels={port:'Switch port',ferrule:'Ferrule',panel:'Rack panel',cas:'CAS / cassette',splice:'Fusion splice'};
const label=key=>labels[key]??equipment[key][0];
const lessons={
  port:'ports',optic:'optics',fiber:'path',lc:'lc-position',ferrule:'fault-evidence',mmc:'mmc-fanout',
  bundle:'mmc-fanout',panel:'position',lcModule:'rack-path',cas:'ends',splice:'fault-evidence',
  lcLoop:'loopbacks',mmcLoop:'compare-loops',vfl:'vfl',power:'readings',inspect:'cleaning',residue:'cleaning',clear:'cleaning'
};
const fluke=slug=>['Fluke Networks',`https://www.flukenetworks.com/blog/cabling-chronicles/${slug}`];
const cisco=['Cisco · Catalyst 9000','https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9200-switch-stack/222738-troubleshoot-fiber-links-on-catalyst-900.html'];
const cleaning=['Cisco','https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html'];
const alignment=['US Conec · MMC','https://www.usconec.com/featured-products/mmc-connector-solutions/speed-of-deployment'];
const ferrule=['US Conec · TMT','https://www.usconec.com/featured-products/mmc-connector-solutions/performance'];
const connectors=fluke('101-series-know-your-fiber-connectors');
const extraSources={
  port:[['Cisco · Catalyst 9300','https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'],cisco],
  optic:[cisco],fiber:[fluke('what-is-fiber-optics')],
  lc:[connectors,['US Conec · ELiMENT','https://www.usconec.com/featured-products/eliment-duplex-lc-uniboot']],
  ferrule:[connectors,ferrule,cleaning],mmc:[alignment,ferrule],lcModule:[connectors],cas:[alignment,ferrule],
  splice:[fluke('101-series-splice-or-not-splice'),['Fluke Networks · OptiFiber Pro','https://www.flukenetworks.com/blog/cabling-chronicles/troubleshooting-fusion-splices']],
  lcLoop:[cisco],mmcLoop:[['SYLEX · 16F (PDF)','https://www.sylex.sk/downloads/FOI/drawing/mmc-16f-loopback_drawing.pdf']],
  power:[['Fluke Networks · dB / dBm','https://www.flukenetworks.com/knowledge-base/dsp-fta-series/db-vs-dbm']],
  inspect:[['Fluke Networks · FI-500','https://www.flukenetworks.com/installation-and-test/fiber-inspection-and-cleaning/fi-500-fiberInspector-micro']],
  residue:[cleaning],clear:[cleaning]
};
function entry(key) {
  const {role,inside,check}=parts[key];
  const sources=equipment[key]?[equipment[key].slice(2)]:[];
  sources.push(...(extraSources[key]??[]));
  return `<article id="part-${key}" tabindex="-1" aria-labelledby="name-${key}">
    <div class="part-intro">${photo(key)}<div><h2 id="name-${key}">${label(key)}</h2><p>${role}</p></div></div>
    <h3>How it works</h3><p>${inside}</p>
    <div class="part-check"><h3>What to check</h3><p>${check}</p></div>
    <h3>Manufacturer sources</h3>
    <div class="equipment-links">${sources.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><bdi dir="ltr" data-no-i18n>${name}</bdi> ↗</a>`).join('')}</div>
    <div class="part-actions"><a href="#parts">All components</a><a href="./learn.html#${lessons[key]}">See it in the lesson →</a></div>
  </article>`;
}
document.querySelector('.component-layout').innerHTML=`<nav aria-label="All components">
  ${groups.map(([title,keys])=>`<section><h2>${title}</h2>${keys.map(key=>`<a href="#part-${key}">${label(key)}</a>`).join('')}</section>`).join('')}
  </nav><div class="part-list">${groups.flatMap(([,keys])=>keys.map(entry)).join('')}</div>`;
