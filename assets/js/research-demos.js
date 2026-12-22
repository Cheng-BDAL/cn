// Illustrative data only. Each comparison holds the input fixed.
(() => {
  const page = document.querySelector('.research-page');
  if (!page) return;
  // Keep native fragment navigation for the CSS :target view switch.
  page.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => event.stopImmediatePropagation(), true);
  });
  const t = (zh, en) => page.lang === 'en' ? en : zh;
  const teal = '#137674', red = '#a02d42', ink = '#374755';
  const range = n => Array.from({length: n}, (_, i) => i);
  const label = (x, y, str, color = ink, size = 14, anchor = 'middle') =>
    `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}">${str}</text>`;
  const dot = (x, y, r, color) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
  const line = (x, y, u, v, color, attrs = '') =>
    `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${color}" ${attrs}/>`;

  // One-dimensional optimal transport pairs equal quantiles.
  function distributional(showMatch) {
    const bell = (x, m, s) => Math.exp(-0.5 * ((x - m) / s) ** 2) / s;
    const minutes = range(241).map(i => i / 4);
    const a = minutes.map(x => bell(x, 30, 5));
    const b = minutes.map(x => (bell(x, 16, 3) + bell(x, 44, 3)) / 2);
    const x = i => 18 + i * 1.1;
    function quantile(density, q) {
      let remaining = q * density.reduce((sum, val) => sum + val, 0);
      return x(density.findIndex(val => (remaining -= val) <= 0));
    }
    function curve(density, base, color) {
      const path = density.map((v,i) => x(i).toFixed(1) + ',' + (base - 225*v).toFixed(2)).join(' ');
      return `<polyline points="${path}" fill="${color}" fill-opacity=".2" stroke="${color}" stroke-width="2.2"/>`;
    }
    let art = line(150, 7, 150, 143, '#97a5ac', 'stroke-dasharray="3 3"');
    if (showMatch) {
      for (const i of range(24)) {
        const q = (i + .5) / 24, from = quantile(a, q), to = quantile(b, q);
        art += line(from, 57, to, 97, teal, 'opacity=".55" stroke-width="1.3"');
        art += dot(from, 57, 1.7, red) + dot(to, 97, 1.7, teal);
      }
    }
    art += curve(a, 55, red) + curve(b, 139, teal);
    art += label(25, 29, t('甲组','A'), red, 15, 'start') + label(25, 95, t('乙组','B'), teal, 15, 'start');
    for (const n of [10, 30, 50]) art += label(x(n*4), 157, n + t(' 分钟',' min'), ink, 13);
    const note = showMatch ? t('按通勤时间排序，连接相同分位数','Lines connect matching quantiles')
      : t('甲组集中在半小时，乙组有两个高峰','Same mean, one peak vs. two');
    return [art + label(150, 182, note), note];
  }

  function subsampling(spread) {
    // A seeded sample makes repeated switches directly comparable.
    let seed = 73;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const points = range(256).map(() => [random()*4, random()*4]);
    const cell = ([x,y]) => Math.floor(x) + 4*Math.floor(y);
    const distance = ([x,y]) => (x%1-.5)**2 + (y%1-.5)**2;
    const chosen = spread ? range(16).map(i =>
      points.filter(p => cell(p) === i).sort((a,b) => distance(a)-distance(b))[0])
      : points.slice(0,16);
    const count = new Set(chosen.map(cell)).size;
    let art = '';
    for (const i of range(5)) {
      art += line(18+66*i, 10, 18+66*i, 158, '#d7dfe1');
      art += line(18, 10+37*i, 282, 10+37*i, '#d7dfe1');
    }
    const mark = ([x,y], r, color) => dot((18+66*x).toFixed(1),(10+37*y).toFixed(1),r,color);
    for (const p of points) art += mark(p, 1.85, '#adbdc6');
    for (const p of chosen) art += mark(p, 6, 'white') + mark(p, 4.6, red);
    const note = t(`16 个点覆盖了 ${count} 个格子`,`16 points cover ${count} of 16 cells`);
    return [art + label(150, 182, note), note];
  }

  function learning(diverse) {
    const words = t(['笑声','欢笑声','嬉笑声','雷声','脚步声'], ['laughter','chuckles','giggles','thunder','footsteps']);
    const probabilities = [30, 27, 23, 12, 8];
    const chosen = diverse ? [0,3,4] : [0,1,2];
    let art = label(150, 23, t('窗外传来一阵 ____','I heard ____ outside.'), ink, 16);
    words.forEach((word,i) => {
      const y = 44 + i*25;
      const selected = chosen.includes(i);
      const color = selected ? teal : '#bfccd1';
      art += label(83,y+5,word,selected ? teal : '#596572',14,'end');
      art += `<rect x="94" y="${y-6}" width="${4.35*probabilities[i]}" height="12" rx="3" fill="${color}"/>`;
      art += label(265,y+5,probabilities[i]+'%',ink,14,'end');
      if (selected) art += label(281,y+5,'✓',teal,17);
    });
    const note = diverse ? t('保留三种不同的声音','Three different sounds') : t('三个候选词都在描述笑声','Three words for laughter');
    return [art + label(150, 182, note), note + ' · ' + chosen.map(i => words[i]).join(', ')];
  }

  const charts = {distributional, subsampling, learning};
  page.querySelectorAll('[data-demo]').forEach(card => {
    const container = card.querySelector('.demo-chart');
    const controls = card.querySelector('.demo-controls');
    const buttons = controls.querySelectorAll('button');
    const render = index => {
      const [graphic, description] = charts[card.dataset.demo](index === 1);
      container.innerHTML = `<svg viewBox="0 0 300 194" aria-hidden="true">${graphic}</svg>`;
      container.setAttribute('aria-label', description);
      buttons.forEach((btn,i) => btn.setAttribute('aria-pressed', String(i === index)));
    };
    buttons.forEach((btn,i) => btn.addEventListener('click', () => render(i)));
    render(card.dataset.demo === 'distributional' ? 0 : 1);
    controls.hidden = false;
  });
})();
