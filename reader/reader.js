(()=>{
 const catalog=window.UAIssues;
 if(catalog?.redirecting)return;
 const by=id=>document.getElementById(id),dlg=by('book'),jump=by('jump'),fold=by('leaves'),box=by('sheetbox');
 const getnext=by('getnext');
 if(getnext&&catalog){getnext.href=catalog.url;getnext.textContent=catalog.label}
 let current=1,first=1,end=1,closingFromPop=false;
 for(const page of plates)jump.add(new Option(String(page.n).padStart(2,'0')+'   '+page.title,page.n));
 function syncURL(n,mode){
  if(mode==='none')return;
  const hash='#p'+n;
  if(location.hash===hash)return;
  // A cover reached from a Christmas deep link must still reload as Christmas.
  let target=hash;
  if(n===1 && location.pathname.startsWith('/reader/')){
   const cover=new URL('/',location.href);
   cover.search=location.search;cover.searchParams.delete('entrance');
   target=cover.pathname+cover.search+hash;
  }
  if(mode==='replace')history.replaceState({uaPage:n},'',target);
  else history.pushState({uaPage:n},'',target);
 }
 function openPage(n,mode='push'){
  if(!Number.isInteger(n)||n<1||n>plates.length)return;
  current=n;catalog?.remember('01',n);
  if(!dlg.open){window.onOpenBook();dlg.showModal()}
  const two=innerWidth>innerHeight*1.01&&innerWidth>670&&n!==1&&n!==plates.length;
  first=two?n-n%2:n;end=two?first+1:first;
  jump.value=n;fold.className=two?'two':'';
  fold.replaceChildren();by('zoom').textContent='Enlarge';
  for(let k=first;k<=end;k++){
   const pg=plates[k-1],leaf=document.createElement('div'),img=new Image();
   leaf.className='leaf';img.src=pg.url;img.alt='Page '+k+'. '+pg.title+' '+pg.desc;
   leaf.appendChild(img);
   for(const [x,y,w,h,to] of pg.links){
    const link=document.createElement('a');
    if(typeof to==='number'){
     link.href='#p'+to;link.title=plates[to-1].title+' · p. '+to;link.onclick=e=>{e.preventDefault();openPage(to)};
    }else if(/^https:\/\//.test(to)){
     link.href=to;link.target='_blank';link.rel='noopener noreferrer';link.title='Open '+new URL(to).hostname;
    }else continue;
    link.setAttribute('aria-label',link.title);
    Object.assign(link.style,{top:y+'%',left:x+'%',height:h+'%',width:w+'%'});
    leaf.appendChild(link)
   }
   fold.appendChild(leaf)
  }
  by('num').textContent=(two?first+'–'+end:first)+' / '+plates.length;
  by('prev').disabled=first===1;by('next').disabled=end===plates.length;
  const acq=by('acq');if(acq)acq.classList.toggle('final',end===plates.length);
  const note=by('sharenote');if(note)note.textContent='';
  box.scrollTo(0,0);
  syncURL(n,mode);
 }
 function zoom(e){
   const x=e&&e.target.closest('.leaf')?e.target.closest('.leaf'):null;
   let u=.5,v=.5;if(x){const r=fold.getBoundingClientRect();u=(e.clientX-r.x)/r.width;v=(e.clientY-r.y)/r.height}
   const yes=fold.classList.toggle('zoomed');by('zoom').textContent=yes?'Fit':'Enlarge';
   if(yes)box.scrollTo(fold.offsetWidth*u-box.clientWidth/2,fold.offsetHeight*v-box.clientHeight/2);
   else box.scrollTo(0,0)
 }
 fold.onclick=e=>{if(!e.target.closest('a'))zoom(e)};
 by('zoom').onclick=zoom;by('prev').onclick=()=>openPage(first-1);by('next').onclick=()=>openPage(end+1);
 by('return').onclick=()=>dlg.close();
 dlg.onclose=()=>{
  window.onCloseBook(current);
  if(closingFromPop){closingFromPop=false;return}
  if(/^#p\d+$/.test(location.hash))history.pushState({uaPage:0},'','#counter');
 };
 jump.onchange=()=>openPage(Number(jump.value));
 dlg.addEventListener('keydown',e=>{
  e.stopPropagation();if(e.target===jump)return;
  if(e.key==='ArrowRight')openPage(end+1);if(e.key==='ArrowLeft')openPage(first-1)
 });
 window.addEventListener('resize',()=>{if(dlg.open)openPage(current,'none')});
 window.addEventListener('popstate',()=>{
  const m=location.hash.match(/^#p([1-9]|1[0-9]|2[0-8])$/);
  if(m){openPage(Number(m[1]),'none');return}
  if(dlg.open){closingFromPop=true;dlg.close()}
 });
 // Pass this page sideways — share the canonical root URL for this page.
 by('share').onclick=async()=>{
  const url=new URL('/',location.href);url.hash='p'+current;
  const shareUrl=url.href,note=by('sharenote');
  const title='United, Apparently. · p. '+current+' — '+plates[current-1].title;
  if(navigator.share){
   try{await navigator.share({title,url:shareUrl});return}
   catch(e){if(e&&e.name==='AbortError')return}
  }
  try{
   await navigator.clipboard.writeText(shareUrl);
   note.textContent='Link copied — pass it sideways';
   setTimeout(()=>{if(note.textContent==='Link copied — pass it sideways')note.textContent=''},2600);
  }catch{note.textContent=shareUrl}
 };
 // A new-tab link to a printed page bypasses the entrance. Ordinary clicks
 // still use the original in-page reader and its in-memory bookmark.
 const deepLink=location.hash.match(/^#p([1-9]|1[0-9]|2[0-8])$/);
 if(deepLink)openPage(Number(deepLink[1]),'replace');
 document.addEventListener('click',e=>{
   const a=e.target.closest('a');if(!a||a.closest('#book'))return;
   const page=(a.getAttribute('href')||'').match(/reader\/\?entrance=1#p(\d+)/);
   if(page){
    if(page[1]==='1'&&catalog){a.href=catalog.url;return}
    if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();openPage(+page[1])
   }
 });
})();
