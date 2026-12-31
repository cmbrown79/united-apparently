(function(){
 'use strict';
 const by=id=>document.getElementById(id);
 const line=by('line'), hint=by('hint'), shelf=by('shelf'), stage=by('stage'), play=by('play'), sound=by('sound'), home=by('home'), read=by('read');
 const latest=window.UAIssues;
 const readLabel=latest?.label || read.querySelector('span').textContent;
 const readUrl=latest?.url || read.href;
 const issueMark=latest?.mark || by('mark').innerHTML;
 const motion=matchMedia('(prefers-reduced-motion: reduce)'), {make,art,atTime,timeAt}=MittenStory;
 const theEnd=()=>location.hash==='#counter';
 let progress=theEnd()?1:0,target=progress,last=0,flow=false,seconds=0,started=0,prev=0,frame=0,renderer,ready=false,anchor=0,state='',manual=false;
 let scene=-1,rapid=false;
 try{history.scrollRestoration='manual'}catch{}
 function maxScroll(){return Math.max(1,document.documentElement.scrollHeight-innerHeight)}
 function linkTag(){
  const tag=by('claim');
  tag.href='reader/?entrance=1#p'+(last||7);
  tag.title=last?'Resume No. 01 · p. '+last:'Open LP 118';
  tag.setAttribute('aria-label',last?'Resume No. 01 at page '+last:'Read Jean’s entry for Finn on page seven');
 }
 function updateBookmark(){
  last=portableBookmark;
  read.href=readUrl;
  linkTag();read.querySelector('span').textContent=readLabel;
  read.setAttribute('aria-label',readLabel);
 }
 updateBookmark();
 window.onOpenBook=()=>{if(flow)run();if(foley.enabled){foley.mute();paintSound()}};
 window.onCloseBook=n=>{portableBookmark=n>1?n:0;updateBookmark();scene=-1;state='';setTarget(1,true)};
 const load=k=>new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve([k,im]);im.onerror=reject;im.src=sheets[k]});
 function indicator(){
  const end=progress>=.996;
  let next=flow?'Pause':end?'Replay':progress>.015?'Continue':'Play descent';
  let label=end||progress<.08?issueMark:progress<.206?'Stretford End':progress<.365?'Row H <i>/</i> Seat 18':progress<.692?'Beneath Old Trafford':'Room 05 <i>/</i> Lost Property';
  const update=next+label+String(progress>.04);
  if(state!==update){
   by('act').textContent=next;
   by('mark').innerHTML=label;
   play.classList.toggle('end',end&&!flow);
   play.classList.toggle('paused',flow);
   play.setAttribute('aria-label',next);
   hint.hidden=flow||progress>.04;by('skip').hidden=end;by('find').hidden=by('map').hidden=shelf.hidden=!end;
   by('tip').textContent=motion.matches?'Visit Lost Property':'Scroll to descend';
   by('announce').textContent=end?(last?'Jean has kept your place. Page '+last+'.':'Jean pins the two mittens together. LP 118, Finn.'):'';
   state=update
  }
  const v=Math.round(progress*1000);
  if(document.activeElement!==line||flow)line.value=String(v);
  line.style.setProperty('--p',String(v/10)+'%');
  line.setAttribute('aria-valuetext',by('mark').textContent+' · '+Math.round(progress*100)+'%');
 }
 function size(){
  let b=by('screen').getBoundingClientRect();
  const scale=Math.min(devicePixelRatio||1,2.3,Math.sqrt(3120000/(b.width*b.height)));
  const w=Math.round(b.width*scale),h=Math.round(b.height*scale);
  if(stage.width!==w||stage.height!==h){stage.width=w;stage.height=h;scene=-1}
  const ratio=w/h*1000;
  if(ratio>=970){
   const aw=1.777*Math.min(1075,Math.max(1000,ratio/1.777));
   const focus=ratio>=1390?Math.min(.49,.058+ratio*.459/1777):.49;
   const pos=.5*ratio+(.063-focus)*aw;
   const bell=by('bell');bell.style.display=pos<0?'none':'';
   bell.style.left=Math.max(0,(pos-aw*.064)/ratio*100)+'%';bell.style.width=aw*.124/ratio*100+'%';
   const tag=by('claim');tag.style.left=50-(Math.min(.144*ratio,292)+132)*100/ratio+'%';tag.style.width=(358*100/ratio)+'%';
  }else{by('claim').removeAttribute('style');by('bell').removeAttribute('style')}
  if(ready)draw()
 }
 function draw(){
  if(!ready)return;
  const t=flow?seconds:timeAt(progress);
  const reduced=motion.matches&&!flow;
  let show=reduced?(progress>.5?1:0):progress;
  if(reduced){target=progress=show;manual=false}
  if(scene!==show){renderer.frame(stage.width,stage.height,show,t,{last});scene=show}
  foley.update(progress);indicator();
 }
 function stop(){flow=false;manual=false;rapid=false}
 function push(){anchor=Math.round(target*maxScroll());if(Math.abs(scrollY-anchor)>=.6)window.scrollTo({top:anchor,left:0,behavior:'instant'})}
 function loop(now){
  frame=0;
  let dt=Math.min(.08,(now-(prev||now-16))/1000);prev=now;
  if(flow){
   seconds=(now-started)/1000;
   progress=target=atTime(seconds);
   if(progress>=.99998||seconds>=28){progress=target=1;flow=false}
   push()
  }else if(Math.abs(target-progress)>.00008){
   const dif=target-progress;
   const ease=1-Math.exp(-dt*(rapid?10:16));
   progress+=Math.sign(dif)*Math.min(Math.abs(dif)*ease,dt*(rapid?2.5:.62));
  }else{progress=target;rapid=false}
  draw();
  if(flow||progress!==target)request()
 }
 function request(){if(!frame&&ready)frame=requestAnimationFrame(loop)}
 function setTarget(n,direct=false){
  stop();target=Math.max(0,Math.min(1,n));
  if(motion.matches)target=target<.5?0:1;
  if(direct||motion.matches)progress=target;else rapid=true;
  push();draw();request()
 }
 function run(){
  if(!ready)return;
  if(flow){stop();target=progress;if(motion.matches)setTarget(progress<.5?0:1,true);draw();return}
  if(progress>=.996){progress=target=0;portableBookmark=0;updateBookmark();push()}
  seconds=progress<=.001?0:timeAt(progress);started=performance.now()-1000*seconds;
  flow=true;manual=false;draw();request()
 }
 function changeScroll(){
  if(!ready)return;
  if(Math.abs(scrollY-anchor)<1.3&&!manual)return;
  if(flow&&Math.abs(scrollY-anchor)<3)return;
  if(flow)stop();
  const z=Math.max(0,Math.min(1,scrollY/maxScroll()));
  if(motion.matches){target=progress=z>=.5?1:0;draw();return}
  manual=true;rapid=false;target=z;request()
 }
 function pauseScroll(e){if(e.target===line)return;if(flow){stop();target=progress;draw()}manual=true}
 window.addEventListener('wheel',pauseScroll,{passive:true});
 window.addEventListener('touchmove',pauseScroll,{passive:true});
 window.addEventListener('scroll',changeScroll,{passive:true});
 addEventListener('resize',()=>{size();if(!manual)push()});
 new ResizeObserver(size).observe(by('screen'));
 addEventListener('pageshow',e=>{if(e.persisted){updateBookmark();scene=-1;size();draw()}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(flow)run();foley.mute();paintSound()}});
 motion.addEventListener?.('change',()=>{scene=-1;state='';setTarget(progress,true)});
 line.oninput=()=>{setTarget(Number(line.value)/1000,true)};
 line.onchange=()=>line.blur();
 home.onclick=()=>setTarget(0);
 by('skip').onclick=()=>setTarget(1,true);
 hint.onclick=()=>{if(motion.matches)setTarget(1,true);else run()};
 play.onclick=run;
 function paintSound(){
  const on=foley.enabled;
  sound.setAttribute('aria-pressed',String(on));sound.setAttribute('aria-label',on?'Mute sound':'Enable sound');
  sound.querySelector('span').textContent=on?'Sound on':'Sound off';sound.title=on?'Sound on':'Sound off'
 }
 sound.onclick=()=>{foley.toggle();paintSound()};
 let rings=0,hide;
 by('bell').onclick=()=>{
  foley.ring();const t=by('reply');t.textContent=['“It says please.”','“I heard you the first time.”','“Right. Where did you last have your hearing?”'][Math.min(rings++,2)];
  clearTimeout(hide);hide=setTimeout(()=>{t.textContent=''},3600)
 };
 addEventListener('keydown',e=>{
  if(by('book').open||by('archive').open)return;if(e.ctrlKey||e.altKey||e.metaKey||e.target===line)return;
  let act=({Home:()=>setTarget(0,true),End:()=>setTarget(1,true),ArrowRight:()=>setTarget(progress+.043),ArrowLeft:()=>setTarget(progress-.043),Escape:()=>{if(flow)run()}})[e.key];
  if(e.code==='Space'&&!e.target.closest('button,a'))act=run;
  if(act){e.preventDefault();act()}else if(['PageDown','PageUp','ArrowUp','ArrowDown'].includes(e.key))pauseScroll(e)
 });
 size();
 Promise.all([Promise.all(art.map(load)),...['Press','Ital','Mono','Hand'].map(f=>document.fonts.load('36px '+f))]).then(([entries])=>{
   renderer=make(stage.getContext('2d',{alpha:false}),Object.fromEntries(entries),(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}));
   ready=true;
   if(theEnd()){target=progress=1;push()}else target=progress=Math.min(1,scrollY/maxScroll());
   size();draw();by('loading').hidden=true;play.disabled=false
 }).catch(err=>{
  console.error(err);
   const fallback=read.cloneNode(true);fallback.removeAttribute('id');
   by('loading').replaceChildren(fallback);by('shelf').hidden=false;by('issues').hidden=!latest
 })
})();
