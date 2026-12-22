// The three examples use a shared clock, with no animation work off screen.
(() => {
  const page = document.querySelector('.research-page');
  if (!page) return;
  // The site's smooth-scroll plugin suppresses hashes needed by :target.
  page.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => event.stopImmediatePropagation(), true);
  });

  const t = (zh, en) => page.lang === 'en' ? en : zh;
  const teal = '#107572', red = '#a02d42', ink = '#374755';
  const array = (n, fn) => Array.from({length: n}, (_,i) => fn(i));
  const random = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ramp = (time,start,end) => {
    const u = Math.max(0, Math.min(1,(time-start)/(end-start)));
    return u*u*(3-2*u);
  };
  function label(ctx, text, x, y, size=14, color=ink, weight=500, align='center') {
    ctx.font = weight + ' ' + size + 'px system-ui, "Microsoft YaHei", sans-serif';
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
  }
  function circle(ctx,x,y,r,color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }

  // Entropic optimal transport on two uniformly sampled RGB palettes.
  // The barycentric displacement is extended to nearby colors, not coordinates.
  function colorMap(source, target) {
    const n = 160, rand = random(37);
    function palette(data) {
      return array(n, () => {
        const k = Math.floor(rand()*data.length/4)*4;
        return [data[k],data[k+1],data[k+2]];
      });
    }
    const a = palette(source), b = palette(target);
    const squared = (x,y) => (x[0]-y[0])**2+(x[1]-y[1])**2+(x[2]-y[2])**2;
    const kernel = a.map(x => b.map(y => Math.exp(-squared(x,y)/1050)));
    const scale = new Float64Array(n).fill(1), norm = new Float64Array(n);
    for (let k=0;k<80;k++) {
      norm.fill(0);
      for (const row of kernel) {
        let sum = 0;
        for (let j=0;j<n;j++) sum += row[j]*scale[j];
        for (let j=0;j<n;j++) norm[j] += row[j]/sum;
      }
      for (let j=0;j<n;j++) scale[j] = 1/norm[j];
    }
    const shift = kernel.map((row,i) => {
      const v = [0,0,0];
      let mass = 0;
      for (let j=0;j<n;j++) {
        const w = row[j]*scale[j];
        mass += w;
        for (let c=0;c<3;c++) v[c] += w*b[j][c];
      }
      return v.map((v,c) => v/mass-a[i][c]);
    });
    const cache = new Map(), output = source.slice();
    for (let k=0;k<source.length;k+=4) {
      const key = (source[k]>>3)*1024 + (source[k+1]>>3)*32 + (source[k+2]>>3);
      if (!cache.has(key)) {
        const x = [source[k],source[k+1],source[k+2]].map(v => (v>>3)*8+4);
        const v = [0,0,0];
        let mass = 0;
        for (let j=0;j<n;j++) {
          const w = 1/(256+squared(a[j],x))**2;
          mass += w;
          for (let c=0;c<3;c++) v[c] += w*shift[j][c];
        }
        cache.set(key,v.map(s => s/mass));
      }
      const delta = cache.get(key);
      for (let c=0;c<3;c++) output[k+c] += delta[c];
    }
    return output;
  }

  function forest(ctx) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    const tmp = document.createElement('canvas');
    tmp.width = 418;
    tmp.height = 244;
    const g = tmp.getContext('2d', {willReadFrequently:true});
    let frame, source, target, last, swatches;
    img.onload = () => {
      // Original figure panels: spring reference on the left, autumn input in the middle.
      g.drawImage(img,28,61,438,244,0,0,418,244);
      const spring = g.getImageData(0,0,418,244).data;
      g.drawImage(img,481,61,418,244,0,0,418,244);
      frame = g.getImageData(0,0,418,244);
      source = frame.data.slice();
      target = colorMap(source,spring);
      // Each swatch follows the same pixel group throughout the interpolation.
      const samples = array(1536,i=>4*Math.floor(i*source.length/(4*1536)));
      const light = k => source[k]*.3+source[k+1]*.6+source[k+2]*.1;
      samples.sort((a,b)=>light(a)-light(b));
      swatches = array(12,i=>samples.slice(128*i,128*(i+1)));
      refresh();
    };
    img.onerror = () => label(ctx,t('森林示例暂时无法加载','Forest example unavailable'),150,105);
    img.src = 'https://cheng-bdal.github.io/images/forest-color-example.webp';
    function paint(time) {
      if (!frame) return;
      const p = ramp(time,1.2,5.9)-ramp(time,8,10);
      if (p===last) return;
      last=p;
      for (let i=0;i<source.length;i++) frame.data[i]=source[i]+p*(target[i]-source[i]);
      g.putImageData(frame,0,0);
      ctx.clearRect(0,0,300,200);
      ctx.drawImage(tmp,0,0,300,168);
      ctx.fillStyle = 'white';
      ctx.fillRect(221,8,71,41);
      ctx.drawImage(img,28,61,438,244,223,10,67,37);
      ctx.fillStyle = 'rgba(12,27,31,.77)';
      ctx.fillRect(221,49,71,20);
      label(ctx,t('春林参考','Reference'),256,63,12,'white');
      label(ctx,t('秋色','Autumn'),8,189,13,'#965321',600,'left');
      label(ctx,t('春色','Spring'),292,189,13,teal,600,'right');
      swatches.forEach((group,j)=>{
        const rgb=array(3,c=>Math.round(group.reduce((sum,k)=>sum+frame.data[k+c],0)/group.length));
        ctx.fillStyle='rgb('+rgb.join(',')+')';
        ctx.fillRect(66+14*j,175,13,13);
      });
      ctx.fillStyle='#d1d9d9';
      ctx.fillRect(66,191,167,2);
      ctx.fillStyle=teal;
      ctx.fillRect(66,191,167*p,2);
    }
    return paint;
  }

  // Both samplers get exactly the same simulated point cloud and budget.
  function tree(ctx) {
    const rand = random(145);
    const points = [];
    function branch(x,y,angle,length,depth) {
      const steps = Math.ceil(length*1.6);
      for(let i=0;i<steps;i++) {
        angle += (rand()-.5)*.11 - angle*.005;
        x += Math.sin(angle)*length/steps;
        y -= Math.cos(angle)*length/steps;
        const thickness = .45+depth*.33;
        for(let j=0;j<=depth;j++)
          points.push([x+(rand()-.5)*thickness,y+(rand()-.5)*thickness]);
      }
      if (!depth) return;
      for(const side of [-1,1])
        branch(x,y,angle+side*(.29+rand()*.55),length*(.62+rand()*.22),depth-1);
    }
    branch(0,0,0,41,6);
    branch(0,-21,-1,28,4);
    branch(0,-27,1.05,27,4);
    const bounds = [0,1].map(c => {
      const values = points.map(p => p[c]);
      return [Math.min(...values),Math.max(...values)];
    });
    for(const point of points) {
      point[0] = 9+132*(point[0]-bounds[0][0])/(bounds[0][1]-bounds[0][0]);
      point[1] = 29+127*(point[1]-bounds[1][0])/(bounds[1][1]-bounds[1][0]);
    }
    const pool = points.slice();
    const sample = array(96,()=>pool.splice(Math.floor(rand()*pool.length),1)[0]);
    const distances = new Float64Array(points.length).fill(Infinity);
    const spread = [sample[0]];
    while (spread.length<sample.length) {
      const [x,y] = spread[spread.length-1];
      let far = 0;
      points.forEach(([u,v],i) => {
        distances[i] = Math.min(distances[i],(x-u)**2+(y-v)**2);
        if (distances[i]>distances[far]) far=i;
      });
      spread.push(points[far]);
    }
    const original = document.createElement('canvas');
    original.width=300;
    original.height=400;
    const g = original.getContext('2d');
    g.scale(2,2);
    for(const [x,y] of points) circle(g,x,y,.95,'#688593');
    let last;
    return time => {
      const count = Math.round(96*ramp(time,1,5.1));
      const opacity = 1-.81*ramp(time,.8,2.5)+.81*ramp(time,9,10);
      const key = count+'-'+opacity;
      if (last===key) return;
      last=key;
      ctx.clearRect(0,0,300,200);
      ctx.fillStyle='#dce4e5';
      ctx.fillRect(149,10,1,150);
      [sample,spread].forEach((set,i)=>{
        const color = i ? teal : red;
        label(ctx,i?t('最远点抽样','Farthest point'):t('随机抽样','Random'),75+150*i,19,14,color,600);
        ctx.globalAlpha=opacity;
        ctx.drawImage(original,150*i,0,150,200);
        ctx.globalAlpha=1-ramp(time,9,10);
        for(let j=0;j<count;j++) circle(ctx,set[j][0]+150*i,set[j][1],2.05,color);
        ctx.globalAlpha=1;
      });
      label(ctx,count && time<9 ? t(`每棵树保留 ${count} 个点`,`${count} points per tree`):t('同一棵树的完整点云','Same original point cloud'),150,187);
    };
  }

  function words(ctx) {
    const words = t(['笑声','欢笑声','嬉笑声','雷声','脚步声'],['laughter','chuckles','giggles','thunder','footsteps']);
    const scores = [30,27,23,12,8];
    return time => {
      const a = ramp(time,2.5,3.45)-ramp(time,9.25,10);
      const b = ramp(time,4.25,5.2)-ramp(time,8.5,9.25);
      ctx.clearRect(0,0,300,200);
      label(ctx,t('窗外传来一阵 ____','I heard ____ outside.'),150,24,16,ink,600);
      const chosen = [1,1-b,1-a,a,b];
      words.forEach((word,i)=>{
        const y=46+25*i;
        label(ctx,word,83,y+5,14,chosen[i]>.5?teal:ink,500,'right');
        ctx.fillStyle='#ccd7db';
        ctx.fillRect(94,y-6,4.35*scores[i],12);
        ctx.fillStyle=teal;
        ctx.fillRect(94,y-6,4.35*scores[i]*chosen[i],12);
        label(ctx,scores[i]+'%',265,y+5,14,ink,500,'right');
      });
      chosen.forEach((value,j)=>{
        ctx.globalAlpha=value;
        label(ctx,'✓',282,52+25*j,17,teal,700);
      });
      ctx.globalAlpha=1;
      const caption = b===1 ? t('兼顾多样性，保留三种声音','Diversity gives three sounds')
        : a>0 ? t('逐步替换意思相近的词','Replacing similar words')
        : t('概率最高的三个词都指笑声','Top three all mean laughter');
      label(ctx,caption,150,187);
    };
  }

  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const control = page.querySelector('.motion-control');
  let paused = preference.matches, elapsed = paused ? 7 : 0, previous = 0, request;
  const makers = {distributional:forest,subsampling:tree,learning:words};
  const charts = Array.from(page.querySelectorAll('[data-demo]'),card=>{
    const canvas = document.createElement('canvas');
    canvas.width=600;
    canvas.height=400;
    const ctx=canvas.getContext('2d');
    ctx.scale(2,2);
    card.querySelector('.demo-chart').append(canvas);
    return makers[card.dataset.demo](ctx);
  });
  let visible=true;
  function draw() { for(const render of charts) render(elapsed%10); }
  function tick(now) {
    if (!previous || now-previous>=40) {
      if (previous) elapsed += Math.min(100,now-previous)/1000;
      previous=now;
      draw();
    }
    request = requestAnimationFrame(tick);
  }
  function refresh(){
    cancelAnimationFrame(request);
    previous=0;
    draw();
    control.textContent = paused ? t('播放动画','Play animations') : t('暂停动画','Pause animations');
    if(!paused && visible && !document.hidden) request=requestAnimationFrame(tick);
  }
  control.hidden=false;
  control.addEventListener('click',()=>{ paused=!paused; refresh(); });
  preference.addEventListener('change',()=>{ paused=preference.matches; if(paused) elapsed=7; refresh(); });
  document.addEventListener('visibilitychange',refresh);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh();}).observe(page.querySelector('.research-map'));
  refresh();
})();
