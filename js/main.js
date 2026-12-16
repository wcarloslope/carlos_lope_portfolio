(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const SRC=f=>'assets/img/'+f;
  const slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const TAGS={};PROJECTS.forEach(p=>(p.tags||[]).forEach(t=>{(TAGS[slug(t)]=TAGS[slug(t)]||{name:t,ids:[]}).ids.push(p.id)}));
  const para=(t,c)=>t.map(p=>`<p class="${c}">${p}</p>`).join('');

  // Galería con las proporciones reales de cada foto (como en el PDF).
  // layout: filas; cada elemento es una foto (índice) o una columna de fotos [i,j].
  // Los anchos se calculan (incluyendo los huecos) para que en cada fila todo mida
  // exactamente lo mismo de alto: nada sobresale, pero las fotos no se tocan.
  function gal(files,ar,layout,alt,cls){
    const fig=i=>`<figure class="ph" style="aspect-ratio:${ar[i]}"><img src="${SRC(files[i])}" alt="${alt} ${i+1}" loading="lazy" onerror="this.hidden=true"></figure>`;
    const hk=it=>Array.isArray(it)?it.reduce((s,i)=>s+1/ar[i],0):1/ar[it];   // alto = ancho * hk (+ huecos)
    const ck=it=>Array.isArray(it)?it.length-1:0;                              // nº de huecos verticales
    let sumA=0,sumB=0;
    const rows=layout.map(r=>{
      const S=r.reduce((s,it)=>s+1/hk(it),0),a=1/S,b=(-(r.length-1)+r.reduce((s,it)=>s+ck(it)/hk(it),0))/S;
      sumA+=a;sumB+=b;
      const cells=r.map(it=>{
        const w=(a/hk(it)*100).toFixed(4),g=((b-ck(it))/hk(it)).toFixed(4);
        return `<div class="cell" style="flex:0 0 calc(${w}% + ${g} * var(--g))">${Array.isArray(it)?`<div class="stack">${it.map(fig).join('')}</div>`:fig(it)}</div>`;
      }).join('');
      return `<div class="row">${cells}</div>`;
    }).join('');
    const mw=`calc((100vh - 230px - ${(sumB+layout.length-1).toFixed(4)} * var(--g)) / ${sumA.toFixed(4)})`;
    return `<div class="gal ${cls}" style="--mw:${mw}">${rows}</div>`;
  }

  $('#names-list').innerHTML=PROJECTS.map(p=>{const q=LANDING_POS[p.id]||[10,10];return `<a href="#${p.id}" style="left:${q[0]}%;top:${q[1]}%">${LANDING[p.id]||p.title}</a>`}).join('');

  // los títulos de la portada se mueven despacio por toda la pantalla (rebotan en los bordes y en la foto)
  (function(){
    const list=$('#names-list');
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){list.classList.add('on');return;}
    const home=$('#top'),photo=document.querySelector('.home-photo');
    const items=[...list.querySelectorAll('a')].map(a=>{
      const fx=parseFloat(a.style.left)/100,fy=parseFloat(a.style.top)/100,ang=Math.random()*Math.PI*2,sp=26+Math.random()*16;
      a.style.left='0';a.style.top='0';
      return {a,fx,fy,x:0,y:0,w:0,h:0,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,paused:false};
    });
    items.forEach(it=>{
      ['mouseenter','focus'].forEach(t=>it.a.addEventListener(t,()=>it.paused=true));
      ['mouseleave','blur'].forEach(t=>it.a.addEventListener(t,()=>it.paused=false));
    });
    let W=0,H=0,ready=false,placed=false,last=performance.now();
    const hit=(a,b,m)=>a.x<b.x+b.w+m&&a.x+a.w+m>b.x&&a.y<b.y+b.h+m&&a.y+a.h+m>b.y;
    function place(nW,nH){
      const pr=photo?photo.getBoundingClientRect():null,lr=list.getBoundingClientRect();
      const ob=pr?{x:pr.left-lr.left,y:pr.top-lr.top,w:pr.width,h:pr.height}:null;
      const cells=[...Array(9).keys()].sort(()=>Math.random()-.5);   // 9 zonas, cada título en una distinta
      items.forEach((it,i)=>{
        const c=cells[i],cw=nW/3,ch=nH/3,cx=c%3,cy=Math.floor(c/3);
        let x,y,t=0;
        do{x=cx*cw+Math.random()*Math.max(0,cw-it.w);y=cy*ch+Math.random()*Math.max(0,ch-it.h);t++;}
        while(ob&&hit({x,y,w:it.w,h:it.h},ob,12)&&t<20);
        if(ob&&hit({x,y,w:it.w,h:it.h},ob,12))y=ob.y-it.h-14;
        it.x=Math.max(8,Math.min(x,nW-it.w-8));it.y=Math.max(0,Math.min(y,nH-it.h));
      });
    }
    function measure(){
      const r=list.getBoundingClientRect(),nW=r.width,nH=r.height;
      items.forEach(it=>{const b=it.a.getBoundingClientRect();it.w=b.width;it.h=b.height;});
      if(!placed){place(nW,nH);placed=true;list.classList.add('on');}
      else if(W&&H){items.forEach(it=>{it.x*=nW/W;it.y*=nH/H;});}
      W=nW;H=nH;ready=true;
    }
    addEventListener('resize',()=>{if(!home.hidden)measure()});
    function frame(now){
      requestAnimationFrame(frame);
      const dt=Math.min(.05,(now-last)/1000);last=now;
      if(home.hidden){ready=false;W=H=0;return;}
      if(!ready||!W)measure();
      items.forEach(it=>{
        if(!it.paused){
          const n={x:it.x+it.vx*dt,y:it.y+it.vy*dt,w:it.w,h:it.h};
          if(n.x<8){n.x=8;it.vx=Math.abs(it.vx);}
          if(n.x>W-it.w-8){n.x=W-it.w-8;it.vx=-Math.abs(it.vx);}
          if(n.y<0){n.y=0;it.vy=Math.abs(it.vy);}
          if(n.y>H-it.h){n.y=H-it.h;it.vy=-Math.abs(it.vy);}
          it.x=n.x;it.y=n.y;
        }
      });
      // separación entre títulos: si se acercan demasiado (GAP px), rebotan y se apartan
      const GAP=48;
      for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){
        const p=items[i],q=items[j];
        const ox=Math.min(p.x+p.w+GAP-q.x,q.x+q.w+GAP-p.x),oy=Math.min(p.y+p.h+GAP-q.y,q.y+q.h+GAP-p.y);
        if(ox<=0||oy<=0)continue;
        const wp=p.paused?0:1,wq=q.paused?0:1,t=wp+wq;if(!t)continue;
        if(ox<oy){
          const s=p.x<q.x?-1:1;
          if(wp){p.vx=s*Math.abs(p.vx);p.x+=s*ox*wp/t;}
          if(wq){q.vx=-s*Math.abs(q.vx);q.x-=s*ox*wq/t;}
        }else{
          const s=p.y<q.y?-1:1;
          if(wp){p.vy=s*Math.abs(p.vy);p.y+=s*oy*wp/t;}
          if(wq){q.vy=-s*Math.abs(q.vy);q.y-=s*oy*wq/t;}
        }
      }
      items.forEach(it=>{
        it.x=Math.max(8,Math.min(it.x,W-it.w-8));it.y=Math.max(0,Math.min(it.y,H-it.h));
        it.a.style.transform=`translate(${it.x}px,${it.y}px)`;
      });
    }
    requestAnimationFrame(frame);
  })();


  let html='';
  PROJECTS.forEach((p,i)=>{
    const next=PROJECTS[(i+1)%PROJECTS.length];
    html+=`<section class="page project" id="${p.id}" data-view="${p.id}" data-sec="${p.section}" hidden>
      <nav class="pager"><a href="#${p.section}">back</a><a href="#${next.id}">next</a></nav>
      <h2 class="title">${p.title}</h2>
      <div class="copy"><div><div class="tags tags-p">${(p.tags||[]).map(x=>`<a href="#tag-${slug(x)}">${x}</a>`).join('')}</div>${para(p.en,'en')}</div><div>${para(p.es,'es')}</div></div>
      ${gal(p.images,p.ar,p.layout,p.title,'right')}</section>`;
    if(p.carousel){
      const L='<svg viewBox="0 0 24 48" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" aria-hidden="true"><path d="M20 4 4 24l16 20"/></svg>';
      const R='<svg viewBox="0 0 24 48" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" aria-hidden="true"><path d="M4 4l16 20L4 44"/></svg>';
      html+=`<section class="page project carouselpage" data-view="${p.id}" data-sec="${p.section}" hidden>
        <div class="carousel" role="region" aria-label="${p.title}">
          <button class="car-btn prev" type="button" aria-label="Anterior">${L}</button>
          <div class="car-track">${p.carousel.map((f,i)=>`<div class="car-slide"><figure class="ph" style="--ar:${p.car[i]}"><img src="${SRC(f)}" alt="${p.title} ${i+1}" loading="lazy" onerror="this.hidden=true"></figure></div>`).join('')}</div>
          <button class="car-btn next" type="button" aria-label="Siguiente">${R}</button>
          <p class="car-count">1 / ${p.carousel.length}</p>
        </div></section>`;
    }
    if(p.specs){
      const m=p.specs.material;
      html+=`<section class="page project detail" data-view="${p.id}" data-sec="${p.section}" hidden>
        ${gal(p.detail,p.dar,p.dlayout,p.title+' detalle','left')}
        <div class="spec">
          ${m?`<h4>Material.</h4><p class="en">${m[0]}</p><p class="es">${m[1]}</p>`:''}
          <h4>Resources.</h4><p class="en">${p.specs.resources[0]}</p><p class="es">${p.specs.resources[1]}</p>
        </div></section>`;
    }
  });
  const SECS=[['objects','Objects'],['modeling','Modeling'],['graphic','Graphic']];
  html+=SECS.map(([k,name])=>`<section class="page gallerypage" id="${k}" data-view="${k}" hidden>
    <h2 class="title">${name}</h2>
    <div class="cards">${PROJECTS.filter(p=>p.section===k).map(p=>`<a class="card" href="#${p.id}"><span>${LANDING[p.id]||p.title}</span><figure class="ph"${p.coverAr?` style="aspect-ratio:${p.coverAr}"`:''}><img src="${SRC(p.cover||p.images[0])}" alt="${p.title}" style="object-position:${p.coverPos||'50% 50%'}" loading="lazy" onerror="this.hidden=true"></figure></a>`).join('')}</div></section>`).join('');
  html+='<section class="page tagpage" id="tag-view" data-view="tag" hidden></section>';
  $('#projects').innerHTML=html;
  // galerías horizontales: la rueda del ratón (vertical) desplaza la tira de lado
  document.querySelectorAll('.cards').forEach(c=>{
    c.addEventListener('wheel',e=>{
      if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
      const max=c.scrollWidth-c.clientWidth;
      if(max<=0||(e.deltaY<0&&c.scrollLeft<=0)||(e.deltaY>0&&c.scrollLeft>=max-1))return;
      e.preventDefault();c.scrollLeft+=e.deltaY;
    },{passive:false});
  });
  // carruseles: flechas a izquierda y derecha (con vuelta al principio/final), teclado y deslizar con el dedo
  document.querySelectorAll('.carousel').forEach(c=>{
    const tr=c.querySelector('.car-track'),n=tr.children.length,cnt=c.querySelector('.car-count');
    const idx=()=>Math.round(tr.scrollLeft/(tr.clientWidth||1));
    const go=i=>tr.scrollTo({left:((i+n)%n)*tr.clientWidth,behavior:'smooth'});
    c.querySelector('.prev').addEventListener('click',()=>go(idx()-1));
    c.querySelector('.next').addEventListener('click',()=>go(idx()+1));
    tr.addEventListener('scroll',()=>{cnt.textContent=(idx()+1)+' / '+n;});
    addEventListener('keydown',e=>{
      if(c.closest('[hidden]'))return;
      if(e.key==='ArrowLeft')go(idx()-1);
      if(e.key==='ArrowRight')go(idx()+1);
    });
  });

  const links=[...document.querySelectorAll('.nav a')];
  const ids=PROJECTS.map(p=>p.id);
  function renderTag(key){
    const t=TAGS[key],list=t.ids.map(id=>PROJECTS.find(p=>p.id===id));
    $('#tag-view').innerHTML=`<nav class="pager"><a href="#top">back</a><span></span></nav>
      <p class="tag-label">Keyword</p><h2 class="title">${t.name}</h2>
      <div class="tag-list">${list.map(p=>`<a href="#${p.id}">${LANDING[p.id]||p.title}</a>`).join('')}</div>`;
  }
  function route(){
    let v=location.hash.slice(1),view,tagKey=null;
    if(v.startsWith('tag-')&&TAGS[v.slice(4)]){tagKey=v.slice(4);view='tag';renderTag(tagKey);}
    else{
      if(v!=='about'&&!ids.includes(v)&&!SECS.some(s=>s[0]===v)) v='top';
      view=v==='top'?'home':v;
    }
    document.querySelectorAll('[data-view]').forEach(s=>{s.hidden=s.dataset.view!==view;});
    const sec=view==='about'||SECS.some(s=>s[0]===view)?view:(PROJECTS.find(p=>p.id===view)||{}).section||'';
    links.forEach(l=>l.classList.toggle('on',l.dataset.sec===sec));
    const label=view==='home'?'':view==='about'?'About me':view==='tag'?TAGS[tagKey].name:SECS.some(s=>s[0]===view)?view[0].toUpperCase()+view.slice(1):PROJECTS.find(p=>p.id===view).title.replace(/\.$/,'');
    document.title=(label?label+' — ':'')+'Carlos Lope — Portfolio';
    window.scrollTo(0,0);
  }
  addEventListener('hashchange',route);
  route();
})();
