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

  // The fixed transport and swatch endpoints are built by tools/build-forest-demo.cjs.
  function forest(ctx) {
    const img = new Image();
    let ready = false, last;
    img.onload = () => { ready = true; refresh(); };
    img.onerror = () => label(ctx,t('森林示例暂时无法加载','Forest example unavailable'),150,105);
    img.src = 'https://cheng-bdal.github.io/images/forest-ot-v1.webp';
    return time => {
      if (!ready) return;
      const p = ramp(time,1.2,5.9)-ramp(time,8,10);
      if (p===last) return;
      last=p;
      ctx.clearRect(0,0,300,200);
      // Source-over blending of opaque frames interpolates their RGB values.
      for (let i=0;i<2;i++) {
        ctx.globalAlpha = i ? p : 1;
        ctx.drawImage(img,418*i,0,418,244,0,0,300,168);
        for(let j=0;j<12;j++)
          ctx.drawImage(img,148+24*j,256+i*32,16,16,66+14*j,175,13,13);
      }
      ctx.globalAlpha=1;
      ctx.fillStyle = 'white';
      ctx.fillRect(221,8,71,41);
      ctx.drawImage(img,0,246,134,74,223,10,67,37);
      ctx.fillStyle = 'rgba(12,27,31,.77)';
      ctx.fillRect(221,49,71,20);
      label(ctx,t('春林参考','Reference'),256,63,12,'white');
      label(ctx,t('秋色','Autumn'),8,189,13,'#965321',600,'left');
      label(ctx,t('春色','Spring'),292,189,13,teal,600,'right');
      ctx.fillStyle='#d1d9d9';
      ctx.fillRect(66,191,167,2);
      ctx.fillStyle=teal;
      ctx.fillRect(66,191,167*p,2);
    };
  }

  // Both fits use the same smoother. Selection uses time only, never the response.
  function curves(ctx) {
    const rand = random(145);
    const size = 16;
    const bell = z => Math.exp(-.5*z*z);
    const data = array(480, () => {
      const hour = rand()*24;
      const load = 18 + 31*bell((hour-8)/1.25) + 12*bell((hour-13)/3)
        + 43*bell((hour-19)/1.45) + 5*(rand()+rand()-1);
      return {hour,load};
    }).sort((a,b)=>a.hour-b.hour);

    // The 1D squared-cost OT solution splits the empirical time distribution
    // into equal masses. Choose the observed time nearest each mass's mean.
    const stride = data.length/size;
    const representative = array(size,i=>{
      const block = data.slice(i*stride,(i+1)*stride);
      const mean = block.reduce((s,p)=>s+p.hour,0)/stride;
      return block.reduce((a,b)=>Math.abs(a.hour-mean)<=Math.abs(b.hour-mean)?a:b);
    });
    const hours = array(145,i=>i/6);
    const fit = sample => hours.map(h=>{
      let sum=0, mass=0;
      for(const point of sample) {
        const w=bell((point.hour-h)/.65);
        sum+=w*point.load;
        mass+=w;
      }
      return sum/mass;
    });
    const full=fit(data);
    function evaluate(sample) {
      const values=fit(sample);
      const error=values.reduce((s,v,i)=>s+Math.abs(v-full[i]),0)/hours.length;
      return {sample,values,error};
    }
    // Display the median-error random draw, not a worst-case draw.
    const trials = array(101,()=>{
      const pool=data.slice();
      const sample=array(size,()=>pool.splice(Math.floor(rand()*pool.length),1)[0]);
      return evaluate(sample.sort((a,b)=>a.hour-b.hour));
    }).sort((a,b)=>a.error-b.error);
    const examples=[trials[50],evaluate(representative)];
    const x = hour => 11+hour*278/24;
    function path(values,y,n,color,width) {
      ctx.beginPath();
      for(let i=0;i<=n;i++) ctx.lineTo(x(hours[i]),y(values[i]));
      ctx.strokeStyle=color;
      ctx.lineJoin='round';
      ctx.lineWidth=width;
      ctx.stroke();
    }
    let last;
    return time=>{
      const count=Math.round(size*ramp(time,.75,3.4));
      const n=Math.round((hours.length-1)*ramp(time,3,6));
      const alpha=1-ramp(time,9,10);
      const key=count+'-'+n+'-'+alpha;
      if(key===last) return;
      last=key;
      ctx.clearRect(0,0,300,200);
      examples.forEach(({sample,values,error},index)=>{
        const color=index?teal:red, top=85*index;
        const y=v=>top+79-(v-12)*1.01;
        label(ctx,index?t('代表性子抽样','Representative'):t('随机抽样','Random'),10,top+16,14,color,650,'left');
        ctx.fillStyle='#dae3e4';
        ctx.fillRect(10,top+79,280,1);
        for(const h of [6,12,18])ctx.fillRect(x(h),top+23,.8,56);
        ctx.setLineDash([4,2.5]);
        path(full,y,hours.length-1,'#536276',1.8);
        ctx.setLineDash([]);
        ctx.globalAlpha=alpha;
        for(let j=0;j<count;j++){
          const p=sample[j];
          circle(ctx,x(p.hour),y(p.load),2.45,color);
        }
        if(n>0) {
          ctx.beginPath();
          for(let i=0;i<=n;i++) ctx.lineTo(x(hours[i]),y(full[i]));
          for(let i=n;i>=0;i--) ctx.lineTo(x(hours[i]),y(values[i]));
          ctx.fillStyle=index?'#10757226':'#a02d422e';
          ctx.fill();
          path(values,y,n,color,2.3);
          if(n<hours.length-1) circle(ctx,x(hours[n]),y(values[n]),3,color);
        }
        if(n===hours.length-1) {
          label(ctx,t('平均绝对误差 ','MAE ')+error.toFixed(1)+' kW',290,top+16,13,color,600,'right');
        }
        ctx.globalAlpha=1;
      });
      for(const h of [0,6,12,18,24]) label(ctx,h,x(h),177,11);
      label(ctx,t('虚线为全量拟合，实线为 16 点拟合','Dashed = all 480 readings   ·   Solid = 16'),150,195,12);
    };
  }


  function words(ctx) {
    const words = t(['笑声','欢笑声','嬉笑声','雷声','脚步声'],['laughter','chuckles','giggles','thunder','footsteps']);
    const scores = [30,27,23,12,8];
    let lastA, lastB;
    return time => {
      const a = ramp(time,2.5,3.45)-ramp(time,9.25,10);
      const b = ramp(time,4.25,5.2)-ramp(time,8.5,9.25);
      if (a===lastA && b===lastB) return;
      lastA=a; lastB=b;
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
  let elapsed = preference.matches ? 7 : 0, previous = 0, request;
  const makers = {distributional:forest,subsampling:curves,learning:words};
  const charts = Array.from(page.querySelectorAll('[data-demo]'),card=>{
    const canvas = document.createElement('canvas');
    canvas.width=600;
    canvas.height=400;
    const ctx=canvas.getContext('2d');
    ctx.scale(2,2);
    card.querySelector('.demo-chart').append(canvas);
    return {canvas,render:makers[card.dataset.demo](ctx)};
  });
  const active = new Set();
  function draw() { for(const {canvas,render} of charts) if(active.has(canvas)) render(elapsed%10); }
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
    if(!preference.matches && active.size && !document.hidden) request=requestAnimationFrame(tick);
  }
  preference.addEventListener('change',()=>{ if(preference.matches) elapsed=7; refresh(); });
  document.addEventListener('visibilitychange',refresh);
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(entry.isIntersecting) active.add(entry.target);
      else active.delete(entry.target);
    }
    refresh();
  }, {rootMargin:'100px 0px'});
  for(const {canvas} of charts) observer.observe(canvas);
})();
