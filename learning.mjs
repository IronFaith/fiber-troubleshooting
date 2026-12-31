import {mountSiteCounter} from './site-counter.mjs?v=7';
import {mountAcademy} from './academy.mjs?v=2026123001';
import {mountEquipment,photoGroup} from './equipment.mjs?v=2026123001';
import {vflPen} from './test-tool-visuals.mjs?v=20261101';
import {polarityLesson,mountPolarityLesson} from './polarity-lesson.mjs?v=20261101';
import { cassetteFront, loopIllustration, mmcHead, patchRouteIllustration, mmcPatchingIllustration } from './loop-visuals.mjs?v=2026110103';
import { rackIllustration } from './rack-visuals.mjs?v=2026110103';
import { mountCommunicationRoute } from './communication-route.mjs?v=2026110103';
import { mountCourse, learningEntry, quickGuide } from './course.mjs?v=2026123001';
import { mountReference, linkLessonTerms } from './reference.mjs?v=2026123001';
import { opticIllustration } from './patching-visuals.mjs?v=20261101';
import { mountPatchPractice } from './patch-practice.mjs?v=2026123001';
import { mountFanoutReplacement } from './fanout-replacement.mjs?v=2026110107';
import { mountLightJourney } from './loop-lesson.mjs?v=2026110103';
import { lightFlow, lightSource } from './light-visuals.mjs?v=1';
import {connectedCaseLesson,mountConnectedCase} from './connected-case.mjs?v=2026110103';
import {readingLesson,loopReasoningLesson,faultReasoningLesson,vflReasoningLesson,perspectiveLesson,lldpLesson,mountLldpLesson,patchTicketLesson,mountReasoningLessons} from './reasoning-lessons.mjs?v=2026110103';

function el(tag, className = '', text = '') {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text) item.textContent = text;
  return item;
}
function link(text, href, className = '') {
  const item = el('a', className, text); item.href = href; return item;
}

const menu = el('nav', 'learn-nav');
menu.setAttribute('aria-label', 'Learning resources');
const menuButton = el('button', 'learn-toggle', 'Menu');
menuButton.type = 'button';
menuButton.setAttribute('aria-expanded', 'false');
menuButton.setAttribute('aria-controls', 'learn-links');
menuButton.setAttribute('aria-label', 'Menu');
const menuPanel = el('div', 'learn-menu');
menuPanel.id = 'learn-links'; menuPanel.hidden = true;
menuPanel.append(el('p', '', 'Learning resources'));
const courseLink = link('Learn · Fiber Optics Fundamentals', './learn.html');
const contentsLink = link('Table of contents', './learn.html#contents');
const simulationsLink = link('Simulations · hands-on practice', './simulations.html');
const quizLink = link('Exams', './quiz.html');
if (document.querySelector('#quiz')) quizLink.setAttribute('aria-current', 'page');
menuPanel.append(courseLink, contentsLink, simulationsLink, quizLink, link('My progress', './quiz.html#progress'), link('Troubleshoot', './index.html', 'menu-return'));
menu.append(menuButton, menuPanel);
document.querySelector('header').append(menu);
const entry = document.querySelector('.academy-start');
if(entry) {
  document.querySelector('.academy-model').insertAdjacentHTML('beforeend',quickGuide());
  const refreshEntry = () => {
    let storage;
    try { storage = window.localStorage; } catch { /* Reading works without storage. */ }
    const item = learningEntry(storage);
    entry.href = item.href;
    entry.querySelector('span').textContent = item.action;
    entry.title = item.title;
  };
  refreshEntry();
  window.addEventListener('pageshow',refreshEntry);
  window.addEventListener('storage',event=>{if(event.key==='fiber-learn-chapter-v1') refreshEntry();});
}
function closeMenu(restoreFocus = false) {
  menuPanel.hidden = true; menuButton.setAttribute('aria-expanded', 'false');
  if (restoreFocus) menuButton.focus();
}
mountReference(menuPanel, closeMenu, menuButton);
menuButton.addEventListener('click', () => {
  menuPanel.hidden = !menuPanel.hidden;
  menuButton.setAttribute('aria-expanded', String(!menuPanel.hidden));
});
menuPanel.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('click', event => { if (!menu.contains(event.target)) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menuPanel.hidden) { event.preventDefault(); closeMenu(true); }
});

const lesson = document.querySelector('#lesson');

function renderLesson(lesson,markupOnly=false) {
  lesson.innerHTML = `
    <div class="chapter-heading"><p class="chapter-count">Chapter 1</p><button type="button" class="lesson-motion"></button></div>
    <p class="lesson-intro">Follow the light from the optic, through the fiber, to the test.</p>
    <nav class="lesson-jumps" aria-label="In this chapter">
      <a href="#optics">Light sources</a><a href="#path">Fiber path</a><a href="#trace-loops">Device communication</a><a href="#loopbacks">Loopbacks</a><a href="#readings">Reading limits</a><a href="#compare-loops">Compare tests</a><a href="#polarity-checks">Polarity</a><a href="#cleaning">Faults</a><a href="#vfl">VFL tracing</a>
    </nav>
    <section id="optics" class="lesson-section" aria-labelledby="light-title">
      <h3 id="light-title">Two light sources, different jobs</h3>
      <div class="light-comparison">
        <div class="light-example ir-example"><h4>Optic · infrared</h4><div id="ir-picture"></div><p>Converts device data into light. <b>TX sends. RX receives.</b></p><span class="light-key ir-key">Invisible to your eyes · blue is illustrative</span></div>
        <div class="light-example red-example"><h4>VFL · visible red</h4><div id="red-picture"></div><p>A separate tool sends red light into <b>isolated fiber</b> to trace it.</p><span class="light-key red-key">Visible red · does not carry network data</span></div>
      </div>
      <p class="picture-note">The glow marks the source; arrows show where its light goes. Blue/teal represents invisible IR. Red represents VFL light. Fiber does not normally glow along its jacket.</p>
    </section>
    <section id="path" class="lesson-section" aria-labelledby="path-title">
      <h3 id="path-title">The fiber carries the light</h3>
      <p class="section-intro">In this fictional layout: LC legs join an MMC head at the passive.</p>
      <div id="path-picture"></div>
      <p><a href="./patching.html#rack-path">See this fiber path inside a rack →</a></p>
      <p class="lesson-takeaway">A passive routes light; it does not make it. Follow the mapped port, strand and TX → RX pairing.</p>
    </section>
    <section id="trace-loops" class="lesson-section" aria-labelledby="trace-loops-title">
      <h3 id="trace-loops-title">How two devices communicate through fiber</h3>
      <p class="section-intro">Device A’s data → optic → fiber and CAS connections → optic → Device B.</p>
      <div id="light-journey"></div>
      <p class="picture-note">This is a simplified overview. <a href="./devices.html#ends">Follow the full route through rack, distribution and room-passage passives →</a></p>
    </section>
    <section id="loopbacks" class="lesson-section" aria-labelledby="loop-title">
      <h3 id="loop-title">Why loop the light back?</h3>
      <p class="section-intro">When a link fails, either optic or the fiber between them could be involved. A loop gives the local optic a return path so you can test a smaller part of the connection.</p>
      <div class="reason-example"><h4>Same optic sends and receives</h4>
        <p>Normally, local TX sends toward remote RX. For this test, a loop joins the outgoing path to the return path: local TX → loop → local RX. The remote optic is outside this test.</p>
        <p>The loop does not create light or repair the link. It returns the tested optic’s own light. Its location decides which fiber and connections the test includes.</p>
      </div>
      <h4>Choose the location to answer your question</h4>
      <div id="loop-picture"></div>
      <div class="reason-two-up">
        <div class="reason-example"><h4>LC at the optic · can it send and receive?</h4><p>A direct LC loop leaves the installed fiber route out. A pass supports the local TX and RX under this test. If it fails, check the approved setup and loop lead, inspect and clean as needed, then use a compatible known-good comparison. It does not blame the remote end.</p></div>
        <div class="reason-example"><h4>MMC at a passive · does the added path work?</h4><p>After a direct pass, a mapped MMC loop at an accessible CAS adds the outgoing and return fibers and their connections up to that point. A pass supports that tested pair; the onward route and remote optic remain untested.</p></div>
      </div>
      <p class="lesson-takeaway">Ask: why this test, where does the light turn back, what is included, and what remains untested?</p>
      <p class="picture-note">Use the site-approved loop mapping, compatible lead and any required attenuation. Judge a pass by the required readings and test criteria for the installed optic, not just the presence of light. Never look into a fiber end.</p>
      <p class="picture-note">After testing, remove the loop, Normalize the mapped connection, and verify the required readings, endpoint identity and live link.</p>
      <p class="lesson-sources"><a href="https://www.juniper.net/documentation/us/en/software/junos/interfaces-ethernet/topics/topic-map/ethernet-fast-and-gigabit-loopback-testing.html" target="_blank" rel="noopener noreferrer">Juniper · physical loopback testing ↗</a></p>
    </section>
    ${readingLesson()}${loopReasoningLesson()}${polarityLesson()}
    <section id="cleaning" class="lesson-section" aria-labelledby="fault-title">
      <h3 id="fault-title">What can interrupt the light?</h3>
      <p class="section-intro">Change the connection to see a possible effect.</p>
      <div id="fault-picture"></div>
      <p class="lesson-takeaway">Isolate → inspect → clean if needed → inspect again → seat fully. Keep bends within the cable’s allowed radius.</p>
    </section>
    ${faultReasoningLesson()}
    <section id="vfl" class="lesson-section" aria-labelledby="vfl-title">
      <h3 id="vfl-title">Follow red light to the next passive</h3>
      <p class="section-intro">Isolate both ends of the accessible section from active equipment. Connect the VFL with the correct adapter.</p>
      <div id="vfl-picture"></div>
      <p class="lesson-takeaway">VFL helps trace continuity and mapping. Measure optical loss separately with a source and power meter or loss test set.</p>
    </section>
    ${vflReasoningLesson()}${connectedCaseLesson()}
    <p class="lesson-sources">References: <a href="https://www.flukenetworks.com/edocs/white-paper-troubleshooting-fiber" target="_blank" rel="noopener noreferrer">Fluke: light sources & tracing</a> · <a href="https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html" target="_blank" rel="noopener noreferrer">Cisco: inspection & cleaning</a> · <a href="https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9200-switch-stack/222738-troubleshoot-fiber-links-on-catalyst-900.html" target="_blank" rel="noopener noreferrer">Cisco: optic health</a> · <a href="https://www.usconec.com/featured-products/mmc-connector-solutions/speed-of-deployment" target="_blank" rel="noopener noreferrer">US Conec: MMC mapping</a></p>`;
  if(markupOnly)return;
  setupLesson(lesson);mountOptics(lesson);
}
function mountOptics(lesson) {
  example('ir-picture', 'Optic infrared light', [], opticPicture,lesson);
  example('red-picture', 'Visible red VFL light', [], redPicture,lesson);
  example('path-picture', 'Fiber route', [], pathPicture,lesson);
  example('loop-picture', 'Loop location', ['LC at optic', 'MMC at passive'], loopPicture,lesson);
  if(lesson.querySelector('#light-journey'))mountLightJourney(lesson.querySelector('#light-journey'));
  example('fault-picture', 'Connection condition', ['Clean', 'Dirty', 'Unseated', 'Tight bend'], faultPicture,lesson);
  example('vfl-picture', 'VFL observation', ['Light seen', 'No light', 'Wrong port'], vflPicture,lesson);
  mountReasoningLessons(lesson);
  mountConnectedCase(lesson);
  mountPolarityLesson(lesson);
}

function setupLesson(lesson) {
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let active = true;
  const motion = lesson.querySelector('.lesson-motion');
  function updateMotion(event) {
    if(event?.detail?.topic)active=Boolean(lesson.querySelector(`#${event.detail.topic}`));
    lesson.classList.toggle('light-paused', paused || lesson.hidden || !active);
    const patching = ['patching', 'simulations'].includes(lesson.dataset.chapter);
    motion.textContent = paused ? (patching ? 'Play animation' : 'Play light') : (patching ? 'Pause animation' : 'Pause light');
    motion.setAttribute('aria-label', paused ? 'Play all animations' : 'Pause all animations');
  }
  motion.addEventListener('click', () => { paused = !paused; updateMotion(); });
  updateMotion();
  lesson.addEventListener('coursevisibility', updateMotion);
  if (lesson.classList.contains('course-chapter-body')) return;
  // Standalone simulations retain their section links.
  function scrollToSection() {
    const target = document.getElementById(location.hash.slice(1));
    if (target && lesson.contains(target)) target.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange', scrollToSection);
  requestAnimationFrame(scrollToSection);
}

function example(id, label, choices, draw,root=document) {
  const host = root.querySelector(`#${id}`);
  if(!host)return;
  const controls = el('div', 'lesson-options');
  controls.setAttribute('role', 'group'); controls.setAttribute('aria-label', label);
  const figure = el('figure', 'lesson-figure');
  const caption = el('figcaption'); caption.setAttribute('aria-live', 'polite');
  function show(selected) {
    const art = draw(selected);
    figure.innerHTML = `<svg class="${art.hardware ? 'hardware-diagram' : ''}" viewBox="0 0 360 ${art.height || 210}" role="img" aria-label="${art.caption}">${art.drawing}</svg>`;
    caption.textContent = art.caption; figure.append(caption);
    [...controls.children].forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
  }
  choices.forEach((choice, index) => {
    const button = el('button', '', choice); button.type = 'button';
    button.addEventListener('click', () => show(index)); controls.append(button);
  });
  if (choices.length) host.append(controls);
  host.append(figure); show(0);
  return show;
}

const text = (x,y,value,extra='') => `<text x="${x}" y="${y}" ${extra}>${value}</text>`;
const box = (x,y,w,h,label,extra='') => `<rect class="learn-device ${extra}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>${text(x+w/2,y+h/2+5,label,'text-anchor="middle"')}`;
function light(path, color='ir', strength='') {
  return `<path class="learn-cable" d="${path}"/>${lightFlow(path,color,strength)}`;
}
function optic(x,y) {
  return `<g transform="translate(${x} ${y})"><rect class="optic-metal" x="0" y="0" width="105" height="70" rx="5"/><path class="optic-detail" d="M10 8 H72 M10 16 H72 M10 54 H72 M10 62 H72"/><rect class="optic-port" x="84" y="8" width="29" height="20" rx="2"/><rect class="optic-port" x="84" y="42" width="29" height="20" rx="2"/>${text(12,40,'Optic')}${text(88,23,'TX','class="small"')}${text(88,57,'RX','class="small"')}</g>`;
}
function vfl(x,y) {return vflPen(x+117,y+21,{scale:1.1,on:true});}
function opticPicture() {
  return {height:200, caption:'IR carries data. The receiver turns arriving light back into electrical data.', drawing:
    text(16,27,'Electrical data → light')+optic(12,52)+box(277,52,73,70,'Optic')+
    light('M125 70 H277')+light('M277 104 H125','return-ir')+lightSource(125,70)+lightSource(277,104,'return-ir')+
    text(190,57,'TX → RX','class="small" text-anchor="middle"')+text(190,129,'RX ← TX','class="small" text-anchor="middle"')+
    '<path class="ir-arrow" d="M210 65 l8 5 -8 5"/><path class="return-ir-arrow" d="M186 99 l-8 5 8 5"/>'+text(180,157,'Each optic’s TX starts its own light.','class="small" text-anchor="middle"')+text(180,180,'The other optic’s RX receives it.','class="small" text-anchor="middle"')};
}
function redPicture() {
  return {height:200, caption:'Red light can be detected at the test end using the site’s safe viewing method.', drawing:
    text(16,27,'VFL light starts here')+vfl(12,69)+light('M129 90 H318','red')+
    '<rect class="lc-plug" x="268" y="75" width="43" height="30" rx="3"/><circle class="red-halo" cx="318" cy="90" r="19"/><circle class="red-dot" cx="318" cy="90" r="8"/>'+
    lightSource(129,90,'red')+'<path class="red-arrow" d="M210 85 l8 5 -8 5"/>'+text(207,57,'Isolated fiber','class="small" text-anchor="middle"')+text(180,145,'Active equipment disconnected','class="small" text-anchor="middle"')};
}
function pathPicture() {
  return {...patchRouteIllustration(), caption:'TX starts at the optic → LC leg → MMC head → CAS → onward fiber. The separate RX path carries light from the remote optic. One pair shown; follow the full lane map in the connection record.'};
}
function loopPicture(selected) {
  const art = loopIllustration(selected ? 'passive' : 'direct');
  return {...art, hardware:true, drawing:art.drawing + lightFlow(art.lightPath),
    caption:selected ? 'MMC at CAS 1 / 12: local TX → outgoing fiber → loop → return fiber → local RX. The optic, this pair and its connections are included; beyond CAS 1 is not.' : 'LC at the optic: local TX → short loop lead → local RX. This checks the local optic without the installed fiber route or remote optic.'};
}
function faultPicture(selected) {
  const captions = [
    'Clean and seated: light can couple across the connection.',
    'Dirt at the core can block or scatter light. Clean, then inspect again.',
    'A connector that is not fully seated can cause loss or no light. Check the latch.',
    'An overly tight bend can let light escape from the core, reducing received power.'
  ];
  let drawing = text(12,24,selected === 3 ? 'Fiber side view · exaggerated' : 'Connection close-up · enlarged','class="small"')+text(12,48,'TX light arrives from the optic →','class="small"');
  if (selected === 3) {
    drawing += light('M15 100 H150 Q195 100 195 130 Q195 155 177 155 Q160 155 160 135 V70 Q160 45 197 45 H345','ir','dim-light');
    drawing += light('M15 100 H149 Q174 100 188 115')+'<path class="escape-rays" d="M194 132 l33 12 M191 147 l23 25 M173 156 l3 27"/>'+text(237,102,'Light lost','class="small"')+text(237,125,'at the bend','class="small"');
  } else {
    const gap = selected === 2 ? 34 : 6;
    drawing += '<rect class="connector-cutaway" x="16" y="64" width="148" height="65" rx="5"/>'+`<rect class="connector-cutaway" x="${164+gap}" y="64" width="${180-gap}" height="65" rx="5"/>`;
    drawing += light('M16 96 H164')+light(`M${164+gap} 96 H344`,'ir',selected ? 'dim-light' : '');
    drawing += `<path class="mating-face" d="M164 61 V133 M${164+gap} 61 V133"/>`;
    if (selected === 1) drawing += '<g class="dirt"><circle cx="167" cy="94" r="7"/><circle cx="163" cy="74" r="4"/><circle cx="168" cy="117" r="4"/></g><path class="escape-rays" d="M168 92 l20 -27 M168 97 l22 24"/>';
    if (selected === 2) drawing += text(181,154,'Gap','class="small" text-anchor="middle"');
    if (selected === 0 || selected === 1) drawing += '<circle class="scope-face" cx="66" cy="177" r="27"/><circle class="scope-core" cx="66" cy="177" r="6"/>'+(selected ? '<circle class="dirt" cx="68" cy="175" r="6"/><circle class="dirt" cx="53" cy="165" r="3"/>' : '')+text(108,174,'End face under a scope','class="small"')+text(108,193,selected ? 'Debris covers the core' : 'Core is clear','class="small"');
  }
  return {height:220, caption:captions[selected], drawing};
}
function vflPicture(selected) {
  const seen = selected === 0, wrong = selected === 2;
  const captions = ['Red at the expected port: this section has continuity. Continue to the next accessible section.', 'Expected port is dark: check the VFL setup, both connections and this span. The fault location is not yet known.', 'Red at another port: check the mapped route, strand and polarity before continuing.'];
  const expected = 'M127 279 H199 Q249 279 249 230 V72';
  const other = 'M127 279 H219 Q269 279 269 230 V72';
  return {height:354, hardware:true, caption:captions[selected], drawing:
    cassetteFront({port:12})+
    text(12,198,'Example: expected 12 · other 13','class="small"')+
    text(12,222,'Optic disconnected','class="small"')+text(12,242,'Isolated section','class="small"')+
    vfl(10,258)+
    (seen ? light(expected,'red') : `<path class="untraced-fiber" d="${expected}"/>`)+
    (wrong ? light(other,'red') : '')+
    lightSource(127,279,'red')+
    (seen || wrong ? '<path class="red-arrow" d="M174 274 l7 5 -7 5"/>' : '')+
    (seen || wrong ? `<circle class="red-halo" cx="${seen ? 249 : 269}" cy="72" r="13"/><circle class="red-dot" cx="${seen ? 249 : 269}" cy="72" r="5"/>` : '')+
    (!seen ? '<path class="quiz-gap" d="M245 68 l8 8 m0 -8 -8 8"/>' : '')+
    text(12,325,'VFL starts here','class="small"')+
    text(180,347,seen ? 'Light reaches port 12 ✓' : wrong ? 'Light reaches port 13 · check mapping' : 'Port 12 dark · location unknown','class="small" text-anchor="middle"')};
}

function renderDevicesLesson(lesson,markupOnly=false) {
  lesson.innerHTML = `
    <div class="chapter-heading"><p class="chapter-count">Chapter 2</p><button type="button" class="lesson-motion"></button></div>
    <p class="lesson-intro">Find the device. Confirm the port. Follow its connection.</p>
    <nav class="lesson-jumps" aria-label="In this chapter"><a href="#position">Read the position</a><a href="#ends">Local & remote</a><a href="#ports">Confirm the ports</a><a href="#lldp-neighbors">LLDP neighbors</a></nav>
    <section id="position" class="lesson-section" aria-labelledby="position-title">
      <h3 id="position-title">Every part narrows the location</h3>
      <p class="position-code">DEMO / ROOM-A / ROW-02 / RACK-17 / U30</p>
      <p class="section-intro">Tap a part to see where it takes you.</p>
      <div class="position-parts" role="group" aria-label="Parts of the rack position">
        <button type="button" data-position="0"><strong>DEMO</strong><span>Building</span></button>
        <button type="button" data-position="1"><strong>ROOM-A</strong><span>Room</span></button>
        <button type="button" data-position="2"><strong>ROW-02</strong><span>Row</span></button>
        <button type="button" data-position="3"><strong>RACK-17</strong><span>Rack</span></button>
        <button type="button" data-position="4"><strong>U30</strong><span>Elevation</span></button>
      </div>
      <figure id="position-picture" class="lesson-figure"></figure>
      <p class="picture-note">Fictional naming format. Use the installed labels and actual layout to locate real equipment.</p>
    </section>
    <section id="ends" class="lesson-section" aria-labelledby="ends-title">
      <h3 id="ends-title">From your rack to the other room</h3>
      <p class="section-intro">The devices exchange data through a chain of fiber connections. Follow the optic’s light through three passives on each side of this example. Local is where you are checking; remote is the other device.</p>
      <div id="ends-picture"></div>
      <div class="endpoint-locations"><p><strong>Device A · fictional example</strong><span>DEMO / ROOM-A / ROW-02 / RACK-17 / U30</span></p><p><strong>Device B · the other end</strong><span>Find its own position in the connection record.</span></p></div>
      <p class="picture-note">All locations and assignments shown are fictional. Connector gender and lane mapping depend on the assembly; confirm the actual labels, specifications and connection record.</p>
    </section>
    ${perspectiveLesson()}
    <section id="ports" class="lesson-section" aria-labelledby="ports-title">
      <h3 id="ports-title">Match the device and its port</h3>
      <div class="port-route" aria-label="Connection checks"><span>Rack position</span><b aria-hidden="true">↓</b><span>Device + exact port</span><b aria-hidden="true">↓</b><span>Optic + mapped passive ports</span><b aria-hidden="true">↓</b><span>Remote device + exact port</span></div>
      <p class="lesson-takeaway">The position tells you where to go. The connection record tells you which ports and passives join the two devices.</p>
      <p class="lesson-takeaway">Check what you can reach: loop the local optic, then extend through accessible passives. A passing local loop leaves the path beyond it unverified.</p>
    </section>
    ${lldpLesson()}
    <p class="lesson-sources">Fictional location format and rack example. References: <a href="https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9200-switch-stack/222738-troubleshoot-fiber-links-on-catalyst-900.html" target="_blank" rel="noopener noreferrer">Cisco: TX/RX pairing</a> · <a href="https://www.usconec.com/featured-products/mmc-connector-solutions/speed-of-deployment" target="_blank" rel="noopener noreferrer">US Conec: MMC gender and polarity</a>.</p>
`;
  if(markupOnly)return;
  setupLesson(lesson);mountDevices(lesson);
}
function mountDevices(lesson) {
  const positionFigure = lesson.querySelector('#position-picture');
  if(positionFigure) {
  const positionCaption = el('figcaption'); positionCaption.setAttribute('aria-live', 'polite');
  const parts = [...lesson.querySelectorAll('[data-position]')];
  function selectPosition(selected) {
    const art = positionPicture(selected);
    positionFigure.innerHTML = `<svg viewBox="0 0 360 260" role="img" aria-label="${art.caption}">${art.drawing}</svg>`;
    positionCaption.textContent = art.caption; positionFigure.append(positionCaption);
    parts.forEach((button, index) => button.setAttribute('aria-pressed', String(index === selected)));
  }
  parts.forEach((button, index) => button.addEventListener('click', () => selectPosition(index)));
  selectPosition(0);
  }
  if(lesson.querySelector('#ends-picture'))mountCommunicationRoute(lesson.querySelector('#ends-picture'));
  mountLldpLesson(lesson);
}

function positionPicture(selected) {
  const captions = [
    'DEMO = building. Start at this building.',
    'ROOM-A = data hall / room. Find room ROOM-A inside DEMO.',
    'ROW-02 identifies row 2 in this fictional location.',
    'RACK-17 identifies rack 17 in row 2.',
    'U30 identifies rack unit 30 in rack 17.'
  ];
  let drawing;
  if (selected === 0) {
    drawing = '<path class="site-building" d="M28 224 V64 L180 27 L332 64 V224 Z"/>'+text(180,87,'DEMO','class="position-large" text-anchor="middle"');
    for (let row=0; row<2; row++) for(let column=0; column<5; column++) drawing += `<rect class="site-window" x="${55+column*53}" y="${108+row*38}" width="35" height="22" rx="2"/>`;
    drawing += '<rect class="site-door" x="155" y="183" width="50" height="41" rx="2"/>'+text(180,250,'Building','text-anchor="middle"');
  } else if (selected === 1) {
    drawing = text(15,25,'Inside building DEMO')+'<rect class="site-building" x="15" y="42" width="330" height="194" rx="6"/>';
    drawing += '<rect class="site-room" x="30" y="60" width="133" height="72" rx="4"/><rect class="site-room" x="30" y="149" width="133" height="68" rx="4"/><rect class="position-active" x="182" y="60" width="145" height="157" rx="4"/>'+text(254,134,'ROOM-A','class="position-large" text-anchor="middle"')+text(254,160,'Data hall / room','class="small" text-anchor="middle"');
  } else if (selected === 2) {
    drawing = text(15,26,'Inside room ROOM-A');
    for (let row=0; row<3; row++) {
      const y=48+row*66;
      drawing += `<rect class="${row===1 ? 'position-active' : 'site-room'}" x="77" y="${y}" width="266" height="44" rx="4"/>`;
      for (let rack=0; rack<7; rack++) drawing += `<path class="site-divider" d="M${86+rack*37} ${y+5} V${y+39}"/>`;
      if (row===1) drawing += text(12,y+27,'Row 2','class="small"')+`<path class="front-edge" d="M82 ${y+44} H338"/>`+text(210,y+60,'Front view','class="small" text-anchor="middle"');
    }
  } else if (selected === 3) {
    drawing = text(15,26,'Room ROOM-A · row 2');
    for (let rack=0; rack<5; rack++) {
      const x=11+rack*69;
      drawing += `<rect class="${rack===2 ? 'position-active' : 'site-room'}" x="${x}" y="51" width="61" height="155" rx="5"/>`;
      for(let shelf=0; shelf<8; shelf++) drawing += `<path class="site-divider" d="M${x+7} ${68+shelf*16} H${x+54}"/>`;
      drawing += text(x+30,230,rack===2?'Rack 17':'…','text-anchor="middle"');
    }
  } else {
    drawing = text(15,24,'Rack 17 · front view')+'<rect class="rack-frame" x="59" y="39" width="150" height="202" rx="5"/>';
    for(let elevation=34; elevation>=25; elevation--) {
      const y=49+(34-elevation)*18;
      drawing += `<rect class="${elevation===30 ? 'elevation-active' : 'rack-slot'}" x="72" y="${y}" width="122" height="15" rx="2"/>`+text(47,y+12,String(elevation),'class="small" text-anchor="end"');
      if(elevation===30) {
        for(let port=0; port<6; port++) drawing += `<rect class="rack-port" x="${82+port*17}" y="${y+4}" width="10" height="6" rx="1"/>`;
        drawing += `<path class="elevation-callout" d="M197 ${y+7} H229"/>`+text(235,y+2,'Elevation 30','class="small"')+text(235,y+22,'Device here','class="small"');
      }
    }
    drawing += text(250,222,'Rack excerpt','class="small"');
  }
  return {caption:captions[selected],drawing};
}

function renderPatchingLesson(lesson,markupOnly=false) {
  lesson.innerHTML = `
    <div class="chapter-heading"><p class="chapter-count">Chapter 3</p><button type="button" class="lesson-motion"></button></div>
    <p class="lesson-intro">Match the optic position, the leg and its MMC head.</p>
    <nav class="lesson-jumps" aria-label="In this chapter"><a href="#lc-position">LC position</a><a href="#rack-path">Rack view</a><a href="#fim-path">Connection record path</a><a href="#mmc-fanout">MMC head & legs</a><a href="./simulations.html">Try the simulation →</a></nav>
    <section id="lc-position" class="lesson-section" aria-labelledby="lc-position-title">
      <h3 id="lc-position-title">Same optic. Two LC positions.</h3>
      <p class="section-intro">Choose the Ethernet port shown in the connection record.</p>
      <p>Fictional upright map: 5/1 → position 1; 5/2 → position 2. Use the installed equipment map for real work.</p>
      <div id="patch-picture"></div>
      <div id="patch-mapping" class="patch-mapping"></div>
      <p class="lesson-takeaway">Tab above = upright. Flip the optic and the ports swap sides; their Ethernet numbers stay with them.</p>
      <p class="picture-note">Fictional optic example. Check the installed orientation and labels; other hardware may use a different mapping.</p>
    </section>
    <section id="rack-path" class="lesson-section" aria-labelledby="rack-path-title">
      <h3 id="rack-path-title">Find the device. Follow its fiber.</h3>
      <p class="section-intro">From the optic, up the side manager, to the green CAS.</p>
      <div id="rack-picture"></div>
      <p class="picture-note">Example rack layout. Elevations, CAS 1 / 12 and front/rear routes are teaching examples; confirm the installed path in the connection record.</p>
    </section>
    <section id="fim-path" class="lesson-section" aria-labelledby="fim-path-title">
      <h3 id="fim-path-title">Follow the LC leg to its passive</h3>
      <p class="section-intro">Use the connection record to match the device, Ethernet port, leg ID and passive port.</p>
      <div id="patch-route-picture"></div>
      <p class="lesson-takeaway">Use the supplied map to identify the physical position. A port name alone does not define it. Match the assigned LC leg and passive port in the connection record.</p>
      <ol class="patch-steps">
        <li><b>Match.</b> Confirm the device, port and fiber labels against the connection record.</li>
        <li><b>Inspect.</b> Isolate as required, inspect, clean if needed, then inspect again.</li>
        <li><b>Seat & check.</b> Seat the mapped connectors fully. Check optic health in device diagnostics.</li>
      </ol>
      <p class="picture-note">Moving blue lines illustrate the intended IR path, not a measured result. Use the health check if light is missing.</p>
    </section>
    <section id="mmc-fanout" class="lesson-section" aria-labelledby="mmc-fanout-title">
      <h3 id="mmc-fanout-title">Match the MMC head &amp; legs</h3>
      <h4>Practice example · 12 legs</h4>
      <p class="section-intro">The head identifies this fanout. Its 12 legs belong to the same assembly.</p>
      <p class="fanout-serial"><span>Example head serial</span><strong>SN.4827.0619</strong></p>
      <p class="section-intro">Choose a leg to trace it back to the head.</p>
      <div id="fanout-picture"></div>
      <p class="picture-note">One line per leg; individual strands are not shown. Leg numbers are illustration labels—use the actual labels and mapping in the connection record.</p>
      <p class="lesson-takeaway">A fanout groups separate fiber paths. It does not split one optic’s light among all 12 legs.</p>
      <h4 class="mmc-patch-title">Patch the head into the passive</h4>
      <div id="mmc-patch-picture"></div>
      <p class="lesson-takeaway">The serial identifies the fanout. The connection record identifies its destination passive and port. Then match each leg to its assigned optic port.</p>
    </section>
    ${patchTicketLesson()}
    <a class="next-chapter" href="./simulations.html">Practice LC & MMC patching in Simulations →</a>
    <p class="lesson-sources">Port mapping and fanout assignments are fictional teaching examples. <a href="https://www.thefoa.org/tech/ref/OSP/design.html" target="_blank" rel="noopener noreferrer">FOA: connection documentation</a> · <a href="https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html" target="_blank" rel="noopener noreferrer">Cisco: inspection & cleaning</a> · <a href="https://www.usconec.com/featured-products/mmc-connector-solutions/speed-of-deployment" target="_blank" rel="noopener noreferrer">US Conec: MMC alignment & polarity</a>.</p>
    <a class="next-chapter" href="./quiz.html">Open Exams →</a>
    <a class="lesson-return" href="./index.html">Check optic / fiber health →</a>`;
  if(markupOnly)return;
  setupLesson(lesson);mountPatching(lesson);
}
function mountPatching(lesson) {
  if(lesson.querySelector('#patch-picture'))setupPatchExample();
  if(lesson.querySelector('#rack-picture'))setupRackExample();
  example('patch-route-picture', 'Selected LC path to the passive', [], patchRoutePicture,lesson);
  example('fanout-picture', 'Choose a fanout leg', Array.from({length:12}, (_, index) => `Leg ${index+1}`), fanoutPicture,lesson);
  example('mmc-patch-picture', 'MMC patching steps', ['1 · Match', '2 · Prepare', '3 · Seat'], mmcPatchPicture,lesson);
}

function renderSimulations() {
  simulationsLink.setAttribute('aria-current', 'page');
  lesson.innerHTML = `
    <div class="chapter-heading"><p class="chapter-count">Hands-on practice</p><button type="button" class="lesson-motion"></button></div>
    <h2 id="lesson-title">Simulations</h2>
    <p class="lesson-intro">Move the cable. Match the port. Build confidence on mock hardware.</p>
    <nav class="lesson-jumps" aria-label="Simulation activities"><a href="#patch-practice" aria-current="page">LC & MMC patching</a><a href="./fanout-replacement.html">Fanout replacement</a></nav>
    <section id="patch-practice" class="lesson-section" aria-labelledby="practice-title">
      <h3 id="practice-title">LC & MMC patching</h3>
      <p class="section-intro">Read a mock connection record ticket, choose a connector, then drag it to the port—or tap the connector and port. Practice any ticket or take the 5-question exam.</p>
      <details class="equipment-compare"><summary>Compare LC and MMC</summary>${photoGroup(['lc','mmc'])}</details>
      <div id="patch-lab" class="patch-lab"></div>
      <p class="picture-note">Each ticket provides a fictional position map. Matching a port does not prove light or link health. Follow the approved procedure and verify the actual connection.</p>
    </section>
    <a class="next-chapter" href="./patching.html">Review connection record, LC & MMC patching →</a>
    <a class="next-chapter" href="./quiz.html">Exams →</a>`;
  setupLesson(lesson);
  mountPatchPractice(document.getElementById('patch-lab'));
}

function renderFanoutSimulation() {
  simulationsLink.setAttribute('aria-current', 'page');
  lesson.innerHTML = `
    <nav class="lesson-jumps" aria-label="Simulation activities"><a href="./simulations.html#patch-practice">LC & MMC patching</a><a href="./fanout-replacement.html" aria-current="page">Fanout replacement</a></nav>
    <div id="fanout-simulation"></div>`;
  mountFanoutReplacement(document.getElementById('fanout-simulation'));
}

function setupRackExample() {
  let elevation = 30;
  let side = 0;
  const show = example('rack-picture', 'MMC connection at the CAS', ['CAS front', 'Behind CAS'], selected => {
    side = selected;
    return rackIllustration(side,elevation);
  });
  const host = document.getElementById('rack-picture');
  const controls = el('div', 'rack-elevation-controls');
  const label = el('label', '', 'Device elevation');
  label.htmlFor = 'rack-elevation';
  const select = el('select'); select.id = 'rack-elevation';
  for(const level of [30,18]) {
    const option = el('option', '', `${level} · example`);
    option.value = level; select.append(option);
  }
  select.addEventListener('change', () => { elevation = Number(select.value); show(side); });
  controls.append(label,select);
  host.prepend(controls);
}

function setupPatchExample() {
  let flipped = false;
  let selectedPort = 0;
  const show = example('patch-picture', 'Ethernet port in the connection record', ['Ethernet 5/1', 'Ethernet 5/2'], selected => {
    selectedPort = selected;
    return opticIllustration({selected, flipped, optic:5, id:'lesson-optic'});
  });
  const host = document.getElementById('patch-picture');
  const controls = el('div', 'patch-orientation-controls');
  const status = el('span', 'patch-orientation-status');
  const flip = el('button', '', '↻ Flip optic 180°');
  flip.type = 'button';
  flip.setAttribute('aria-controls', 'patch-picture patch-mapping');
  controls.append(status, flip);
  host.insertBefore(controls, host.querySelector('figure'));
  function updateOrientation() {
    status.textContent = flipped ? 'Upside down · tab below' : 'Upright · tab above';
    flip.setAttribute('aria-pressed', String(flipped));
    document.getElementById('patch-mapping').innerHTML = (flipped ? [1,0] : [0,1]).map((port,index) =>
      `<p><strong>5/${port ? 2 : 1}</strong><span>Position ${port+1} · ${index ? 'right' : 'left'}</span></p>`).join('');
  }
  flip.addEventListener('click', () => { flipped = !flipped; show(selectedPort); updateOrientation(); });
  updateOrientation();
}

function patchRoutePicture() {
  return patchRouteIllustration();
}

function fanoutPicture(selected) {
  let drawing = text(58,177,'Fanout head','class="small" text-anchor="middle"')+
    text(298,38,'Legs','text-anchor="middle"');
  for (let index=0; index<12; index++) {
    const endY = 62+index*29;
    const startY = 221+index*1.5;
    drawing += `<path class="fanout-branch${index===selected ? ' fanout-selected' : ''}" d="M123 ${startY} C157 ${startY} 173 ${endY} 275 ${endY}"/>`;
  }
  drawing += '<g class="hardware-art"><g transform="translate(103 253) rotate(180)">'+mmcHead(0,0,false)+'</g></g>'+text(57,233,'MMC','class="small" text-anchor="middle"');
  for (let index=0; index<12; index++) {
    const y = 62+index*29;
    drawing += `<rect class="fanout-tag${index===selected ? ' fanout-tag-selected' : ''}" x="275" y="${y-11}" width="48" height="22" rx="4"/>`+
      text(299,y+4,String(index+1),'class="small" text-anchor="middle"');
  }
  return {height:407, hardware:true, caption:`Leg ${selected+1} belongs to MMC head SN.4827.0619. Match this leg’s actual label in the connection record.`, drawing};
}

function mmcPatchPicture(selected) {
  return mmcPatchingIllustration(selected);
}

function renderStage(body,stage) {
  // Move only uninitialized markup. Interactive closures then belong to their new stage.
  const sources=[renderLesson,renderDevicesLesson,renderPatchingLesson].map(render=>{
    const source=document.createElement('div');render(source,true);return source;
  });
  body.innerHTML='<div class="chapter-heading"><p class="chapter-count"></p><button type="button" class="lesson-motion"></button></div>';
  const used=new Set();
  for(const id of stage.sections) {
    const source=sources.find(item=>item.querySelector(`#${id}`));
    used.add(source);body.append(source.querySelector(`#${id}`));
  }
  const references=document.createElement('details');references.className='course-sources';
  references.innerHTML='<summary>References</summary>';
  for(const source of used)for(const item of source.querySelectorAll(':scope > .lesson-sources'))references.append(item);
  body.append(references);
  setupLesson(body);mountOptics(body);mountDevices(body);mountPatching(body);
}

if (lesson) {
  if (lesson.dataset.chapter === 'patching' && location.hash === '#patch-practice') location.replace('./simulations.html#patch-practice');
  else if (['devices', 'patching'].includes(lesson.dataset.chapter)) {
    location.replace('./learn.html' + (location.hash || (lesson.dataset.chapter === 'devices' ? '#chapter-2' : '#chapter-3')));
  } else if (lesson.dataset.chapter === 'simulations') {
    const redirectFanoutBookmark = () => {
      if(location.hash !== '#fanout-replacement') return false;
      location.replace('./fanout-replacement.html' + location.search);
      return true;
    };
    window.addEventListener('hashchange', redirectFanoutBookmark);
    if(!redirectFanoutBookmark()) renderSimulations();
  }
  else if (lesson.dataset.chapter === 'fanout-replacement') renderFanoutSimulation();
  else {
    courseLink.setAttribute('aria-current', 'page');
    mountCourse(lesson, renderStage, linkLessonTerms);
  }
}

if (!['devices','patching'].includes(lesson?.dataset.chapter)) {
  mountAcademy();
  mountEquipment();
  mountSiteCounter();
}
