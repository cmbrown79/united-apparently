// United, Apparently. | STOP PRESS
(() => {
 'use strict';
 function start() {
 if (document.getElementById('ua-press')) return;
 const shell = document.createElement('style');
 shell.textContent = `@font-face{font-family:UAnewsPress;src:url(/fonts/BarlowCondensed_700Bold.ttf) format("truetype")}
@font-face{font-family:UAnewsBodyMono;src:url(/fonts/DMMono_400Regular.ttf) format("truetype")}
@font-face{font-family:UAnewsHead;src:url(/fonts/Lora_700Bold_Italic.ttf) format("truetype")}
@font-face{font-family:UAnewsHand;src:url(/fonts/Caveat_700Bold.ttf) format("truetype")}

 @media(min-width:1080px){
   html:not(.ua-wide) #book[open] #sheetbox,html:not(.ua-wide) body.ua-comic #view{margin-inline:54px}
   html.ua-wide #screen{right:clamp(398px,34vw,502px)}
   html.ua-wide #book[open],html.ua-wide body.ua-comic{width:calc(100% - clamp(398px,34vw,502px));right:auto}
   html.ua-wide body.ua-comic #issue,html.ua-wide body.ua-comic #section{display:none}
 }
 @media(max-width:1079px){
   body.ua-comic{grid-template-rows:var(--top) 32px minmax(0,1fr) var(--bt);--fit:calc((100dvh - var(--top) - var(--bt) - 44px)*520/844)}
   #book[open]:has(> #ua-press){grid-template-rows:auto 32px minmax(0,1fr) auto auto}
 }
 `;
 document.head.append(shell);
 const host = document.createElement('div');
 host.id = 'ua-press';
 const root = host.attachShadow({mode:'open'});
 root.innerHTML = `<style>
*{box-sizing:border-box} [hidden]{display:none!important}
:host{--ink:#122524;--red:#ad231e;--cream:#fff0cf;--paper:#f6ecd4;--drawer:clamp(398px,34vw,502px);--m:clamp(18px,3vw,56px)}
button,a{color:inherit;cursor:pointer;touch-action:manipulation}button{border:none;background:none;padding:0;font:inherit}a{text-underline-offset:3px}
:focus-visible{outline:3px solid #fdaf26;outline-offset:2px}
.mono{font:12px/1.4 UAnewsBodyMono,monospace;letter-spacing:.07em;text-transform:uppercase}
#pull{display:flex;align-items:center;gap:14px;font:24px/1 UAnewsPress,sans-serif;letter-spacing:.07em;text-transform:uppercase;position:fixed;right:0;top:50%;transform:translateY(-50%);background:var(--red);color:var(--cream);writing-mode:vertical-rl;box-shadow:-3px 3px 8px #16050070;padding:17px 13px;border:1px solid #631815;border-right:0;border-radius:5px 0 0 5px}
#pull b{transform:rotate(-90deg);font:26px/1 Georgia,serif}
#count{border-radius:50%;background:var(--cream);color:#932119;font:17px/1 UAnewsPress,sans-serif;padding:4px;min-width:25px;writing-mode:horizontal-tb}
#press{position:fixed;inset:0 0 0 auto;width:min(100%,var(--drawer));background-color:var(--paper);color:var(--ink);box-shadow:-5px 0 23px #16110e55;display:flex;flex-direction:column;isolation:isolate;transform:translateX(102%);transition:transform .32s}
#press:before{content:"";pointer-events:none;position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#59331414,transparent 8%,#fff9df52 68%,#61351606),repeating-linear-gradient(45deg,#24190d04 0 1px,transparent 1px 3px)}
:host([open]) #press{transform:none}
#press header{padding:15px 25px 0}
.top,.date,.rubric,.end{display:flex;align-items:center;justify-content:space-between;gap:9px}
.top{font:17px UAnewsHead,Georgia,serif;letter-spacing:-.03em}
.top span{display:inline-flex;gap:8px;align-items:center}.top img{width:22px;height:31px;object-fit:contain;transform:rotate(-13deg)}
#fold{display:flex;align-items:center;gap:8px;font:11px UAnewsBodyMono,monospace;text-transform:uppercase;letter-spacing:.045em;min-height:40px}#fold i{font:28px/1 Arial,sans-serif}
h1{display:flex;align-items:center;justify-content:center;border-top:3px solid var(--ink);padding:5px 0 8px;margin:1px 0 0;font:clamp(71px,6.1vw,92px)/.98 UAnewsPress,Impact,sans-serif;letter-spacing:-.025em;text-transform:uppercase;word-spacing:.01em}
h1 span{color:var(--red);margin-left:.12em}
.date{border-top:1px solid var(--ink);border-bottom:4px double var(--ink);font-size:10px;padding:7px 0 6px;letter-spacing:.04em}
#scroll{position:relative;overflow:auto;overscroll-behavior:contain;padding:0 25px 24px;flex:1;scrollbar-width:thin;scrollbar-color:#b5a384 transparent;overflow-anchor:none}
article{padding:18px 0;border-bottom:1px solid #766d5d}
article:first-of-type{border-bottom:3px double #564e3f}
.rubric{color:var(--red);font:16px/1 UAnewsPress,sans-serif;text-transform:uppercase;letter-spacing:.07em}
.rubric time{font:11px UAnewsBodyMono,monospace;letter-spacing:0;color:#4b5149}
h2{font:28px/1.02 UAnewsHead,Georgia,serif;letter-spacing:-.04em;margin:9px 0}
article:first-of-type h2{font-size:clamp(32px,3vw,45px);margin:10px 0}
p,blockquote{text-wrap:pretty;font:17px/1.33 Georgia,serif;margin:10px 0}
.quip{font:25px/1.05 UAnewsHand,cursive;color:#962318;transform:rotate(-1deg);margin:10px 0 16px}
.ref{font:11px/1.4 UAnewsBodyMono,monospace;color:#334c4a;text-decoration:underline;text-decoration-thickness:1px;}
.ref:hover,#fold:hover{color:var(--red)}.ref:after{content:" ↗"}
.end{padding:14px 24px calc(14px + env(safe-area-inset-bottom));background:var(--ink);color:var(--cream);text-decoration:none;font:18px/1 UAnewsPress,sans-serif}
.end b{font-weight:400;color:#f9c975}
#fresh{position:absolute;top:6px;left:50%;transform:translateX(-50%);background:var(--red);color:var(--cream);font:17px UAnewsPress,sans-serif;padding:9px 15px;z-index:3;box-shadow:0 2px 5px #120b0680}
#stack{display:flex;position:relative;min-height:0;flex:1}
.sr{width:1px;height:1px;overflow:hidden;clip-path:inset(50%);position:absolute;white-space:nowrap}

:host{display:block;position:fixed;inset:0;pointer-events:none;z-index:9999;font-family:Georgia,serif;color:var(--ink);text-align:left}
#press,#pull{pointer-events:auto}
#pull:hover,#fresh:hover{background:#8a1a16}
#pull:focus-visible{outline-offset:-4px}
#teaser,#shade{display:none}
#press header{padding-top:max(10px,env(safe-area-inset-top))}
#pull{padding-right:max(11px,env(safe-area-inset-right))}
#alert{font:14px Georgia,serif;padding:8px 25px;color:#782323}
#scroll:focus-visible{outline-offset:-3px}
#scroll{touch-action:pan-y pinch-zoom}
#scroll article{overflow-wrap:anywhere}
.ref{padding:5px 0;display:inline-block}
.ref+.ref{margin-left:13px}
.quip:before{content:"Satire  ·  ";font:13px UAnewsPress,sans-serif;letter-spacing:.09em;text-transform:uppercase}
@media(max-width:1079px){
 :host([reader]){position:relative;min-width:0;inset:auto}
 :host([reader]) #pull{top:0;transform:none;position:absolute;inset:0;width:100%;height:32px;flex-direction:row;writing-mode:horizontal-tb;gap:10px;border-radius:0;border:none;box-shadow:none;letter-spacing:.04em;font-size:17px;padding:0 13px;white-space:nowrap}
 :host([reader]) #pull b{order:3;transform:rotate(-90deg);font-size:20px}
 :host([reader]) #teaser{display:block;flex:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-transform:none;font:14px Georgia,serif;letter-spacing:0;text-align:left}
 :host([reader]) #count{font-size:14px;padding:3px}
 :host([open]) #shade{display:block;pointer-events:auto;position:fixed;inset:0;background:#061b2099;touch-action:none}
}
@media(max-width:740px){
 :host{--drawer:min(100vw,480px)}
 #pull{font-size:20px;gap:9px;padding:13px 9px}
 #press header{padding: max(7px,env(safe-area-inset-top)) 18px 0}
 #scroll{padding:0 18px 22px}
 h1{font-size:clamp(53px,18vw,78px)}
 .date{font-size:10px}
 .end{padding-left:18px;padding-right:18px}
 .top{font-size:16px}
}
@media(max-width:350px){.date,#fold{font-size:9px}.top{font-size:14px}.end{font-size:16px}}
@media(max-height:580px){#press header{padding-top:2px}h1{font-size:42px;padding:2px 0 4px}.end{padding-block:9px}.date{padding:3px}article{padding:11px 0}#pull{font-size:18px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
</style>
<button id="pull" aria-label="Open Stop Press" aria-controls="press" aria-expanded="false"><b aria-hidden="true">‹</b>Stop Press<span id="count" hidden></span><span id="teaser"></span></button>
<div id="shade"></div>
<aside id="press" aria-labelledby="mast" inert aria-hidden="true">
<header><div class="top"><span><img alt="" src="/finn.svg">United, Apparently.</span><button id="fold" aria-label="Close Stop Press">Fold away <i aria-hidden="true">×</i></button></div>
<h1 id="mast">Stop <span>Press</span></h1>
<div class="date mono"><span id="day"></span><span id="zone"></span></div></header>
<div id="alert" hidden></div><div id="stack"><button id="fresh" hidden>↑ New reports</button><div id="scroll" tabindex="0" aria-label="Newest reports first"></div></div>
<a class="end" target="_blank" rel="noopener" href="https://unitedapparently.substack.com/subscribe">Get Jean’s letters <b>Subscribe free ↗</b></a>
</aside>
<div class="sr" role="status" id="status"></div>
`;
 const by = id => root.getElementById(id);
 const $ = id => document.getElementById(id);
 const press=by('press'), pull=by('pull'), fold=by('fold'), box=by('scroll'), fresh=by('fresh');
 const book=$('book'), comic=$('view'), compact=matchMedia('(max-width:1079px)');
 const store = {
   read(key) { try { return localStorage.getItem('ua:press:'+key) } catch { return null } },
   save(key,val) { try { localStorage.setItem('ua:press:'+key,val) } catch {} }
 };
 const dateFmt = opts => new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',...opts});
 const day = dateFmt({weekday:'short',day:'numeric',month:'short',year:'numeric'});
 const stamp = dateFmt({day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
 const zone = dateFmt({timeZoneName:'short',hour:'2-digit'});
 let open=false, pending=false, cache=[], last='', waiting=false, locked=[];
 let seen = new Set((store.read('seen')||'').split(',').filter(Boolean));
 function place() {
   const before = book?.open ? $('sheetbox') : comic;
   const parent = before?.parentNode || document.body;
   if (host.parentElement!==parent) parent.insertBefore(host,before||null);
   host.toggleAttribute('reader',!!before);
   document.body.classList.toggle('ua-comic',!!comic);
   document.documentElement.classList.toggle('ua-wide',open&&!compact.matches);
   locked.forEach(el=>el.inert=false);
   locked=[];
   if(open && compact.matches){
     locked=[...parent.children].filter(n=>n!==host&&!n.inert&&n.matches('header,main,footer,.toolbar,#sheetbox,#acq,.footbar'));
     locked.forEach(el=>el.inert=true);
   }
 }
 function read(){
   pending=false;
   seen=new Set(cache.map(f=>f.id));
   if(cache.length) store.save('seen',[...seen].join(','));
   by('count').hidden=fresh.hidden=true;
   pull.setAttribute('aria-label','Open Stop Press');
 }
 function show(on,focus=true){
   open=on;
   place();
   host.toggleAttribute('open',on);
   press.inert=!on;
   press.setAttribute('aria-hidden',String(!on));
   pull.hidden=on;
   pull.setAttribute('aria-expanded',String(on));
   if(on){
     if(pending) box.scrollTop=0;
     read();
     if(!waiting) refresh();
   } else if(pending) unread();
   if(focus) {
     const address=new URL(location.href);
     if(address.searchParams.has('press')){
       address.searchParams.delete('press');
       history.replaceState(history.state,'',address.href);
     }
     (on?fold:pull).focus({preventScroll:true});
     store.save('state',on?'open':'closed');
   }
 }
 function unread(){
   const n=cache.filter(i=>!seen.has(i.id)).length;
   if(!n || (open&&box.scrollTop<4)){read();return}
   pending=true;
   const label=n+' new report'+(n===1?'':'s');
   by('status').textContent=label;
   by('count').textContent=String(n);
   by('count').hidden=open;
   pull.setAttribute('aria-label','Open Stop Press, '+label);
   fresh.textContent='↑ '+label;
   fresh.hidden=!open;
 }
 function element(tag,txt,cls){
   const el=document.createElement(tag);
   el.textContent=txt;
   if(cls) el.className=cls;
   return el;
 }
 function compose(story){
   const row=element('article',''), rub=element('div','','rubric');
   const time=element('time','Filed '+stamp.format(new Date(story.at)));
   time.dateTime=story.at;
   time.title='Filed '+day.format(new Date(story.at));
   rub.append(element('span',story.tag),time);
   row.append(rub,element('h2',story.headline),element('p',story.body));
   if(story.quip) row.append(element('p',story.quip,'quip'));
   for(const src of story.sources){
     const a=element('a',src.name,'ref');
     a.target='_blank';a.rel='noopener noreferrer';a.href=src.url;
     row.append(a);
   }
   row.dataset.story=story.id;
   return row;
 }
 function checked(data){
   const ids=new Set();
   const text=(s,len)=>typeof s==='string'&&s.trim().length>0&&s.length<=len;
   const instant=t=>text(t,20)&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(t)&&Number.isFinite(Date.parse(t));
   function source(s){
     if(!text(s.name,80)||!text(s.url,400))return false;
     const u=new URL(s.url);
     return u.protocol==='https:'&&!u.username&&!u.password&&!u.port &&
       ['www.manutd.com','www.premierleague.com','www.thefa.com','www.efl.com','www.uefa.com',
        'www.brightonandhovealbion.com','www.nottinghamforest.co.uk','www.safc.com'].includes(u.hostname);
   }
   if(data?.version!==1||!Array.isArray(data.items)||data.items.length>150)throw Error();
   for(const i of data.items){
     if(!text(i.id,100)||ids.has(i.id)||!instant(i.at)||!text(i.headline,100)||!text(i.body,340)||
        !text(i.tag,30)||('quip' in i&&!text(i.quip,340))||('expires' in i&&!instant(i.expires))||
        !Array.isArray(i.sources)||!i.sources.length||i.sources.length>3||!i.sources.every(source))throw Error();
     ids.add(i.id);
   }
   return data.items.slice().sort((a,b)=>b.at.localeCompare(a.at));
 }
 function draw(){
   const now=Date.now();
   by('day').textContent=day.format(now);
   by('zone').textContent='Manchester · '+zone.formatToParts(now).find(p=>p.type==='timeZoneName').value;
   const live=cache.filter(i=>!i.expires||Date.parse(i.expires)>now);
   cache=live;
   const signature=JSON.stringify(live);
   if(last===signature)return;
   const y=box.scrollTop;
   const anchor=[...box.children].find(el=>el.offsetTop+el.offsetHeight>y);
   const offset=anchor?y-anchor.offsetTop:0;
   const prevFocus=root.activeElement;
   const links=[...box.querySelectorAll('a')];
   const prior=links.includes(prevFocus)?[prevFocus.parentElement.dataset.story,prevFocus.href]:null;
   const rows=live.map(compose);
   box.replaceChildren(...(rows.length?rows:[element('p','No new reports yet.')]));
   const same=rows.find(el=>el.dataset.story===anchor?.dataset.story);
   if(y>3)box.scrollTop=same?same.offsetTop+offset:y;
   if(prior) [...box.querySelectorAll('a')].find(el=>el.parentElement.dataset.story===prior[0]&&el.href===prior[1])?.focus({preventScroll:true});
   by('teaser').textContent=live[0]?.headline||'Latest news';
   if(!last&&!seen.size)read();else unread();
   last=signature;
 }
 async function refresh(){
   if(waiting||document.hidden)return;
   waiting=true;
   const signal=new AbortController(), timer=setTimeout(()=>signal.abort(),15000);
   try{
     const r=await fetch('/stop-press/feed.json?t='+Math.floor(Date.now()/60000),{cache:'no-store',signal:signal.signal});
     if(!r.ok)throw Error();
     const next=checked(await r.json());
     cache=next;
     by('alert').hidden=true;
     draw();
   } catch {
     if(last)draw();
     by('alert').hidden=false;
     by('alert').textContent=last?'Updates delayed. Showing the last edition.':'Unable to load reports. Retrying shortly.';
   } finally{clearTimeout(timer);waiting=false}
 }
 pull.onclick=()=>show(true);
 fold.onclick=by('shade').onclick=()=>show(false);
 fresh.onclick=()=>{box.scrollTop=0;read();box.focus({preventScroll:true})};
 box.onscroll=()=>{ if(open&&pending&&box.scrollTop<4)read() };
 for(const kind of ['wheel','touchmove','keydown','keyup'])root.addEventListener(kind,e=>e.stopPropagation(),{passive:true});
 window.addEventListener('keydown',e=>{
   if(!open || $('archive')?.open)return;
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();show(false)}
   if(e.key==='Tab'&&compact.matches){
     const active=root.activeElement;
     if(!active){e.preventDefault();fold.focus();return}
     if((e.shiftKey&&active===fold)||(!e.shiftKey&&active===root.querySelector('.end'))){
       e.preventDefault();(e.shiftKey?root.querySelector('.end'):fold).focus();
     }
   }
 },true);
 if(book)new MutationObserver(place).observe(book,{attributes:true,attributeFilter:['open']});
 compact.addEventListener('change',place);
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
 setInterval(refresh,60000);
 const request=new URLSearchParams(location.search).get('press');
 show(request==='1'||(request===null&&!compact.matches&&(store.read('state')==='open'||(!store.read('state')&&!!$('screen')&&!book?.open&&!location.hash))),false);
 if(!open)refresh();
 }
 if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start,{once:true});
 else start();
})();
