/* United, Apparently. 01 — the LP 118 entrance.
   The renderer has no DOM dependencies. A single absolute scroll position drives
   both cameras and objects, including reverse travel. Y is in thousandths of the frame. */
(function(root){
'use strict';
const PI=Math.PI, {sin,cos,min,max,abs,pow,floor}=Math;
const paper='#fff1cf', gold='#ffbf54', ink='#091d21',red='#f43423';
const sat=t=>min(1,max(0,t)), lerp=(a,b,v)=>a+(b-a)*v, unit=(a,b,p)=>sat((p-a)/(b-a));
const sm=x=>x*x*(3-2*x), S=(a,b,t)=>sm(unit(a,b,t)), pulse=(a,b,c,d,t)=>S(a,b,t)*(1-S(c,d,t));
const keyframes=[[0,0],[2.1,.003],[3,.045],[5.6,.161],[6.52,.198],[7.85,.255],[9,.285],[10.3,.353],[11,.39],[13,.456],[15.6,.568],[18,.644],[20,.745],[22.1,.845],[23.05,.87],[24.7,.928],[25.8,.957],[27.1,.989],[28,1],[30,1]];
function atTime(t){
 let a=keyframes,i=0;while(i<a.length-2&&t>a[i+1][0])i++;
 let [x,y]=a[i],[X,Y]=a[i+1],q=unit(x,X,t),f=j=>{let A=a[max(0,j-1)],B=a[min(j+1,a.length-1)];return min(2*(Y-y),(B[1]-A[1])/(B[0]-A[0])*(X-x))};
 return lerp(y,Y,sm(q))+q*(1-q)*((1-q)*f(i)-q*f(i+1));
}
function timeAt(p){let a=0,b=28;for(let i=0;i<18;i++){let t=(a+b)*.5;if(atTime(t)>p)b=t;else a=t}return (a+b)*.5}
function make(g,A,buffer){
 let W=0,H=1000,C=0,small=false,k=1,p=0,T=0,baseScale=1,ret=false,last=0;
 const cache={};
 function rand(n){let v=sin(n*131.31+83.7)*9843.5;return v-floor(v)}
 function group(fn){g.save();fn();g.restore()}
 function layer(a,fn){if(a<=.0005)return;g.save();g.globalAlpha*=min(1,a);fn();g.restore()}
 function grad(x1,y1,x2,y2,...colors){let G=g.createLinearGradient(x1,y1,x2,y2);colors.forEach((v,i)=>G.addColorStop(i/(colors.length-1),v));return G}
 const vert=(y1,y2,...a)=>grad(0,y1,0,y2,...a);
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function line(x,y,u,v,c,s=2){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=s;g.strokeStyle=c;g.stroke()}
 function ellipse(x,y,rx,ry,c){g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI*2);g.fillStyle=c;g.fill()}
 function glow(x,y,r,c){let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'rgba(255,151,55,0)');rect(x-r,y-r,r*2,r*2,q)}
 function rr(x,y,w,h,r,c,stroke,s=1){g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=c;g.fill();if(stroke){g.lineWidth=s;g.strokeStyle=stroke;g.stroke()}}
 function poly(coords,c){g.beginPath();for(let i=0;i<coords.length;i+=2)g.lineTo(coords[i],coords[i+1]);g.closePath();g.fillStyle=c;g.fill()}
 function txt(s,x,y,sz,f,c,al='center',mw=0){
  g.font=sz+'px '+f;g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;if(mw)g.fillText(s,x,y,mw);else g.fillText(s,x,y)
 }
 function measure(s,f,sz){g.font=sz+'px '+f;return g.measureText(s).width}
 function spac(s,x,y,sz,gap,col=paper){let len=measure(s,'Mono',sz)+gap*(s.length-1);x-=len/2;for(const a of s){txt(a,x,y,sz,'Mono',col,'left');x+=measure(a,'Mono',sz)+gap}return len}
 function bolt(x,y,r=6){ellipse(x+1,y+2,r+1,r+1,'#100d0b');ellipse(x,y,r,r,vert(y-r,y+r,'#fbcb80','#a47848','#3f2d1b'));line(x-r*.7,y+r*.5,x+r*.7,y-r*.5,'#1d1c16',r*.32)}
 function light(x,y,s,u=1){
  layer(u,()=>{g.globalCompositeOperation='screen';glow(x,y,s,'rgba(255,171,62,.45)');glow(x,y,s*.4,'rgba(255,228,160,.55)')})
 }
 function scratch(x,y,w,h,n,seed){
  for(let i=0;i<n;i++){
   let q=i+seed,a=x+w*rand(q),b=y+h*rand(q+17.5),u=rand(q*9.43);line(a,b,a+u*6,b-2*u,q%4?'#0c101459':'#ffdaa366',.6+u)
  }
 }
 function fixed(key,w,h,fn){
  if(cache[key])return cache[key];
  let obj=buffer(w,h),was=g;g=obj.getContext('2d');fn();g=was;cache[key]=obj;return obj
 }
 function edge(a=.34){
  g.save();g.translate(C,490);g.scale(C/680,1);let f=g.createRadialGradient(0,0,325,0,0,865);f.addColorStop(0,'rgba(2,10,14,0)');f.addColorStop(1,'rgba(2,10,14,'+a+')');rect(-680,-510,1360,1020,f);g.restore()
 }
 function dust(n,rise,alpha,seed=1){
  layer(alpha,()=>{for(let i=1;i<=n;i++){let j=i+seed,x=W*rand(32*j+9)+sin(T*.62+j)*13,y=1140*((rand(j+21)+20-rise*(.31+rand(4*j))-.007*T)%1)-70;
   ellipse(x,y,.65+rand(2*j)*1.7,.85+rand(2*j)*1.9,i%5===0?'#fff5c9bb':'#ffcf7688')}})
 }
 function word(s,x,y,size,color,align='center',maxW=0){
  g.lineJoin='round';g.font=size+'px Press';g.textAlign=align;g.textBaseline='alphabetic';
  let w=measure(s,'Press',size);
  g.save();g.translate(x,y);if(maxW>0)g.scale(maxW/w,1);
  g.lineWidth=size*.047;g.strokeStyle='#07181c';g.strokeText(s,size*.025,size*.056);
  g.fillStyle='#07181c';g.fillText(s,size*.025,size*.056);g.lineWidth=size*.025;g.strokeText(s,0,0);
  g.fillStyle=color;g.fillText(s,0,0);g.restore()
 }
 function mast(){
  let a=1-S(.009,.068,p);if(a<=0)return;
  layer(a,()=>{
   rect(0,0,W,1000,vert(402,1000,'#0d0c0700','#100e1060','#070e12e5','#061417f9'));
   g.translate(C, -S(.002,.07,p)*110);
   let stacked=W<955;
   let D=min(W*.865,1420),f=stacked?min(163,D/5.24):min(182,D/7.66),y=stacked?784:768;
   if(stacked){
    let a1=measure('UNITED,','Press',f),a2=measure('APPARENTLY.','Press',f);
    word('UNITED,',0,y-f*.815,f,paper,'center',a1*D/a2);
    word('APPARENTLY.',0,y,f,red,'center',D);
   }else{
    let a1=measure('UNITED,','Press',f),a2=measure('APPARENTLY.','Press',f),d=f*.16,scale=D/(a1+a2+d);
    word('UNITED,',-D/2,y,f,paper,'left',a1*scale);
    word('APPARENTLY.',D/2,y,f,red,'right',a2*scale)
   }
   const sub='An independent illustrated football periodical',sy=y+(stacked?47:54),sz=min(W*.038,31),sw=measure(sub,'Ital',sz);
   txt(sub,0,sy,sz,'Ital',paper);
   if(sw<D*.87)for(let dir of [-1,1]){let u=dir*(sw/2+21);line(u,sy-sz*.27,dir*(D*.5-5),sy-sz*.27,'#fbda9fc5',1.55);ellipse(u,sy-sz*.27,2.8,2.8,gold)}
  })
 }
 function back(){
  const t=unit(.01,.148,p),d=pow(t,1.82),zoom=1/(1-d*.858);
  let b=max(W/1.777,1000),h=b*zoom,w=h*1.777;
  let cy=lerp(.5,.39,S(.015,.12,p)),cx=lerp(small?.644:.50,.5,S(.015,.128,p));
  const x=C-cx*w,y=490-cy*h+10*(1-t);
  rect(0,0,W,H,ink);g.drawImage(A.trafford,x,y,w,h);
  light(x+.232*w,y+.139*h,140*zoom,.56+.12*sin(T*.73));light(x+.865*w,y+.207*h,148*zoom,.6);
  edge(.33);
  if(p<.075)mast();
 }
 function truss(w,h){
  let z=h*.105,c='#171c1a',l='#dcc59d';
  rect(0,0,w,z,c);rect(0,h-z,w,z,c);
  for(let i=0;i<9;i++){
   let x=i*w/9;line(x,0,x+w/9,h,c,z*.8);line(x-1,0,x+w/9-1,h,l,z*.18);line(x,0,x-w/9,h,c,z*.6);line(x,0,x-w/9,h,'#7e735f',z*.15)
  }
  rect(0,0,w,z*.2,l);rect(0,h-z,w,z*.3,l);
 }
 function stands(){
  let z=unit(.08,.235,p),h=max(W/1.777,1000)*(1+.20*z),w=h*1.777;
  let yd=S(.177,.24,p),y=500-h*(.47+.09*z)-yd*410,x=C-w*.5;
  rect(0,0,W,1000,ink);g.drawImage(A.terrace,x,y,w,h);
  for(let j=0;j<7;j++){let u=(j+.6)/8;light(x+w*u,y+h*(.123+.17*(1-abs(u-.5)*2)),w*.045,.42)}
  edge(.4);dust(60,p,.53);
  layer(pulse(.128,.154,.200,.224,p),()=>{
   rect(0,0,W,1000,vert(440,1000,'#07141800','#071418e8'));
   let a=min(W/1000,1.14);
   g.translate(C,735-yd*225);g.scale(a,a);
   spac('STRETFORD END   /   ROW H',0,-10,19,3.6,gold);
   txt('In the 88th minute, everyone stood up.',0,57,43,'Ital',paper);
  })
 }
 function bowl(){
  if(p<.14)back();
  if(p<.078)return;
  if(p>=.14){stands();return}
  let t=unit(.078,.14,p),r=t*t;
  let hh=84+1110*sm(t),ww=lerp(min(W*.4,510),W*1.7,sm(min(1,t*1.4))),y=lerp(418,500,t);
  group(()=>{
   g.beginPath();g.rect(C-ww/2,y-hh/2,ww,hh);g.clip();layer(S(.078,.106,p),stands)
  });
  layer(pulse(.079,.096,.123,.139,p),()=>{
   let depth=70+285*r;
   g.translate(C-ww*.69,y+hh*.5-6);truss(ww*1.38,depth);
   g.translate(0,-hh-depth+12);truss(ww*1.38,depth);
  })
 }
 function grip(x,y,h,angle,scaleX=1,scaleY=1,mirror=1,fall=true){
  const w=h*198/276;g.save();g.translate(x,y);g.rotate(angle);g.scale(mirror*scaleX,scaleY);
  if(fall){g.shadowColor='#180902bf';g.shadowBlur=14*baseScale;g.shadowOffsetX=5*baseScale;g.shadowOffsetY=8*baseScale}
  g.drawImage(A.mitten,-w*.551,-h*.522,w,h);g.restore()
 }
 function flipSeat(x,y,s,angle){
  // Rotation about the rear hinge, perspective projected towards the camera.
  let z=sin(angle),c=cos(angle),depth=1/(1-z*.188),top=y,bottom=top+s*(120*z-237*c)*depth,fw=s*223*depth,bw=s*218;
  let lit=grad(x-bw,top,x+fw,bottom,'#430e0e','#a11e12','#b32916','#8d160d','#4e0a07');
  ellipse(x,y+15*s,fw*1.03,s*51,'#100707cc');
  for(let d of [-1,1]){line(x+d*bw,y,x+d*fw,bottom,'#391819',20*s);bolt(x+d*(bw+2),y,10*s)}
  poly([x-bw,y+8*s,x-bw*.96,y-12*s,x+bw*.96,y-12*s,x+bw,y+8*s,x+fw,bottom,x+fw*.91,bottom+32*s,x-fw*.91,bottom+32*s,x-fw,bottom],lit);
  const ht=bottom-y;
  if(abs(ht)>0){
   g.save();
   g.beginPath();g.moveTo(x-bw,y);g.lineTo(x+bw,y);g.lineTo(x+fw,bottom);g.lineTo(x-fw,bottom);g.clip();
   g.drawImage(A.bank,651,357,373,262,x-fw,min(y,bottom),2*fw,abs(ht));
   rect(x-fw,y,2*fw,ht,vert(y,bottom,'#16070680','#35100925','#ef752210'));
   g.restore()
  }
  rr(x-fw,bottom-8*s,2*fw,37*s,16*s,vert(bottom-10*s,bottom+29*s,'#ffb167','#ad2c16','#54120e','#180e0b'),'#210c0b',3*s);
  line(x-fw*.89,bottom-6*s,x+fw*.89,bottom-6*s,'#ffc388',2*s);
  return bottom;
 }
 function chairs(){
  const lift=S(.196,.249,p),pull=S(.231,.36,p);
  let h=min(1080,max(1000,W/1.777))*(1+.26*pull),w=h*1.777,x=C-w*.50;
  let y=1000-lift*1000+(1000-h)*.46-S(.289,.39,p)*h*.57;
  if(p<.25)bowl();
  // More of Row H appears on panoramic displays. Keep the hinge in shot.
  if(x>0) for(let dir of [-1,1]){
   group(()=>{g.translate(C+dir*(w*.5-1),y);g.scale(dir,1);
    for(let j=0;j<x+1;j+=w*.31){
     g.save();g.translate(j,0);if(j===0||Math.round(j/(w*.31))%2===0){g.translate(w*.31,0);g.scale(-1,1)}
     g.drawImage(A.bank,0,0,518,941,0,0,w*.31+1,h);g.restore()
    }
    rect(0,0,x+2,h,grad(0,0,x+1,0,'#090d0e38','#090d0ebe'))
   })
  }
  g.drawImage(A.bank,x,y,w,h);
  if(lift<1){rect(0,y,W,68,vert(y,y+68,'#060f0ffc','#11131300'));rect(0,y-96,W,96,vert(y-96,y,'#050b0b00','#050b0b'))}
  if(lift<.08)return;
  let S0=h/1000,xx=C,roll=unit(.272,.291,p);
  let angle=(1-S(.272,.291,p))*1.517;
  let hinge=y+612*S0;
  layer(1-S(.285,.292,p),()=>flipSeat(xx,hinge,S0,angle));
  let q=unit(.242,.316,p);
  if(q<=1){
   g.save();g.translate(C,y+274*S0);g.scale(S0,S0);rr(-76,-34,152,65,8,'#dbc198','#4f2f20',4);rr(-71,-28,142,53,5,'#e7d1a9','#a99476',1.6);bolt(-61,0,5);bolt(61,0,5);txt('H  18',0,14,37,'Press','#35281e');g.restore()
  }
  const slot=y+h*.886;
  const widen=S(.321,.398,p);
  let top=slot-13-widen*980,low=slot+13+widen*710;
  if(p>=.32){
   rect(0,top-6,W,low-top+15,vert(top,low,'#0f0d0c','#081213','#001014','#1a140f'));
   group(()=>{g.beginPath();g.rect(0,top,W,low-top);g.clip();layer(S(.335,.395,p),shaft)});
   if(top>0){rect(0,top-39,W,45,vert(top-39,top+6,'#ac8051','#5c402a','#271a13'));scratch(0,top-37,W,38,850,94)}
  }
  const s=unit(.272,.327,p);
  let flying=sm(s),initY=y+.727*h;
  let mx=C+sin(PI*s)*S0*78, my=initY-302*sin(PI*s)*S0 + s*s*154*S0;
  let track=S(.31,.385,p),ht=225*S0;
  mx=lerp(mx,C+sin((p-.36)*33)*min(130,W*.18),track);
  my=lerp(my,H*.51,track);
  if(p<.394){
   grip(mx,my,lerp(ht,218,track),lerp(-.31,.8,flying)+s*2.32+track*2.3,.98,.76+.24*S(.272,.3,p))
  }
  if(p>=.32&&low<1001){
   rect(0,low,W,1001-low,vert(low,low+140,'#bb895a','#60412b','#271813'));
   let q=A.bank;g.drawImage(q,0,859,1672,82,0,low,W,max(125,1001-low));line(0,low,W,low,'#cd9a6a',6);
   rect(0,low,W,1001-low,vert(low,low+184,'#13090b11','#0a0b0cdd'))
  }
  edge(.56);
  layer(pulse(.24,.252,.278,.29,p),()=>light(mx,my,223,.25))
 }
 function enamel(n,words,sub,x,y,rot,z=1){
  let plaque=fixed('plate'+n,840,260,()=>{
   g.save();g.scale(1.4,1.4);g.translate(13,10);
   let light=n!=='05',bg=light?'#ecdbb0':'#112c2e',fg=light?'#172d2e':'#ffe4b1';
   rr(1,7,570,130,11,'#050e10','#14100b',5);
   rr(0,0,570,130,11,bg,'#614834',4);
   rr(8,8,554,114,6,bg,fg,3);
   rr(17,17,97,96,4,light?'#982517':'#b82f1f');
   txt(n,65,90,69,'Press',paper);
   txt(words,135,71,47,'Press',fg,'left',392);
   txt(sub,136,101,19,'Mono',fg,'left',394);
   for(let b of [27,542])for(let c of [26,104])bolt(b,c,4.8);
   scratch(6,3,555,122,650,86);g.restore()
  });
  group(()=>{g.translate(x,y);g.rotate(rot);g.scale(z,z);g.shadowColor='#030b0bc2';g.shadowOffsetY=17*baseScale;g.shadowBlur=14*baseScale;g.drawImage(plaque,-300,-75,600,186)})
 }
 function pipe(x,y,w,s,turn=false){
  if(y<-s*100||y>1000+100*s)return;
  g.save();g.translate(x,y);g.rotate(turn?-.021:.012);g.scale(s,s);w/=s;
  let gradp=(h)=>vert(-h,h,'#1d201f','#8d4826','#f7b75d','#844926','#63321b','#38211a','#0d1415');
  rect(0,20,w,67,'#09100fd4');rect(0,-32,w,64,gradp(32));line(0,-17,w,-17,'#e7a958',1.8);
  scratch(0,-32,w,60,170,76);
  for(let i=.095;i<1;i+=.303){let xx=w*i;rr(xx-25,-45,50,92,5,gradp(45),'#131310',3);rect(xx-15,-45,7,92,'#180e0ac9');bolt(xx+6,-14,7);bolt(xx+6,19,7)}
  g.restore()
 }
 function shaft(){
  let q=unit(.364,.744,p),dist=q*2680,h=max(W,820)*1672/941,w=h*941/1672;
  let y=-max(0,h-1000-2300)*.25-2170*q-23;
  rect(0,0,W,1000,ink);
  for(let i=0;i<4;i++)if(y+h*i<=1000&&y+(i+1)*h>=0){
   group(()=>{g.translate(C-w*.5,y+i*h);if(i%2){g.translate(0,h);g.scale(1,-1)}
    g.drawImage(A.shaft,0,-1,w,h+2);
    light(.074*w,h*.08,.16*w,.55+.35*sin(T*5));light(.95*w,h*.835,.15*w,.65);
   })
  }
  rect(0,0,W,1000,'#0314193f');
  const a=1160-dist*1.11;
  let ss=min(W*.00069,1),dx=min(W*.255,484);
  pipe(-45,a-350,W+110,1.02,true);
  enamel('01','PRESS ROOM','Mind what you say.',C-dx,a,-.035,ss);
  enamel('02','TROPHY ROOM','Please do not touch.',C+dx,a+236,.024,ss);
  pipe(-100,a+537,W+200,.73);
  enamel('03','HISTORICAL EXPECTATIONS','Est. 1878',C-dx,a+802,.014,ss);
  enamel('04','TRANSFER WINDOW','Painted shut.',C+dx,a+1088,-.022,ss);
  pipe(-60,a+1400,W+200,1.22,true);
  rect(0,0,W,1000,vert(0,1000,'#021116ab','#03121700','#05101800','#030e0f80'));
  edge(.7);dust(90,1.9*q,.72,55)
 }
 function shaftGrip(){
  let r=(p-.385)/.355,amp=min(W*.216,258);
  let theta=5.42+10.8*r+sin(r*PI*4.4)*.65,xx=C+lerp(sin((p-.36)*33)*min(130,W*.18),sin(.45+r*PI*3.8)*amp,S(.385,.473,p));
  let yy=510+sin(r*PI*3.3)*79;
  let h=218+23*sin(10*r);
  return {x:xx,y:yy,h,theta}
 }
 function under(){
  shaft();
  const here=shaftGrip();
  light(here.x,here.y,185,.27);
  grip(here.x,here.y,here.h,here.theta,1-.34*pow(sin((p-.385)*30),2),1);
  for(let q of [.44,.581,.674]){let y=500-21800*(p-q);if(y<-300||y>1300)continue;
   group(()=>{g.translate(-W*.14,y);g.rotate(q===.44?.081:-.063);const ww=W*1.3;
    rect(0,-25,ww,89,'#080f10');rect(0,-28,ww,10,'#63402c');rect(0,-18,ww,2,'#bb8652');rect(0,40,ww,12,'#321e14');
    for(let j=0;j<11;j++){bolt(j*ww/10,6,10);line(j*ww/10+23,-7,j*ww/10+23,38,'#271f17',4)}
   })
  }
 }
 function officeLayout(){
  const close=S(.75,.88,p)*(1-S(.951,.996,p));
  const n=small,ratio=W/1000;
  const restH=min(1075,max(1000,W/1.777));
  let h=lerp(restH,restH*(n?1.45:2.45),close),w=h*1.777;
  // Keep the ledger and both cuffs in frame in portrait, then widen to reveal Jean.
  let focusX=lerp(n?.699:(W>=1390?min(.49,.058+W*.459/1777):.49),n?.423:.343,close),focusY=lerp(n?.46:.46,.811,close);
  let x=C-focusX*w,y=466-focusY*h;
  if(n){
   let s=S(.79,.882,p)*(1-S(.951,.996,p));
   y=lerp(-.01*h,466-focusY*h,s);
   // The counter under the foreground extends into the portrait crop.
   x=lerp(C-.707*w,C-.423*w,s);
  }
  y=min(0,max(1000-h,y));
  let M=sin(PI*close*.5),cx=x+w*lerp(n?.597:.307,n?.42:.306,M),
      cy=y+h*lerp(n?.792:.787,.8,M),size=lerp(n?min(167,W*.286):198,n?min(285,W*.438):min(W*.326,458),close);
  if(n){cx=lerp(.49*W,C,close);cy=lerp(730,436,close)}
  if(!n){cx=lerp(C-min(W*.144,292),C-min(W*.11,177),close);cy=lerp(788,410,close)}
  return {x,y,w,h,cx,cy,size,close}
 }
 function tag(cx,cy,h,u,isReturn){
  g.save();g.translate(cx,cy);g.scale(h/258,h/258);
  const thin=unit(.926,.954,p),sw=S(.926,.947,p);
  g.rotate(lerp(-.52,.108,sw)+sin(PI*4*thin)*.06*(1-thin));
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(29,-20,49,56,97,30);g.strokeStyle='#382412';g.lineWidth=4;g.stroke();g.strokeStyle='#eec38c';g.lineWidth=2.5;g.stroke();
  g.translate(84,31);g.scale(.55+sw*.45,.15+.85*abs(cos(sw*PI)));
  g.beginPath();g.moveTo(-8,-13);g.lineTo(24,-57);g.lineTo(216,-57);g.lineTo(216,58);g.lineTo(24,58);g.lineTo(-8,14);g.closePath();
  g.shadowColor='#120a05bf';g.shadowOffsetY=6*baseScale;g.shadowBlur=5*baseScale;g.fillStyle=grad(0,0,182,39,'#c59b60','#ffe4a8','#ecd191');g.fill();g.shadowColor='transparent';g.lineWidth=2;g.strokeStyle='#6b491f';g.stroke();
  line(38,-11,203,-11,'#865830',1.5);
  ellipse(16,1,9,9,'#725127');ellipse(16,1,5,5,'#26221b');
  if(sw>.5){
   txt(isReturn?'HELD OVER':'LP / 118',122,-22,22,'Mono','#842514');
   txt(isReturn?'Page '+last:'Finn',118,38,50,'Hand',ink)
  }
  g.restore()
 }
 function pin(cx,cy,h,u){
  g.save();g.translate(cx,cy);g.scale(h/258,h/258);g.rotate(-.126);
  g.beginPath();g.moveTo(28,0);g.lineTo(-31,-3);g.bezierCurveTo(-52,-3,-43,21,-30,12);g.lineTo(30,7);
  g.lineWidth=7;g.strokeStyle='#291609';g.stroke();g.lineWidth=3.5;g.strokeStyle='#ffcc6d';g.stroke();
  rr(19,-5,22,17,6,vert(-6,11,'#fff8c2','#a77429','#ffe69a'),'#241206',2);g.restore()
 }
 function desk(showTop){
  let D=officeLayout(),{x,y,w,h,cx,cy,size,close}=D;
  rect(0,0,W,1000,'#131d15');
  // A wider view includes the jambs of the lost property hatch.
  if(x>0||x+w<W) {
   g.drawImage(A.shaft,0,-W*.32,W,W*1.777);
   rect(0,0,W,1000,'#0413168f');
   for(let [dir,ox] of [[-1,x],[1,x+w]])group(()=>{
    g.translate(ox,0);g.scale(dir,1);
    rect(0,0,480,1000,grad(0,0,480,0,'#0b0807ec','#0c0b0a74','#07101100'));
    rect(0,0,71,1000,grad(0,0,71,0,'#050e10','#633e24','#352210','#18120d','#0b0a0b'));
    for(let v=25;v<1000;v+=181)bolt(34,v,9);
    line(7,0,7,1000,'#aa773f',3);line(50,0,50,1000,'#8a5a36',1.5)
   });
  }
  g.drawImage(A.office,x,y,w,h);
  light(x+.625*w,y+.095*h,w*.144,.43+.1*sin(T*3.4));
  edge(.38);
  // Worn green desk extends down in portrait, without stretching the clerk.
  if(small){let top=lerp(662,320,close);rect(0,top,W,1000-top,vert(top,top+75,'#15241e00','#10271e'));g.save();g.beginPath();g.rect(0,top+50,W,1000-top-50);g.clip();g.drawImage(A.office,245,738,471,193,0,top+50,W,max(290,1000-top-50));g.restore()}
  dust(52,p,.36,225);
  let step=S(.895,.928,p),di=size*.229,oy=size*.203;
  let land=unit(.76,.845,p),tx=cx-di,ty=cy+oy,rz=lerp(-.13,-.213,step);
  // A soft planar contact shadow appears only when the wool comes to rest.
  group(()=>{
   g.translate(cx+di,ty);g.rotate(-rz);ellipse(9,size*.19,size*.318,size*.203,'#1e0e05a4')
  });
  grip(cx+di+size*.055*(1-step),ty+size*.013,size,-rz,.99,.85,-1);
  if(p>.74){
   let b=shaftGrip(),t=sm(land);
   let mx=lerp(b.x,tx,t)-sin(PI*land)*min(W*.15,114);
   let my=lerp(b.y,ty,t)-sin(PI*land)*180;
   let bounce=unit(.845,.866,p);
   my-=sin(PI*bounce)*22;
   let normalized=2*PI*3+rz;
   let angle=lerp(b.theta,normalized,t)+sin(PI*land)*.7;
   let hh=lerp(b.h,size,t);
   layer(S(.806,.845,p),()=>ellipse(tx,ty+size*.18,di*1.22,size*.217,'#160e07a5'));
   grip(mx,my,hh,angle,1-.13*(1-t),lerp(1,.85,t),1)
  }
  if(p>.916){
   layer(S(.916,.926,p),()=>{tag(cx,cy,size,step,ret);pin(cx,cy,size,step)})
  }
  if(p>.875&&p<.966){
   const stepIn=1-S(.875,.922,p),back=S(.93,.965,p),dx=stepIn+back;
   const wx=lerp(cx-.018*size,W+size*.19,dx),wy=cy+size*.048-sin(dx*PI*.7)*size*.42;
   const len=max(1.07*(W-wx),size*3.67);
   group(()=>{g.translate(wx,wy);g.rotate(-.15-.08*dx);g.shadowBlur=18*baseScale;g.shadowOffsetY=24*baseScale;g.shadowColor='#1b0c06ac';g.drawImage(A.hand,-.037*len,-len*.22,len,len/3)})
  }
  if(p>.949)ending()
 }
 function ending(){
  let amount=S(.963,.996,p);
  layer(amount,()=>{
   if(small){
    const u=min(W*.9,565),x=W*.059;
    rect(0,0,W,682,vert(240,680,'#07141705','#0c1517a0','#0c1517d4','#091618dc','#07141700'));
    rect(0,805,W,195,vert(805,1000,'#04131800','#041318d5','#041317ed'));
    g.translate(0,22*(1-amount));
    txt('ROOM 05    /    LOST PROPERTY',x,345,min(W*.035,22),'Mono',gold,'left');
    word('BENEATH',x,423,min(90,W*.174),paper,'left',u*.57);
    word('OLD TRAFFORD',x,502,min(95,W*.179),paper,'left',u);
    let fs=min(W*.048,27);
    if(ret)txt('“You left this here.”',x,548,fs,'Ital',paper,'left');
    else{txt('“You’re all right, love.',x,544,fs,'Ital',paper,'left');txt('He knows where I am.”',x,544+fs*1.3,fs,'Ital',paper,'left')}
    txt('Jean',x+u*.709,596,50,'Hand',gold,'center');
   }else{
    group(()=>{
     g.translate(0,302);g.scale(W*.69/720, .61);
     const shadow=g.createRadialGradient(0,0,75,0,0,735);
     shadow.addColorStop(0,'#041114ca');shadow.addColorStop(.56,'#031213ac');shadow.addColorStop(1,'#02141400');
     rect(0,-510,736,1240,shadow)
    })
    rect(0,894,W,110,vert(894,1000,'#08141800','#08141891'));
    g.translate(0,(1-amount)*26);
    let x=max(.063*W,C-830),u=min(W*.427,835),f=min(W*.083,148),y=336;
    txt('ROOM 05    /    LOST PROPERTY',x,y-f*.72-31,min(W*.017,23),'Mono',gold,'left');
    word('BENEATH',x,y,f,paper,'left',u*.555);
    word('OLD TRAFFORD',x,y+f*.83,f,paper,'left',u);
    const qy=y+f*.83+62;
    txt(ret?'“You left this here.”':'“You’re all right, love. He knows where I am.”',x,qy,min(W*.019,32),'Ital',paper,'left',u*1.09);
    txt('Jean',x,qy+61,56,'Hand',gold,'left');
   }
  })
 }
 function gate(){
  const f=S(.661,.763,p),y=1000-1000*f;
  if(p<=.74)shaft();else rect(0,0,W,1000,ink);
  group(()=>{g.beginPath();g.rect(0,y,W,1000-y);g.clip();g.translate(0,y*.46);desk()});
  if(p<=.74){const b=shaftGrip();grip(b.x,b.y,b.h,b.theta,1-.34*pow(sin((p-.385)*30),2),1)}
  if(p<.76){
   g.save();g.translate(0,y);
   rect(0,-214,W,214,vert(-214,0,'#060d0f','#182a29','#0e1a1c','#080f10'));
   scratch(0,-212,W,200,1400,335);for(let a=0;a<W;a+=275){bolt(a+76,-182,8);bolt(a+76,-62,8)}
   pipe(-20,-23,W+40,.51);
   rect(0,-216,W,8,'#96633b');rect(0,-208,W,5,'#271f1a');
   const z=min(.9,W/710);
   enamel('05','LOST PROPERTY','Please don’t ring the bell.',C,-119,0,z);
   g.restore();
  }
 }
 function frame(w,h,value,seconds,flags={}){
  g.resetTransform();baseScale=h/1000;g.scale(baseScale,baseScale);
  W=w/baseScale;C=W*.5;small=W<970;k=min(1,W/1200);p=sat(value);T=seconds;ret=!!flags.last;last=flags.last||0;
  g.imageSmoothingEnabled=true;g.lineCap='round';g.lineJoin='round';g.globalAlpha=1;g.fillStyle='#091a1b';g.fillRect(0,0,W,H);
  if(p<.196)bowl();else if(p<.387)chairs();else if(p<.661)under();else if(p<.763)gate();else desk();
  rect(0,0,W,143,vert(0,143,'#07111497','#06111500'));
  if(flags.film&&p<.05)layer(1-S(.003,.05,p),()=>{spac('THE CHRISTMAS NUMBER    /    NO. 01',C,894,18,2.5,gold)});
 }
 return {frame};
}
root.MittenStory={make,atTime,timeAt,keys:keyframes,art:['trafford','terrace','bank','shaft','office','hand','mitten']};
})(typeof window==='undefined'?globalThis:window);
