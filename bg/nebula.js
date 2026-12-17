// «سديم بنفسجي»: thick purple and blue clouds of a nebula with touches of red and teal, star clusters, coloured stars;
// flying very slowly into it (owner's reference clip 8 Dec, our own drawing)
BG.add('nebula', (A) => {
  const { ctx } = A;
  let cloud, stars, tw = [], bright = [];
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const size = () => {
    const { W, H, U } = A, r = A.rng(131), n1 = A.noise(132), n2 = A.noise(133), n3 = A.noise(134), tw0 = 300, th0 = Math.round(300 * H / W), k = 2.6;
    cloud = A.tex(tw0, th0, (x, y) => {
      const X = x * k, Y = y * k * th0 / tw0, d = n1(X, Y), c = n2(X + 7, Y + 3), e = n3(X * 1.4 + 2, Y * 1.4);
      const den = sm(0.26, 0.68, d), hi = sm(0.5, 0.8, d);
      let R = 70 + 90 * c, G = 30 + 40 * hi, B = 210 + 45 * (1 - c);
      const red = sm(0.6, 0.78, e) * (1 - hi), teal = sm(0.62, 0.8, 1 - e) * 0.6;
      R += 140 * red; G += 20 * red + 90 * teal; B -= 90 * red - 20 * teal;
      const v = 0.35 + den * 1.0 + hi * 0.7;
      return [Math.min(255, R * v), Math.min(255, G * v), Math.min(255, B * v), 255 * Math.min(1, 0.15 + den * 1.1)];
    });
    stars = A.layer((g) => {
      A.stars(g, A.count(900), 135, H);
      // a cluster of fine stars near the middle
      for (let i = 0; i < A.count(700); i++) { const a = r() * 6.3, d = Math.pow(r(), 1.6) * Math.min(W, H) * 0.45; g.globalAlpha = 0.3 + r() * 0.6; g.fillStyle = r() < 0.2 ? '#ffd6f0' : '#fff'; g.fillRect(W * 0.55 + Math.cos(a) * d, H * 0.45 + Math.sin(a) * d * 1.2, (1 + r() * 1.4) * U, (1 + r() * 1.4) * U); }
      g.globalAlpha = 1;
    });
    tw = A.twinkles(A.count(80), 136, H);
    bright = [['255,240,90', 0.42, 0.36], ['255,40,80', 0.7, 0.38], ['90,140,255', 0.48, 0.46], ['255,255,255', 0.66, 0.55]].map(([c, x, y]) => [c, x * W, y * H, (3 + r() * 2) * U, r() * 6.3]);
  };
  const draw = (t) => {
    const { W, H } = A;
    ctx.fillStyle = '#04020c'; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high';
    A.zoomLoop(cloud, t, 0.012, 0.5, 0.95);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.85 + 0.15 * Math.sin(t * 0.3); A.show(stars); ctx.globalAlpha = 1;
    for (const [c, x, y, s, ph] of bright) {
      const k = 0.75 + 0.25 * Math.sin(t * 1.6 + ph), R = s * 7 * k, g = ctx.createRadialGradient(x, y, 0, x, y, R);
      g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.15, `rgba(${c},.8)`); g.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = g; ctx.fillRect(x - R, y - R, R * 2, R * 2);
    }
    ctx.globalCompositeOperation = 'source-over'; A.drawTwinkles(tw, t);
  };
  return { size, draw };
});
