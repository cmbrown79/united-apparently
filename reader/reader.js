(()=>{
 const by=id=>document.getElementById(id),dlg=by('book'),jump=by('jump'),fold=by('leaves'),box=by('sheetbox');
 let current=1,first=1,end=1;
 for(const page of plates)jump.add(new Option(String(page.n).padStart(2,'0')+'   '+page.title,page.n));
 function openPage(n){
  if(!Number.isInteger(n)||n<1||n>plates.length)return;
  current=n;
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
  box.scrollTo(0,0)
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
 by('return').onclick=()=>dlg.close();dlg.onclose=()=>window.onCloseBook(current);
 jump.onchange=()=>openPage(Number(jump.value));
 dlg.addEventListener('keydown',e=>{
  e.stopPropagation();if(e.target===jump)return;
  if(e.key==='ArrowRight')openPage(end+1);if(e.key==='ArrowLeft')openPage(first-1)
 });
 window.addEventListener('resize',()=>{if(dlg.open)openPage(current)});
 // A new-tab link to a printed page bypasses the entrance. Ordinary clicks
 // still use the original in-page reader and its in-memory bookmark.
 const deepLink=location.hash.match(/^#p([1-9]|1[0-9]|2[0-8])$/);
 if(deepLink)openPage(Number(deepLink[1]));
 document.addEventListener('click',e=>{
   const a=e.target.closest('a');if(!a||a.closest('#book'))return;
   const page=a.getAttribute('href').match(/reader\/\?entrance=1#p(\d+)/);
   if(page){e.preventDefault();openPage(+page[1])}
 });
})();
