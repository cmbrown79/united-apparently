/* Prepend each published edition here. Its folder is /NN/ with p-01.webp as the cover.
   No. 01 keeps its original /#pN permalinks. */
window.UAIssues=(()=>{
 'use strict';
 const issues=[
  {no:'03',title:'Half & Half',date:'2 Jan 2027',pages:12,cover:'p-01.jpg'},
  {no:'nye',special:'NYE Special',title:'Save the Clean Sheet. Save the Club.',date:'31 Dec 2026',pages:12,cover:'p-01.jpg'},
  {no:'02',title:'The Six-Pointer',date:'30 Dec 2026',pages:24},
  {no:'01',title:'The Christmas Number',date:'25 Dec 2026',pages:28}
 ];
 const latest=issues[0];
 const path=issue=>issue.no==='01'?'/':'/'+issue.no+'/';
 const link=(issue,n=1)=>path(issue)+'#p'+n;
 const url=link(latest);
 const params=new URLSearchParams(location.search);
 // Some old buttons and bookmarks use the entrance rather than a dated edition.
 const redirecting=/^\/reader\/(index\.html)?$/.test(location.pathname) &&
   (!location.hash || (params.get('entrance')==='1' && location.hash==='#p1'));
 if(redirecting){
  const dest=new URL(url,location.href);
  params.delete('entrance');
  dest.search=params.toString();
  location.replace(dest.href);
 }
 const key=no=>'ua:page:'+no;
 function remember(no,n){
  try{sessionStorage.setItem(key(no),String(n))}catch{}
 }
 function page(issue){
  try{
   const n=Number(sessionStorage.getItem(key(issue.no)));
   if(Number.isInteger(n)&&n>1&&n<=issue.pages)return n;
  }catch{}
  return 0;
 }
 function el(tag,cls,text){
  const node=document.createElement(tag);
  if(cls)node.className=cls;
  if(text)node.textContent=text;
  return node;
 }
 function cover(issue){
  const img=el('img');
  img.alt='';img.width=150;img.height=243;img.decoding='async';img.loading='lazy';
  img.src=(issue.no==='01'?'/issue/':path(issue))+(issue.cover||'p-01.webp');
  return img;
 }
 const by=id=>document.getElementById(id);
 const dialog=by('archive'),opener=by('issues');
 if(dialog&&opener&&!redirecting){
  // A real link for each issue keeps open-in-new-tab and copy-link working.
  for(const issue of issues.slice(0,2).reverse())by('copies').append(cover(issue));
  const list=by('numbers');
  function entry(issue){
   const item=el('li'),a=el('a','copy'),n=page(issue);
   a.href=link(issue);
   a.append(el('span','stamp',issue===latest?'Current issue':'Back issue'),cover(issue),
    el('strong','', (issue.special||'No. '+issue.no)+' · '+issue.title),
    el('span','date',issue.date+' · '+issue.pages+' pages'));
   item.append(a);
   if(n){
    const resume=el('a','resume','Resume · p. '+n);
    resume.href=link(issue,n);
    resume.setAttribute('aria-label','Resume '+(issue.special||'No. '+issue.no)+' at page '+n);
    item.append(resume);
   }
   return item;
  }
  opener.hidden=false;
  opener.onclick=()=>{
   list.replaceChildren(...issues.map(entry));
   dialog.showModal();
  };
  list.addEventListener('click',e=>{
   if(e.target.closest('a')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.shiftKey)dialog.close()
  });
  dialog.addEventListener('click',e=>{
   if(e.target!==dialog)return;
   const r=dialog.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
  });
 }
 return {current:latest.no,url,label:latest.special?'Read '+latest.special:'Read No. '+latest.no,
  mark:latest.special||'Nº '+latest.no+' <i>/</i> '+latest.title,redirecting,remember};
})();

// Shared by the entrance and every reader, including deep-linked book pages.
if (!window.UAIssues.redirecting) {
 const wire = document.createElement('script');
 wire.src = '/stop-press/press.js?v=1';
 document.head.append(wire);
}
