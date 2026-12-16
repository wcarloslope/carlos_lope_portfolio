(function(){
  const $=(s,r=document)=>r.querySelector(s);
  const SRC=f=>'assets/img/'+f;
  const SECS=['projects','books'];
  const slug=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const TAGS={};PROJECTS.forEach(p=>(p.tags||[]).forEach(t=>{(TAGS[slug(t)]=TAGS[slug(t)]||{name:t,ids:[]}).ids.push(p.id)}));
  const para=(t,c)=>t.map(p=>`<p class="${c}">${p}</p>`).join('');

  // ---------- idioma ----------
  let lang='en';
  try{const s=localStorage.getItem('lang');if(LANGS.some(l=>l[0]===s))lang=s;}catch(e){}
  const tr=k=>(I18N[lang]&&I18N[lang].ui&&I18N[lang].ui[k])||I18N.en.ui[k]||k;
  const tagName=x=>lang==='en'?x:((I18N[lang]&&I18N[lang].tags&&I18N[lang].tags[x])||x);
  function content(p){                      // textos largos de un proyecto en el idioma actual
    const sp=p.specs||{},pick=i=>({d:i?p.es:p.en,m:sp.material&&sp.material[i],r:sp.resources&&sp.resources[i]});
    if(lang==='en')return pick(0);
    if(lang==='es')return pick(1);
    const x=I18N[lang]&&I18N[lang].p&&I18N[lang].p[p.id];
    return x?{d:x.d,m:x.m,r:x.r}:pick(0);
  }
  function loadLang(l,cb){                  // los idiomas extra se cargan al elegirlos
    if(I18N[l])return cb();
    const s=document.createElement('script');s.src='js/i18n/'+l+'.js';s.onload=cb;s.onerror=()=>cb();document.head.appendChild(s);
  }
  function applyStatic(){
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i18n]').forEach(e=>{e.innerHTML=tr(e.dataset.i18n);});
  }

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

  // los títulos de la portada se mueven despacio por toda la pantalla y se separan al acercarse
  (function(){
    const list=$('#names-list'),home=$('#top');
    if(matchMedia('(prefers-reduced-motion:reduce)').matches){list.classList.add('on');return;}
    const items=[...list.querySelectorAll('a')].map(a=>{
      const ang=Math.random()*Math.PI*2,sp=26+Math.random()*16;
      a.style.left='0';a.style.top='0';
      return {a,x:0,y:0,w:0,h:0,vx:Math.cos(ang)*sp,vy:Math.sin(ang)*sp,paused:false};
    });
    items.forEach(it=>{
      ['mouseenter','focus'].forEach(t=>it.a.addEventListener(t,()=>it.paused=true));
      ['mouseleave','blur'].forEach(t=>it.a.addEventListener(t,()=>it.paused=false));
    });
    let W=0,H=0,ready=false,placed=false,last=performance.now();
    function place(nW,nH){
      const cells=[...Array(9).keys()].sort(()=>Math.random()-.5);   // 9 zonas, cada título en una distinta
      items.forEach((it,i)=>{
        const c=cells[i],cw=nW/3,ch=nH/3,cx=c%3,cy=Math.floor(c/3);
        const x=cx*cw+Math.random()*Math.max(0,cw-it.w),y=cy*ch+Math.random()*Math.max(0,ch-it.h);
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
        if(it.paused)return;
        it.x+=it.vx*dt;it.y+=it.vy*dt;
        if(it.x<8){it.x=8;it.vx=Math.abs(it.vx);}
        if(it.x>W-it.w-8){it.x=W-it.w-8;it.vx=-Math.abs(it.vx);}
        if(it.y<0){it.y=0;it.vy=Math.abs(it.vy);}
        if(it.y>H-it.h){it.y=H-it.h;it.vy=-Math.abs(it.vy);}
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


  function build(){
  let html='';
  PROJECTS.forEach((p,i)=>{
    const next=PROJECTS[(i+1)%PROJECTS.length],c=content(p);
    html+=`<section class="page project" id="${p.id}" data-view="${p.id}" data-sec="${p.section}" hidden>
      <nav class="pager"><a href="#${p.section}">${tr('back')}</a><a href="#${next.id}">${tr('next')}</a></nav>
      <h2 class="title">${p.title}</h2>
      <div class="copy"><div><div class="tags tags-p">${(p.tags||[]).map(x=>`<a href="#tag-${slug(x)}">${tagName(x)}</a>`).join('')}</div>${para(c.d,'en')}</div></div>
      ${gal(p.images,p.ar,p.layout,p.title,'right')}</section>`;
    if(p.carousel){
      const L='<svg viewBox="0 0 24 48" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" aria-hidden="true"><path d="M20 4 4 24l16 20"/></svg>';
      const R='<svg viewBox="0 0 24 48" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="square" aria-hidden="true"><path d="M4 4l16 20L4 44"/></svg>';
      html+=`<section class="page project carouselpage" data-view="${p.id}" data-sec="${p.section}" hidden>
        <div class="carousel" role="region" aria-label="${p.title}">
          <button class="car-btn prev" type="button" aria-label="${tr('prev')}">${L}</button>
          <div class="car-track">${p.carousel.map((f,i)=>`<div class="car-slide"><figure class="ph" style="--ar:${p.car[i]}"><img src="${SRC(f)}" alt="${p.title} ${i+1}" loading="lazy" onerror="this.hidden=true"></figure></div>`).join('')}</div>
          <button class="car-btn next" type="button" aria-label="${tr('next')}">${R}</button>
          <p class="car-count">1 / ${p.carousel.length}</p>
        </div></section>`;
    }
    if(p.specs){
      html+=`<section class="page project detail" data-view="${p.id}" data-sec="${p.section}" hidden>
        ${gal(p.detail,p.dar,p.dlayout,p.title+' detalle','left'+(p.dbare?' bare':''))}
        <div class="spec">
          ${c.m?`<h4>${tr('material')}</h4><p class="en">${c.m}</p>`:''}
          <h4>${tr('resources')}</h4><p class="en">${c.r}</p>
        </div></section>`;
    }
  });
  html+=SECS.map(k=>`<section class="page gallerypage" id="${k}" data-view="${k}" hidden>
    <h2 class="title">${tr('nav.'+k)}</h2>
    <div class="cards">${PROJECTS.filter(p=>p.section===k).map(p=>`<a class="card" href="#${p.id}"${p.coverAr?` style="width:calc(var(--cw)*${(p.coverAr*1.5).toFixed(3)})"`:''}><span>${LANDING[p.id]||p.title}</span><figure class="ph"${p.coverAr?` style="aspect-ratio:${p.coverAr}"`:''}><img src="${SRC(p.cover||p.images[0])}" alt="${p.title}" style="object-position:${p.coverPos||'50% 50%'}" loading="lazy" onerror="this.hidden=true"></figure></a>`).join('')}</div></section>`).join('');
  html+='<section class="page tagpage" id="tag-view" data-view="tag" hidden></section>';
  return html;
  }
  // carruseles: flechas a izquierda y derecha (con vuelta al principio/final), teclado y deslizar con el dedo
  function wireCarousels(){
    document.querySelectorAll('.carousel').forEach(c=>{
      const tr_=c.querySelector('.car-track'),n=tr_.children.length,cnt=c.querySelector('.car-count');
      const idx=()=>Math.round(tr_.scrollLeft/(tr_.clientWidth||1));
      const go=i=>tr_.scrollTo({left:((i+n)%n)*tr_.clientWidth,behavior:'smooth'});
      c._go=go;c._idx=idx;
      c.querySelector('.prev').addEventListener('click',()=>go(idx()-1));
      c.querySelector('.next').addEventListener('click',()=>go(idx()+1));
      tr_.addEventListener('scroll',()=>{cnt.textContent=(idx()+1)+' / '+n;});
    });
  }
  // galerías horizontales: la rueda del ratón (vertical) desplaza la tira de lado
  function wireGalleries(){
    document.querySelectorAll('.cards').forEach(c=>{
      c.addEventListener('wheel',e=>{
        if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
        const max=c.scrollWidth-c.clientWidth;
        if(max<=0||(e.deltaY<0&&c.scrollLeft<=0)||(e.deltaY>0&&c.scrollLeft>=max-1))return;
        e.preventDefault();c.scrollLeft+=e.deltaY;
      },{passive:false});
    });
  }
  addEventListener('keydown',e=>{
    if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
    const c=[...document.querySelectorAll('.carousel')].find(x=>!x.closest('[hidden]'));
    if(c)c._go(c._idx()+(e.key==='ArrowRight'?1:-1));
  });
  function render(keep){
    $('#content').innerHTML=build();
    wireCarousels();
    wireGalleries();
    applyStatic();
    route(keep);
  }

  const links=[...document.querySelectorAll('.nav a')];
  const ids=PROJECTS.map(p=>p.id);
  function renderTag(key){
    const t=TAGS[key],list=t.ids.map(id=>PROJECTS.find(p=>p.id===id));
    $('#tag-view').innerHTML=`<nav class="pager"><a href="#top">${tr('back')}</a><span></span></nav>
      <p class="tag-label">${tr('keyword')}</p><h2 class="title">${tagName(t.name)}</h2>
      <div class="tag-list">${list.map(p=>`<a href="#${p.id}">${LANDING[p.id]||p.title}</a>`).join('')}</div>`;
  }
  function route(keep){
    let v=location.hash.slice(1),view,tagKey=null;
    if(v.startsWith('tag-')&&TAGS[v.slice(4)]){tagKey=v.slice(4);view='tag';renderTag(tagKey);}
    else{
      if(v!=='about'&&!ids.includes(v)&&!SECS.includes(v)) v='top';
      view=v==='top'?'home':v;
    }
    document.querySelectorAll('[data-view]').forEach(s=>{s.hidden=s.dataset.view!==view;});
    const sec=view==='about'||SECS.includes(view)?view:(PROJECTS.find(p=>p.id===view)||{}).section||'';
    links.forEach(l=>l.classList.toggle('on',l.dataset.sec===sec));
    const label=view==='home'?'':view==='about'?tr('nav.about'):view==='tag'?tagName(TAGS[tagKey].name):SECS.includes(view)?tr('nav.'+view):PROJECTS.find(p=>p.id===view).title.replace(/\.$/,'');
    document.title=(label?label+' — ':'')+'Carlos Lope — Portfolio';
    if(!keep)window.scrollTo(0,0);
  }
  addEventListener('hashchange',()=>route());

  // selector de idioma (arriba a la derecha)
  const sel=$('#lang');
  sel.innerHTML=LANGS.map(([c,n])=>`<option value="${c}">${n}</option>`).join('');
  sel.value=lang;
  sel.addEventListener('change',()=>{
    const l=sel.value;
    loadLang(l,()=>{lang=l;try{localStorage.setItem('lang',l);}catch(e){}render(true);});
  });
  loadLang(lang,()=>render());
})();
