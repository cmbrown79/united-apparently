/* Optional, self-contained sound for Finn's fall. Only toggle() can open audio. */
(() => {
  'use strict';
  const marks = [.285, .456, .568, .644, .845, .928];
  let ctx, master, terraces, ceiling, air, voice, sleep;
  let enabled = false, pos = 0, spent = 0, lastHit = -1, lastMix = -1;
  const smooth = (a,b,x) => {
    const t = Math.max(0, Math.min(1, (x-a)/(b-a)));
    return t*t*(3-2*t);
  };
  const gain = (volume, out) => {
    const g = ctx.createGain();
    g.gain.value = volume;
    g.connect(out);
    return g;
  };
  function band(source, out, hz, q, level) {
    const b = ctx.createBiquadFilter();
    b.type = 'bandpass';
    b.frequency.value = hz;
    b.Q.value = q;
    source.connect(b);
    b.connect(gain(level,out));
  }
  function room() {
    master = gain(0,ctx.destination);
    terraces = gain(0,master);
    air = gain(0,master);
    ceiling = ctx.createBiquadFilter();
    ceiling.type = 'lowpass';
    ceiling.Q.value = -.8;
    ceiling.connect(terraces);

    // Uncorrelated stereo air through broad vocal formants. Each layer has
    // its own irregular swell, so the roar doesn't pulse in unison.
    for(const [hz,q,level,duration,out] of [
      [355,1.15,.22,8.13,ceiling], [765,1.8,.17,10.79,ceiling],
      [1420,1.3,.072,7.71,ceiling], [147,1.0,.119,6.41,air]
    ]) {
      const rate = 16000;
      const b = ctx.createBuffer(2,Math.round(duration*rate),rate);
      for(let channel=0;channel<2;channel++) {
        const a = b.getChannelData(channel);
        let volume = .73;
        for(let i=0;i<a.length;) {
          const n = Math.floor((.09+.58*Math.random())*rate);
          const delta = (.39+.6*Math.random()-volume)/n;
          for(let j=0;j<n && i<a.length;j++) {
            volume += delta;
            a[i++] = (Math.random()*2-1)*volume;
          }
        }
      }
      const src = ctx.createBufferSource();
      src.buffer = b;
      src.loop = true;
      band(src,out,hz,q,level);
      src.start();
    }
  }
  function mix(p, snap = false) {
    if(!snap && Math.abs(p-lastMix)<.0004) return;
    lastMix = p;
    const time = ctx.currentTime;
    const buried = smooth(.29,.42,p), office = smooth(.62,.77,p);
    const rest = 1-smooth(.86,.97,p);
    const set = (param,v) => {
      if(snap) param.setValueAtTime(v,time);
      else param.setTargetAtTime(v,time,.061);
    };
    set(ceiling.frequency, 184+(2850+1250*smooth(0,.2,p))*(1-buried));
    set(terraces.gain, (.74+.23*smooth(.04,.21,p))*(1-.93*buried)*(1-office));
    set(air.gain, (.28+.47*buried-.56*office)*rest);
  }
  function hush() {
    if(!voice) return;
    const t = ctx.currentTime;
    voice.gain.gain.setTargetAtTime(0,t,.006);
    voice.src.stop(t+.035);
    voice = null;
  }
  // Render each brief physical event into one mono buffer. A damped impact
  // excites several non-harmonic resonances, followed by a much softer echo.
  function hit(k) {
    const rate = ctx.sampleRate, b = ctx.createBuffer(1,Math.ceil(.63*rate),rate);
    const a = b.getChannelData(0);
    function tick(start,level,decay,hz=0,sweep=0) {
      const offset = Math.floor(start*rate), length = Math.min(a.length-offset,Math.ceil(7*decay*rate));
      let brown = 0;
      for(let j=0;j<length;j++) {
        const t = j/rate;
        const v = hz ? Math.sin(2*Math.PI*t*(hz+.5*sweep*t)) :
          (brown = .62*brown + .38*(Math.random()*2-1));
        a[offset+j] += v*level*Math.exp(-t/decay)*Math.min(1,t*3600);
      }
    }
    if(k===6){
      tick(0,.093,.008); tick(.002,.125,.148,1336);
      tick(.003,.053,.116,2123);tick(.004,.016,.089,3482);
    } else if(k===0) {                           // Folding seat, then the hard stop
      tick(0,.055,.039,820,3100); tick(.009,.10,.025);
      tick(.071,.24,.019); tick(.071,.113,.046,158,-560);
      tick(.074,.068,.024,446); tick(.113,.06,.014);
    } else if(k===2) {                    // An old pipe taking up the strain
      tick(0,.15,.013); tick(0,.056,.106,427);
      tick(.002,.026,.081,1063); tick(.005,.013,.067,1798);
    } else if(k===1 || k===3) {           // Drops in the service shaft
      tick(0,.044,.008); tick(.003,.053,.024,k===1?870:718,11200);
      tick(.005,.017,.013,1732,18000);
    } else if(k===4) {                    // Soft wool on wood
      tick(0,.11,.020,127,-580); tick(0,.085,.021); tick(.027,.037,.043);
    } else {                              // The spring and clasp of a safety pin
      tick(0,.12,.006); tick(0,.043,.010,2610);
      tick(.051,.28,.005); tick(.051,.072,.011,3710);
      tick(.052,.031,.023,1869); tick(.058,.095,.004);
    }
    const delay = Math.round(rate*(k>0 && k<4 ? .086 : .027));
    for(let j=delay;j<a.length;j++) a[j] += a[j-delay]*(k>0 && k<4 ? .24 : .084);
    hush();
    const src = ctx.createBufferSource(), v = {src, gain:gain(1,master)};
    src.buffer = b;
    src.connect(v.gain);
    src.onended = () => { v.gain.disconnect(); if(voice===v) voice = null; };
    voice = v;
    src.start();
  }
  function update(value) {
    if(!Number.isFinite(value)) return;
    const old = pos;
    pos = Math.min(1,Math.max(0,value));
    if(pos<.1) spent = 0;
    if(!enabled) return;
    mix(pos);
    if(Math.abs(pos-old)>.075) { hush(); return; }
    if(old>=pos || ctx.state!=='running') return;
    for(let k=0;k<marks.length;k++) {
      if(old>=marks[k] || pos<marks[k] || (spent & (1<<k))) continue;
      spent |= 1<<k;
      if(ctx.currentTime-lastHit<.115) continue;
      lastHit = ctx.currentTime;
      hit(k);
    }
  }
  function mute() {
    enabled = false;
    if(!master) return false;
    hush();
    master.gain.setTargetAtTime(0,ctx.currentTime,.008);
    clearTimeout(sleep);
    sleep = setTimeout(() => {
      if(!enabled && ctx.state==='running') ctx.suspend().catch(()=>{});
    },110);
    return false;
  }
  function toggle() {
    if(enabled) return mute();
    const Audio = window.AudioContext || window.webkitAudioContext;
    if(!Audio) return false;
    clearTimeout(sleep);
    try {
      if(!ctx || ctx.state==='closed') {
        ctx = new Audio();
        room();
      }
      enabled = true;
      ctx.resume().catch(mute);
      mix(pos,true);
      master.gain.setTargetAtTime(.84,ctx.currentTime,.026);
      return true;
    } catch (_) {
      if(ctx) ctx.close().catch(()=>{});
      ctx = master = null;
      enabled = false;
      return false;
    }
  }
  window.foley = {toggle, update, mute, ring(){if(enabled)hit(6)}, get enabled(){return enabled;}};
})();
