import {assessment,isOptic,pointName,fiberPointName,loopEntries,nextCheckActions,parseTraceKey,loopSource,traceFrom,traceStop,patchAt} from './troubleshoot-state.mjs?v=20261230';

function recordedTests(s,source) {
  const rows=loopEntries(s).filter(e=>(e.side==='remote'?s.count+1:0)===source)
    .sort((a,b)=>Math.abs(a.point-source)-Math.abs(b.point-source))
    .map(e=>({kind:'loop',point:e.point,result:e.result}));
  const traces=[];
  for(const [key,result] of Object.entries(s.traces)) {
    const r=parseTraceKey(key);
    if(!r||r.from!==source) continue;
    let row=traces.find(e=>e.point===r.to&&e.head===Boolean(r.head));
    if(!row) {row={kind:'vfl',point:r.to,head:Boolean(r.head),lanes:{}};traces.push(row);}
    row.lanes[r.strand]=result;
  }
  return [...rows,...traces.sort((a,b)=>Math.abs(a.point-source)-Math.abs(b.point-source)||Number(b.head)-Number(a.head))];
}

// A passing route can cross an untested point. Only show actual readings here,
// from the selected source and signal type, never inferred intermediate passes.
export function pointChecks(s,layer) {
  const vfl=layer==='vfl',source=vfl?(traceFrom(s)<=s.reach?traceFrom(s):0):loopSource(s);
  const rows=recordedTests(s,source).filter(row=>row.kind===(vfl?'vfl':'loop'));
  const points=Array.from({length:s.count+2},(_,point)=>{
    if(point>s.reach)return {state:'inaccessible'};
    if(vfl&&point===source)return {state:'source'};
    const row=rows.find(r=>r.point===point&&!r.head);
    const results=vfl?[row?.lanes.tx,row?.lanes.rx]:[row?.result];
    const pass=vfl?'seen':'pass';
    const mismatch=vfl&&row&&!isOptic(s,point)&&patchAt(s,point).port!==s.ports[point-1];
    const sameOutput=vfl&&results.includes('swapped')&&results.some(r=>r==='seen'||r==='weak');
    const conflict=mismatch||sameOutput||results.some((result,i)=>result===pass&&rows.some(r=>
      (Math.abs(r.point-source)<Math.abs(point-source)||r.point===point&&r.head)&&
      (vfl?r.lanes[i?'rx':'tx']==='dark':r.result!=='pass')));
    const state=conflict?'conflict':results.some(r=>r&&r!==pass)?'suspect':
      results.every(r=>r===pass)?'passed':results.some(Boolean)?'partial':'unknown';
    return {state,results};
  });
  return {source,points};
}

// Explain the decision at the controls, including the limits of the test.
export function testCoach(s,a,guide) {
  const stop=traceStop(s);
  const waiting=s.tool!=='link'&&!s.ready&&!stop?.blocked&&!stop?.closed;
  const next=a.check??a.suggestion;
  const tool=waiting?s.tool:next?.tool;
  const point=waiting?s.selected:next?.to??next?.point;
  const limited=s.reach<s.count+1;
  const direct=tool==='loop'&&isOptic(s,point);
  const reason=()=>{
    if(waiting) return tool==='vfl'?'Check one strand at a time. Visible light does not measure loss.':
      direct?'Loop TX back to RX without testing the installed cable.':'Compare the return with the optic’s limits before extending the test.';
    if(a.complete)return a.why;
    if(a.issue==='conflict')return a.why;
    if(a.issue==='weak')return 'Dim VFL light is a visual observation, not a loss measurement.';
    if(a.issue==='mapping'||a.issue==='polarity')return a.why;
    if(a.issue==='dark') {
      if(a.check)return a.check.to===a.observation.to?a.why:'Check the same strand closer to the source to narrow the suspect section.';
      if(a.diagnostic?.step==='source')return 'A dark reference would point to the test setup before the installed fiber.';
      if(a.needsIdentity&&a.sourceEvidence)return `Strand ${guide.strand} had light at ${fiberPointName(a.sourceEvidence.to,s)} but not at ${fiberPointName(a.observation.to,s)}. Confirm the mapping before blaming a part.`;
      if(a.needsIdentity)return 'A pass belongs to the hardware tested. Confirm it is the intended path.';
      return a.comparisonFinding??a.scope;
    }
    if(a.needsIdentity)return 'A pass belongs to the hardware tested. Confirm it is the intended path.';
    if(tool==='link'&&s.disconnected?.length)return a.why;
    if(tool==='link'&&limited)return 'Your checks stop here. Request readings and a path check beyond your access.';
    if(tool==='link')return 'Passing a test does not verify service. Reconnect and check both devices.';
    if(tool==='vfl') {
      if(a.issue==='service'||a.check?.head)return a.next;
      if(a.issue==='loop'&&a.suggestion?.tool==='vfl'&&a.check)
        return 'Check both strands at the last passing cassette. Compare them where the loop failed.';
      if(a.pair?.some(r=>!r.result))return 'One strand can pass while the other is dark. Check its partner at the same point.';
      if(a.pair)return 'Compare both strands at the next point. Visible light does not measure optical loss.';
      return 'Trace each strand separately. The failed loop alone cannot identify a strand.';
    }
    if(a.issue==='loop'&&a.tone==='suspect'&&a.from===a.to&&isOptic(s,a.from))
      return 'The installed route was bypassed. Check the loop and optic setup first.';
    if(a.issue==='loop'&&a.tone==='suspect'&&a.pair)return a.pair.every(r=>r.result==='seen')?
      'Both strands can carry visible light and still lose too much infrared power.':a.next;
    if(a.issue==='loop'&&a.tone==='suspect'&&!direct)return 'An intermediate loop separates the untested sections.';
    if(a.issue==='loop'&&a.tone==='pass'&&tool==='loop')return isOptic(s,a.lastPass)?
      'The optic returned light. The next loop adds the first cable and its connections.':
      'This pair passed up to here. Move one cassette farther to test the added span.';
    if(direct&&a.issue!=='service'&&s.tx!=='dark')return 'Loop TX back to RX without testing the installed cable.';
    return a.why;
  };
  const missing=tool==='vfl'?'Check accessible labels and bends. Request a VFL with an LC adapter; leave continuity unverified.':
    tool==='loop'?'Check the mapped ports and available readings. They cannot replace the missing loop test.':guide.unavailable;
  const source=waiting?(tool==='vfl'?traceFrom(s):loopSource(s)):a.check?.from??(next?.side==='remote'?s.count+1:next?.side==='local'?0:a.source??0);
  const request=tool==='vfl'?[`Test source: ${source===0?'Local LC legs':'Remote LC legs'}`,fiberPointName(point,s),
    ...(waiting||a.check?[`Strand ${(waiting?s.strand:a.check.strand)==='tx'?'A':'B'}`]:[])]:
    tool==='loop'?[`Test source: ${pointName(direct?point:source,s)}`,...(direct?[]:[pointName(point,s)])]:
    tool==='link'&&limited?[pointName(s.reach,s),pointName(s.count+1,s)]:
    a.observation?[`Test source: ${pointName(source,s)}`,...guide.area.split(' ↔ '),`Strand ${guide.strand}`]:[];
  const needed=tool==='vfl'?['VFL with LC adapter and access to the viewing point']:tool==='loop'?
    [direct?'Approved LC loopback and optic readings':'Approved MMC loopback, CAS access and optic readings']:guide.tools;
  return {waiting,reason:reason(),missing,needed,request};
}

// Explain the existing evidence decision without turning instructions into results.
export function caseGuidance(s,a=assessment(s)) {
  const observation=a.observation, comparison=s.comparisons?.[observation?.key]??{};
  const source=a.source??observation?.from??a.check?.from??(
    a.suggestion?.tool==='loop'&&isOptic(s,a.suggestion.point)?a.suggestion.point:a.suggestion?.side==='remote'?s.count+1:0);
  const strand=observation?.strand??a.isolation?.strand??a.check?.strand;
  const area=a.from==null||a.to==null?null:a.from===a.to?pointName(a.from,s):`${pointName(a.from,s)} ↔ ${pointName(a.to,s)}`;
  const guide={
    area:comparison.source==='fail'?'VFL and LC reference connection':area??'Not isolated yet',
    source:a.source===undefined&&!a.check&&!observation&&!['loop','vfl'].includes(a.suggestion?.tool)?null:pointName(source,s),
    strand:strand?strand==='tx'?'A':'B':null,
    evidence:recordedTests(s,source),
    heading:'Do this next',steps:[a.next],tools:[],outcomes:a.branches??[],
    unavailable:'Keep this area unverified. Copy the findings and request the listed tools or access before continuing.'
  };
  const plan=(heading,steps,tools,outcomes=guide.outcomes)=>Object.assign(guide,{heading,steps,tools,outcomes});
  if(a.complete) return {...guide,area:'Restored service verified',heading:'Finish the case',steps:[a.next]};
  if(a.needsIdentity) return plan('Confirm the path first',[
    'Match the device and optic socket to the connection record.',
    'Match the LC leg, MMC head serial, CAS ports and strand at the tested ends.',
    'Check only the identity boxes you have confirmed.'
  ],['connection record and readable hardware labels'],[
    ['Mapping matches','Continue with the next isolation check.'],
    ['Mapping differs','Correct the confirmed misport, then retest.']
  ]);
  if(a.diagnostic?.step==='source'&&comparison.source==='unavailable') return plan(
    'Get the next test arranged',[a.next],['VFL and compatible known-good LC reference'],[]);
  if(a.diagnostic?.step==='source') return plan('Check the test source',[
    'Keep the same VFL and LC attachment. Connect a compatible known-good reference lead.',
    'Use the approved light-detection method. Record whether the reference has light.'
  ],['VFL and compatible known-good LC reference'],[
    ['Reference has light','Continue with mapping and connector checks.'],
    ['Reference also dark','Check the VFL, its battery, LC attachment and reference lead first.']
  ]);
  if(a.diagnostic?.step==='inspection'||a.issue==='dark'&&a.isolation?.kind==='mmc-cas-contact') return plan('Inspect this section',[
    'Switch off the VFL and isolate the tested section from active equipment.',
    'Inspect both mating end faces in this section. Clean if needed, then inspect again; check seating and bends.',
    'After a change, start a retest on the same source, strand and route. Enter the new result.'
  ],['Compatible inspection probe and approved cleaning tools'],[
    ['Light returns','Check both strands, then verify restored optical readings and service.'],
    ['Still dark','Compare one compatible known-good cable or connection.']
  ]);
  if(a.diagnostic?.step==='substitute') return plan('Compare one component',[
    'Replace only the suspect cable or mating assembly with a compatible known-good one.',
    'Keep the source, LC attachment, strand and mapped ports unchanged. Record the comparison result.'
  ],['Compatible known-good cable or mating assembly'],[
    ['Replacement has light','The original assembly or its connection is suspect.'],
    ['Replacement also dark','Check what both tests share; the original part is not cleared.']
  ]);
  if(comparison.inspection==='damage'||comparison.substitute==='light') return plan('Repair, then prove the result',[
    'Record the damaged or substituted component and use the approved repair procedure.',
    'Start a fresh retest. Check both strands and the restored link before closing the case.'
  ],['Approved repair or compatible replacement'],[
    ['Retest passes','Normalize and verify the required readings and service.'],
    ['Retest fails','Keep isolating; the recorded change did not prove recovery.']
  ]);
  if(comparison.substitute==='unavailable'||comparison.substitute==='dark') return plan('Get the next test arranged',[
    comparison.substitute==='dark'?'Recheck the source and mapping shared by both assemblies.':'Keep the original fiber and connections suspect.',
    'Arrange optical loss testing for this section. Use a suitable OTDR if the fault location remains unknown.',
    'Copy the findings with the tested source, strand and endpoints for the person continuing the checks.'
  ],['Light source and power meter / loss-test kit; suitable OTDR if needed']);
  if(a.issue==='conflict') return plan('Recheck the conflicting result',[
    'Keep the source, pair, ports and test setup unchanged.',
    a.next,
    'Record the repeat result before replacing a part.'
  ],[a.check?'VFL and access to the recorded viewing point':'Approved loopback and optic readings']);
  if(a.issue==='polarity') return plan(a.title,[a.next],['connection record and readable hardware labels']);
  if(a.issue==='loop'&&a.tone==='suspect'&&a.from===a.to&&isOptic(s,a.from)) return plan('Check the optic test setup',[
    'Verify the loop pair, seating and required attenuation against the approved setup.',
    'Inspect, clean if needed and reinspect the connections.',
    'Repeat the direct loop. If it still fails, compare one compatible known-good loop or optic at a time.'
  ],['Approved LC loopback, inspection/cleaning tools and compatible spare'],[
    ['Known-good setup passes','Compare the original optic / loop setup one change at a time.'],
    ['Still fails','Check the optic, host state and test compatibility before tracing fiber.']
  ]);
  if(a.suggestion?.tool==='loop') return plan(a.suggestion.point===source?'Test the optic first':'Test the next boundary',[
    ...(a.tone==='suspect'?['Verify the failed loop setup before extending the test.']:[]),
    `Use the approved loop at ${pointName(a.suggestion.point,s)} with the mapped pair.`,
    'Compare TX and returning RX with the optic limits. Record Pass, Weak return or No return light.'
  ],[isOptic(s,a.suggestion.point)?'Approved LC loopback and optic readings':'Approved MMC loopback, CAS access and optic readings']);
  if(a.check||a.suggestion?.tool==='vfl') return plan(a.issue==='weak'?'Check the weak-light observation':'Trace the next point',[
    ...(a.issue==='loop'?['Verify the failed loop setup before extending the test.']:[]),
    'Isolate both ends from active equipment. Attach the VFL only to the mapped LC leg.',
    a.check?.label??`Check for light at ${fiberPointName(a.suggestion.point,s)} from the same source.`,
    a.issue==='weak'?'Brightness alone cannot measure loss. Arrange an optical loss test if the weak result remains.':'Keep the source and strand unchanged; record the observed channel and light result.'
  ],['VFL with LC adapter and access to the viewing point']);
  if(a.suggestion?.tool==='link') return plan('Normalize and verify service',[
    'Remove the test tools and reconnect the mapped service path.',
    'Check required lanes against each optic’s limits and confirm link status at the accessible ends.'
  ],['Access to current optic readings and link status'],[
    ['Link works','Record the readings and work performed.'],
    ['Link still fails','Keep the case open and check the remaining unverified path.']
  ]);
  if(a.issue==='service') return plan('Separate optical loss from device settings',[
    'Compare current TX/RX and every required lane with the installed optic’s limits.',
    'If optical power is outside limits, arrange loss testing of the suspect path.',
    s.reach===s.count+1?'If power is within limits, verify the endpoint mapping, optic compatibility, port state, speed and FEC.':'Request readings and checks from the inaccessible end. That section is still unverified.'
  ],['Optic readings and device access; optical loss-test kit if needed']);
  return guide;
}

// A repair starts a new evidence round, then returns to the actual failed test.
// Prior passes remain in history, never silently reused as post-repair proof.
export function retestFindingActions(s) {
  const a=assessment(s);
  if(a.complete||a.issue==='conflict') return [];
  if(a.observation) {
    const actions=nextCheckActions(s,{...a.observation,tool:'vfl'});
    return actions.length?[{type:'retest'},...actions]:[];
  }
  if(a.issue==='loop') {
    const failed=loopEntries(s).filter(e=>e.result!=='pass'&&(a.source===undefined||e.side===(a.source===0?'local':'remote')))
      .sort((left,right)=>Math.abs(left.point-(a.source??0))-Math.abs(right.point-(a.source??0)))[0];
    if(failed&&failed.point<=s.reach) return [{type:'retest'},{type:'place',kind:isOptic(s,failed.point)?'lc':'mmc',point:failed.point},{type:'loop-side',value:failed.side}];
  }
  return [];
}
