// A decorative, seeded illustration inspired by gravitational lensing.
// Draw only on layout changes. Coordinates below are in disk radii.
(() => {
  const canvas = document.getElementById('disk');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const tau = 2 * Math.PI;
  let seed, compact;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const scatter = () => random() + random() + random() - 1.5;

  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(12,34,89,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x-r, y-r, 2*r, 2*r);
  }

  // The far side arcs above and below the shadow. The near edge
  // crosses the foreground and gradually dissolves into dust.
  function band(side, t, x) {
    if (!side) return (0.15 + 0.46*t) * Math.sqrt(Math.max(0, 1-(x/(1.4+4*t))**2));
    const u = x / (1.04 + 0.50*t);
    const height = (side < 0 ? 1.01 + 0.62*t : 0.95 + 0.27*t);
    return side * (height / (1 + .72*u**2 + .64*u**4) ** 0.8 + t*0.09);
  }
  function threads(side) {
    const n = compact ? (side ? 240 : 400) : (side ? 670 : 1050);
    for (let i=0; i<n; i++) {
      const t = random()**1.6, x0 = (random() - .5)*9.5;
      const length = .25 + 4.5*random(), jitter = scatter()*.03;
      const xMin = Math.max(-1.4 - 4*t, x0-length/2);
      const xMax = Math.min(1.4 + 4*t, x0+length/2);
      if (xMin >= xMax) continue;
      ctx.strokeStyle = random() < .26 ? '#ffe1b6' : random() < .6 ? '#8ccaff' : '#437afa';
      ctx.lineWidth = (.002 + random()**4*.021) * (compact ? 2 : 1);
      ctx.globalAlpha = (.08 + random()*.60) * (1-.85*t);
      ctx.beginPath();
      for (let x=xMin; x<=xMax; x+=(compact ? .048 : .023)) {
        const y = band(side,t,x) + jitter + .004*Math.sin(x*11 + t*160) + scatter()*.003;
        ctx.lineTo(x,y);
      }
      ctx.stroke();
    }
    for (let i=0; i<(compact ? 3600 : 15000); i++) {
      const t = random(), x = (random()-.5)*(3+7*t);
      const y = band(side,t,x) + scatter()*(.048 + t*t*.25);
      ctx.globalAlpha = random()*.65;
      ctx.fillStyle = i%3 ? '#9abdff' : '#ffe2ba';
      const s = .003 + random()**4*.012;
      ctx.fillRect(x,y,s,s);
    }
    ctx.globalAlpha = 1;
  }
  function instrument(r) {
    ctx.save();
    ctx.lineWidth = .8;
    ctx.strokeStyle = 'rgba(172,206,255,.35)';
    ctx.beginPath();
    ctx.arc(0, 0, r*1.78, 0, tau);
    ctx.stroke();
    ctx.setLineDash([1, 5]);
    ctx.beginPath();
    ctx.arc(0, 0, r*2.24, 0, tau);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i=0; i<120; i++) {
      ctx.rotate(tau/120);
      const length = i%10===0 ? 10 : i%5===0 ? 6 : 2.5;
      ctx.fillStyle = i%10===0 ? '#c5dcffbe' : '#aacfff75';
      ctx.fillRect(r*1.78, -.45, length, .9);
    }
    ctx.rotate(-.46);
    ctx.beginPath();
    ctx.ellipse(0, 0, r*3.75, r*1.4, 0, 0, tau);
    ctx.stroke();
    for (const a of [2.26, 5.17]) {
      const x = r*3.75*Math.cos(a), y = r*1.4*Math.sin(a);
      glow(x,y,10,'#80bdff');
      ctx.fillStyle='#fff';
      ctx.beginPath();
      ctx.arc(x,y,2.1,0,tau);
      ctx.fill();
    }
    ctx.restore();
  }

  function draw() {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if (!w || !h) return;
    compact = w < 760;
    const scale=Math.min(devicePixelRatio || 1, compact ? 1.75 : 2);
    canvas.width = w*scale;
    canvas.height = h*scale;
    seed=431;
    ctx.scale(scale,scale);
    const cx = compact ? w*.768 : w*.5 + Math.min(w*.282, 355);
    const cy = compact ? 85 : h*.512;
    const r = compact ? Math.min(w*.139,63) : Math.min(h*.237, w*.071);
    glow(cx,cy,5*r,'#234a96');
    for(let i=0; i<w*h/215; i++) {
      const x=random()*w, y=random()*h, size=random()**6*1.24+.38;
      ctx.globalAlpha=random()*.82+.16;
      ctx.fillStyle=i%8 ? '#deeeff' : '#ffdbad';
      ctx.fillRect(x,y,size,size);
      if (i%109===0) {
        glow(x,y,9,'#679eff');
        ctx.fillStyle='#fff';
        ctx.fillRect(x-.4,y-4,.8,8);
        ctx.fillRect(x-4,y-.4,8,.8);
      }
    }
    ctx.globalAlpha=1;
    ctx.translate(cx,cy);
    // Fine instrument markings frame the illustration without implying observed data.
    instrument(r);
    ctx.rotate(-.245);
    ctx.scale(r,r);
    ctx.globalCompositeOperation='lighter';
    glow(0,0,1.98,'#3073ec');
    ctx.save();
    ctx.scale(1,.13);
    glow(0,0,4.6,'#4480dc');
    ctx.restore();
    threads(-1);
    threads(1);
    ctx.globalCompositeOperation='source-over';
    ctx.beginPath();
    ctx.arc(0,0,.94,0,tau);
    ctx.fillStyle='#030817';
    ctx.fill();
    ctx.shadowColor='#78bfff';
    ctx.shadowBlur=scale*r*.07;
    ctx.strokeStyle='#b6deff';
    ctx.lineWidth=.013;
    ctx.stroke();
    ctx.shadowBlur=0;
    ctx.globalCompositeOperation='lighter';
    threads(0);
    glow(-1.1,.1,.73,'#ffa567');
    glow(-1.1,.1,.32,'#ffdab2');
  }
  let frame;
  const redraw = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  };
  if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(canvas);
  else draw();
})();
