(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pad=n=>String(n).padStart(2,'0');
const root=document.documentElement,body=document.body;
root.classList.add('js');
const WA='5586999630373';
const wa=l=>'https://wa.me/'+WA+'?text='+encodeURIComponent(l.join('\n'));
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CASES=[{"n": 1, "code": "DgGBrFsmwul", "date": "23/11/2026", "t": "Facetas de resina", "cap": "Transformação de sorriso"}, {"n": 2, "code": "DfuSbP3G7Sh", "date": "14/11/2026", "t": "Gengivoplastia", "cap": "Gengivoplastia combinada com facetas de resina"}, {"n": 3, "code": "DfQlcdloEyY", "date": "02/11/2026", "t": "Retrabalho", "cap": "Renovação de cor, formato e detalhes de facetas já existentes"}, {"n": 4, "code": "DesVHxvoFsW", "date": "19/10/2026", "t": "Facetas de resina", "cap": "Sorriso com naturalidade e harmonia"}, {"n": 5, "code": "Dd1eqB3IHoY", "date": "28/09/2026", "t": "Laminados cerâmicos", "cap": "Gengivoplastia e 10 laminados cerâmicos"}, {"n": 6, "code": "DdkjCijjKHD", "date": "21/09/2026", "t": "Retrabalho", "cap": "Troca de facetas de resina por laminados cerâmicos"}, {"n": 7, "code": "DdFIDM-D", "date": "09/09/2026", "t": "Facetas de resina", "cap": "Cor, formato e tamanho ajustados"}, {"n": 8, "code": "Dcll7QqlV2v", "date": "28/08/2026", "t": "Gengivoplastia", "cap": "Gengivoplastia e 10 facetas de resina"}, {"n": 9, "code": "DbTm-k9ILlT", "date": "27/07/2026", "t": "Facetas de resina", "cap": "Sorriso mais harmônico"}, {"n": 10, "code": "Dad-sZIDwna", "date": "06/07/2026", "t": "Facetas de resina", "cap": "Agenesia de incisivo lateral: canino reanatomizado"}, {"n": 11, "code": "DaVdJmlFQWn", "date": "03/07/2026", "t": "Retrabalho", "cap": "Troca de lentes antigas em resina por novas"}, {"n": 12, "code": "DZcsvRQlUL7", "date": "11/06/2026", "t": "Gengivoplastia", "cap": "Gengivoplastia e 10 facetas de resina"}, {"n": 13, "code": "DZm4Y3BFT9T", "date": "15/06/2026", "t": "Facetas de resina", "cap": "Um novo sorriso, uma nova versão"}, {"n": 14, "code": "DXXpjDJD2Yg", "date": "20/04/2026", "t": "Facetas de resina", "cap": "Facetas de resina estratificadas"}, {"n": 15, "code": "DXMkBRbAJ6M", "date": "16/04/2026", "t": "Facetas de resina", "cap": "Estratificação com naturalidade"}, {"n": 16, "code": "DYViCb6D4KX", "date": "14/05/2026", "t": "Facetas de resina", "cap": "Diastema fechado com facetas de resina"}];
const CH=[['capa','00','Capa'],['c01','01','A sua queixa'],['c02','02','O acervo'],['c03','03','Camada por camada'],['c04','04','O que ele faz'],['c05','05','Em números'],['c06','06','Quem assina'],['c07','07','O que dizem'],['c08','08','Onde'],['c09','09','Perguntas'],['c10','10','Contato']];
const SAY=['Bem-vindo ao ateliê.','Conte sua queixa em 3 passos.','Arraste a linha: antes e depois.','Pinte e veja as camadas.','Toque numa lombada.','Só números publicados.','Quem assina cada caso.','Palavras de quem passou por aqui.','Teresina e Miguel Alves.','Dúvidas comuns.','Vamos conversar?'];
const secs=CH.map(c=>document.getElementById(c[0]));
let cur=0;

/* links de WhatsApp */
$('#wa0').href=wa(['Olá, Dr. Igor! Tudo bem?','Vim pelo seu biolink.','Quero agendar uma avaliação.']);
$('#wa1').href=wa(['Olá, Dr. Igor! Tudo bem?','Quero agendar uma avaliação.']);

const CT={acervo:['Vi os casos do acervo no seu biolink.'],camada:['Tenho interesse em: Facetas de resina'],numeros:[],assina:[],dizem:['Vi os comentários dos seus pacientes.'],faq:['Tenho uma dúvida antes de agendar.']};
$$('[data-cta]').forEach(a=>{a.href=wa(['Olá, Dr. Igor! Tudo bem?',...CT[a.dataset.cta],'Quero agendar uma avaliação.'])});
$$('[data-city]').forEach(a=>{a.href=wa(['Olá, Dr. Igor! Tudo bem?','Cidade de preferência: '+a.dataset.city,'Quero agendar uma avaliação.']);a.addEventListener('click',e=>e.stopPropagation())});
/* abertura */
let started=false;
function enter(){
  if(started)return;started=true;
  body.classList.remove('pre');
  setTimeout(()=>{$('#menu').classList.add('show');mascot();},1500);
}
$('#cvpre').addEventListener('click',enter);
$('#skip').addEventListener('click',e=>{e.stopPropagation();enter();});
setTimeout(enter,4300);

/* menu: índice vivo */
const beads=$('#beads'),mlist=$('#mlist'),menu=$('#menu');
const IC=['i-tri','i-img','i-lay','i-book','i-num','i-user','i-quo','i-pin','i-q','i-wa'];
beads.innerHTML=IC.map((n,i)=>`<button type="button" class="bi" aria-label="${CH[i+1][2]}"><svg class="ic"><use href="#${n}"/></svg></button>`).join('');
$('#mhome').addEventListener('click',()=>jump(0));
mlist.innerHTML=CH.map(c=>`<li><a href="#${c[0]}"><b>${c[1]}</b><span>${c[2]}</span></a></li>`).join('');
const bi=$$('.bi',beads),la=$$('a',mlist);
function setMenu(i){
  cur=i;
  bi.forEach((b,k)=>{b.className='bi'+(k+1===i?' on':'')});
  la.forEach((a,k)=>a.classList.toggle('on',k===i));
  $('#mtn').textContent=CH[i][1];$('#mtl').textContent=CH[i][2];const tp=$('#mtip');tp.classList.add('on');clearTimeout(tp._t);tp._t=setTimeout(()=>tp.classList.remove('on'),1800);
  const dk=secs[i].dataset.tone==='dark';
  menu.classList.toggle('dk',dk);$('#mas').classList.toggle('dk',dk);$('#mast').textContent=SAY[i];
}
function topOf(el){return el.getBoundingClientRect().top+scrollY}
function onScroll(){
  const y=scrollY+innerHeight*.4;let k=0;
  secs.forEach((s,i)=>{if(topOf(s)<=y)k=i});
  if(k!==cur)setMenu(k);
  drawThread();
}
let tick=false;addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;onScroll()})}},{passive:true});
function jump(i){const s=secs[i];scrollTo({top:Math.max(0,topOf(s)-(i?64:0)),behavior:'auto'})}
let scrub=false,last=-1;
beads.addEventListener('pointerdown',e=>{scrub=true;beads.setPointerCapture(e.pointerId);mv(e)});
beads.addEventListener('pointermove',e=>{if(scrub)mv(e)});
const end=()=>{scrub=false;last=-1};beads.addEventListener('pointerup',end);beads.addEventListener('pointercancel',end);
function mv(e){const r=beads.getBoundingClientRect();const i=clamp(Math.floor((e.clientX-r.left)/r.width*(CH.length-1)),0,CH.length-2)+1;if(i!==last){last=i;jump(i)}}
$('#mtog').addEventListener('click',()=>{const o=menu.classList.toggle('open');$('#mtog').setAttribute('aria-expanded',o)});

mlist.addEventListener('click',()=>{menu.classList.remove('open');$('#mtog').setAttribute('aria-expanded',false)});

/* mascote: só nos cantos, sai pelo mesmo lado */
function mascot(){
  const m=$('#mas'),t=$('#mast'),cs=['bl','tr','br','tl'];let n=0;
  const dk=()=>menu.classList.contains('dk')?' dk':'';
  (function loop(){
    m.className=cs[n%4]+dk();t.textContent=SAY[cur];
    void m.offsetWidth;m.classList.add('in');
    setTimeout(()=>{m.classList.remove('in');setTimeout(()=>{n++;setTimeout(loop,reduce?9000:3600)},1100)},3800);
  })();
}

/* entradas */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
$$('[data-enter],.map,.sg-tx').forEach(el=>io.observe(el));
$$('.sh').forEach((h,i)=>{$$('[data-enter]',h.parentElement).forEach((el,j)=>el.style.setProperty('--i',Math.min(j,3)))});

/* marcas a lápis */
$$('.pen').forEach(p=>{
  p.insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" vector-effect="non-scaling-stroke" d="M1 8C18 3 34 11 52 6S84 4 99 7"/></svg>');
});
const pio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');pio.unobserve(e.target)}}),{threshold:.6});
$$('.pen').forEach(p=>pio.observe(p));

/* fio dos capítulos */
const thb=$('#thb'),thp=$('#thp'),th=$('#thread'),pg=$('#pg');let thLen=1,beadsEl=[],ptop=0;
function buildThread(){
  const H=pg.offsetHeight,W=pg.offsetWidth;ptop=topOf(pg);
  th.setAttribute('viewBox',`0 0 ${W} ${H}`);th.style.height=H+'px';th.style.zIndex=3;
  const xf=y=>7+4.5*Math.sin(y/95)+2*Math.sin(y/37);
  const y0=secs[0].offsetHeight-10;let d='';
  for(let y=y0;y<=H-10;y+=22)d+=(y===y0?'M':'L')+xf(y).toFixed(1)+' '+y;
  thb.setAttribute('d',d);thp.setAttribute('d',d);
  thLen=thp.getTotalLength();thp.style.strokeDasharray=thLen;
  $$('.tb',th).forEach(n=>n.remove());beadsEl=[];
  secs.forEach((s,i)=>{if(!i)return;const y=topOf(s)-ptop+44;const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('class','tb');c.setAttribute('cx',xf(y).toFixed(1));c.setAttribute('cy',y);c.setAttribute('r',4.5);c.style.cssText='fill:#EEECE8;stroke:#8a7a5e;stroke-width:1.6;transition:fill .5s';th.appendChild(c);beadsEl.push([c,y])});
  drawThread();
}
function drawThread(){
  const H=pg.offsetHeight,p=clamp((scrollY+innerHeight*.5-ptop-secs[0].offsetHeight)/(H-secs[0].offsetHeight),0,1);
  thp.style.strokeDashoffset=thLen*(1-p);
  const yy=scrollY+innerHeight*.5-ptop;beadsEl.forEach(([c,y])=>{c.style.fill=y<yy?'#8a7a5e':'#EEECE8'});
}
thb.style.stroke='#8a7a5e';thb.style.opacity='.35';thp.style.stroke='#8a7a5e';thp.style.strokeWidth='2.4';

/* triagem: ficha de anamnese */
(function(){
  const st=$('#stage'),steps=$$('.step',st),fi=$('#ficha'),bds=$$('.bd'),tp=$('#thp2');
  const tl=tp.getTotalLength();tp.style.strokeDasharray=tl;
  const S={};let at=1,lock=false;
  function show(n){
    at=n;steps.forEach(s=>s.classList.toggle('on',+s.dataset.s===n));fi.classList.remove('on');
    bds.forEach((b,i)=>b.classList.toggle('on',i+1<=n));
    tp.style.strokeDashoffset=tl*(1-(n-1)/2);
    const el=steps[n-1];st.style.height=el.offsetHeight+'px';
  }
  st.style.transition='height .6s cubic-bezier(.16,1,.3,1)';
  $$('.op,.ab',st).forEach(b=>b.addEventListener('click',()=>{
    if(lock)return;lock=true;b.classList.add('sel');
    const k=['q','f','c'][at-1];S[k]=b.dataset.v;
    setTimeout(()=>{
      b.classList.remove('sel');
      if(at<3){show(at+1)}else done();
      lock=false;
    },460);
  }));
  $$('.bk[data-back]',st).forEach(b=>b.addEventListener('click',()=>show(+b.dataset.back)));
  function done(){
    steps.forEach(s=>s.classList.remove('on'));
    $('#f1').textContent=S.q;$('#f2').textContent=S.f;$('#f3').textContent=S.c;
    $('#fdate').textContent=new Date().toLocaleDateString('pt-BR');
    $('#fsend').href=wa(['Olá, Dr. Igor! Tudo bem?','Queixa: '+S.q,'Já tem facetas ou lentes: '+S.f,'Cidade de preferência: '+S.c,'Quero agendar uma avaliação.']);
    tp.style.strokeDashoffset=0;bds.forEach(b=>b.classList.add('on'));
    fi.classList.add('on');st.style.height=fi.offsetHeight+'px';
  }
  $('#fredo').addEventListener('click',()=>{for(const k in S)delete S[k];show(1)});
  addEventListener('load',()=>show(1));show(1);
})();

/* acervo: pilha de provas + comparador */
(function(){
  const deck=$('#deck'),chips=$('#chips');
  const types=['Todos',...new Set(CASES.map(c=>c.t))];
  let list=CASES.slice(),idx=0,cards=[];
  chips.innerHTML=types.map((t,i)=>`<button type="button" class="chip${i?'':' on'}" data-t="${t}">${t} <span>${t==='Todos'?CASES.length:CASES.filter(c=>c.t===t).length}</span></button>`).join('');
  chips.addEventListener('click',e=>{
    const b=e.target.closest('.chip');if(!b)return;
    $$('.chip',chips).forEach(x=>x.classList.toggle('on',x===b));
    list=b.dataset.t==='Todos'?CASES.slice():CASES.filter(c=>c.t===b.dataset.t);idx=0;build();
  });
  function build(){
    deck.innerHTML=list.map((c,i)=>`<article class="print" data-i="${i}" aria-label="Caso ${pad(c.n)}"><div class="cmp"><img src="m/c${pad(c.n)}d.webp" alt="Depois: ${c.cap}" width="720" height="450"><img class="ia" src="m/c${pad(c.n)}a.webp" alt="Antes" width="720" height="450"><span class="tag l">Antes</span><span class="tag r">Depois</span><div class="knob" role="slider" aria-label="Comparar antes e depois" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0"><i><svg class="ic" style="stroke-width:2"><use href="#i-arr"/></svg></i></div></div><div class="cap"><span>Caso ${pad(c.n)}</span><span>${c.date}</span></div></article>`).join('');
    cards=$$('.print',deck);place();
  }
  function place(){
    cards.forEach((el,i)=>{const p=i-idx;el.dataset.pos=p<0?-1:Math.min(p,3)});
    const c=list[idx];$('#dkc').textContent=pad(idx+1)+' / '+pad(list.length);
    const r=$('#rec');r.classList.add('sw');
    setTimeout(()=>{$('#rk').textContent='Caso '+pad(c.n)+' · '+c.date+' · '+c.t;$('#rt').textContent=c.cap;$('#rl').href='https://www.instagram.com/p/'+c.code+'/';const ca=$('[data-cta=acervo]');if(ca)ca.href=wa(['Olá, Dr. Igor! Tudo bem?','Vi o caso '+pad(c.n)+' ('+c.t+') no seu acervo.','Quero agendar uma avaliação.']);r.classList.remove('sw')},200);
  }
  function next(dir){
    if(idx>=list.length-1){idx=0}else{const el=cards[idx];el.style.setProperty('--tx',dir>0?'130%':'-130%');el.style.setProperty('--rot',dir>0?'14deg':'-14deg');idx++}
    place();
  }
  $('#dkn').addEventListener('click',()=>next(1));
  $('#dkp').addEventListener('click',()=>{if(idx>0){idx--;place()}});
  deck.addEventListener('pointerdown',e=>{
    const card=e.target.closest('.print');if(!card||card.dataset.pos!=='0')return;
    const kn=e.target.closest('.knob');
    if(kn){
      const cmp=$('.cmp',card);kn.setPointerCapture(e.pointerId);
      const m=ev=>{const r=cmp.getBoundingClientRect();const p=clamp((ev.clientX-r.left)/r.width,.03,.97)*100;cmp.style.setProperty('--cp',p+'%');kn.setAttribute('aria-valuenow',Math.round(p))};
      m(e);kn.addEventListener('pointermove',m);kn.addEventListener('pointerup',()=>kn.removeEventListener('pointermove',m),{once:true});return;
    }
    card.setPointerCapture(e.pointerId);const sx=e.clientX;let dx=0;card.classList.add('drag');
    const m=ev=>{dx=ev.clientX-sx;card.style.transform=`translateX(${dx}px) rotate(${dx*.05}deg)`};
    const up=()=>{card.classList.remove('drag');card.style.transform='';card.removeEventListener('pointermove',m);card.removeEventListener('pointerup',up);card.removeEventListener('pointercancel',up);if(Math.abs(dx)>70)next(dx)};
    card.addEventListener('pointermove',m);card.addEventListener('pointerup',up);card.addEventListener('pointercancel',up);
  });
  deck.addEventListener('keydown',e=>{const kn=e.target.closest('.knob');if(!kn)return;const cmp=kn.parentElement;let p=parseFloat(getComputedStyle(cmp).getPropertyValue('--cp'))||50;if(e.key==='ArrowLeft')p-=5;else if(e.key==='ArrowRight')p+=5;else return;p=clamp(p,3,97);cmp.style.setProperty('--cp',p+'%');kn.setAttribute('aria-valuenow',Math.round(p))});
  build();
  /* demonstração do comparador ao entrar */
  const dio=new IntersectionObserver(es=>{if(es[0].isIntersecting){dio.disconnect();if(reduce)return;const cmp=$('.cmp',cards[0]);const t0=performance.now(),D=2600;(function f(t){const k=clamp((t-t0)/D,0,1);const p=50+36*Math.sin(k*Math.PI*2)*(1-k*.2);cmp.style.setProperty('--cp',p+'%');if(k<1)requestAnimationFrame(f);else cmp.style.setProperty('--cp','50%')})(t0)}},{threshold:.6});
  dio.observe(deck);
})();

/* camada por camada: pincel */
(function(){
  const box=$('#paint'),cv=$('#ink'),ctx=cv.getContext('2d');
  const img=new Image();img.src='m/cam_d.webp';
  const mask=document.createElement('canvas'),mc=mask.getContext('2d');
  const GX=30,GY=19;let grid=new Uint8Array(GX*GY),cnt=0,W=0,H=0,down=false,lx=0,ly=0,full=false;
  const ly_=$$('.ly'),pct=$('#lpct');
  function size(){const r=box.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);const w=Math.round(r.width*d),h=Math.round(r.height*d);if(w===W&&h===H)return;const old=document.createElement('canvas');old.width=W||1;old.height=H||1;if(W)old.getContext('2d').drawImage(mask,0,0);W=cv.width=mask.width=w;H=cv.height=mask.height=h;if(W&&old.width>1)mc.drawImage(old,0,0,old.width,old.height,0,0,W,H);render()}
  function fit(c){const ir=img.naturalWidth/img.naturalHeight,cr=W/H;let sw,sh,sx,sy;if(ir>cr){sh=img.naturalHeight;sw=sh*cr;sx=(img.naturalWidth-sw)/2;sy=0}else{sw=img.naturalWidth;sh=sw/cr;sx=0;sy=(img.naturalHeight-sh)/2}c.drawImage(img,sx,sy,sw,sh,0,0,W,H)}
  function render(){ctx.globalCompositeOperation='source-over';ctx.clearRect(0,0,W,H);ctx.drawImage(mask,0,0);ctx.globalCompositeOperation='source-in';if(img.naturalWidth)fit(ctx)}
  img.onload=render;
  function dab(x,y){
    const r=W*.075,g=mc.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(.65,'rgba(0,0,0,.95)');g.addColorStop(1,'rgba(0,0,0,0)');
    mc.fillStyle=g;mc.beginPath();mc.arc(x,y,r,0,7);mc.fill();
    const cx=Math.floor(x/W*GX),cy=Math.floor(y/H*GY),rr=Math.ceil(r/W*GX*.85);
    for(let j=-rr;j<=rr;j++)for(let i=-rr;i<=rr;i++){if(i*i+j*j>rr*rr)continue;const a=cx+i,b=cy+j;if(a<0||b<0||a>=GX||b>=GY)continue;const k=b*GX+a;if(!grid[k]){grid[k]=1;cnt++}}
  }
  function upd(){
    const p=Math.round(cnt/(GX*GY)*100);pct.textContent=p+'%';
    [16,40,64,86].forEach((t,i)=>ly_[i].classList.toggle('on',p>=t));
    if(p>=88&&!full){full=true;mc.fillStyle='#000';mc.fillRect(0,0,W,H);render();ly_.forEach(l=>l.classList.add('on'));pct.textContent='100%'}
  }
  function pt(e){const r=box.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
  box.addEventListener('pointerdown',e=>{down=true;box.setPointerCapture(e.pointerId);box.classList.add('go');[lx,ly]=pt(e);dab(lx,ly);render();upd()});
  box.addEventListener('pointermove',e=>{if(!down||full)return;const[x,y]=pt(e);const dx=x-lx,dy=y-ly,n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/(W*.025)));for(let i=1;i<=n;i++)dab(lx+dx*i/n,ly+dy*i/n);lx=x;ly=y;render();upd()});
  const up=()=>{down=false};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);
  $('#pclr').addEventListener('click',()=>{mc.clearRect(0,0,W,H);grid.fill(0);cnt=0;full=false;ly_.forEach(l=>l.classList.remove('on'));pct.textContent='0%';render()});
  size();addEventListener('resize',size);
})();

/* estante: lombadas viram capa */
(function(){
  const B=[
   ['Facetas','Facetas de resina','resina','Feitas de forma artesanal, camada por camada, para reproduzir os detalhes de um dente natural.'],
   ['Laminados','Laminados cerâmicos','cer','Laminados produzidos em laboratório, usados em casos de renovação do sorriso e de troca de facetas antigas.'],
   ['Gengivoplastia','Gengivoplastia','gen','Ajuste do contorno da gengiva, realizado junto com as facetas em casos selecionados.'],
   ['Retrabalho','Retrabalho','ret','Troca de facetas e lentes antigas por novas, com ajuste de cor, formato, textura e proporção.'],
   ['Complexos','Casos complexos','cx','Troca de restaurações, coroa direta de resina sobre pino e reanatomização de dentes, como na agenesia de incisivo lateral.']];
  const sh=$('#shelf'),bk=$('#book');
  sh.innerHTML=B.map((b,i)=>`<button type="button" class="sp" data-k="${i}" role="tab" aria-label="${b[1]}"><b>${pad(i+1)}</b><span>${b[0]}</span></button>`).join('');
  function open(i){
    $$('.sp',sh).forEach((s,k)=>{s.classList.toggle('on',k===i);s.setAttribute('aria-selected',k===i)});
    const b=B[i];
    bk.innerHTML=`<div class="bk-c"><img src="m/s_${b[2]}.webp" alt="${b[1]}" width="540" height="675"></div><div class="bk-t"><h3>${b[1]}</h3><p>${b[3]}</p><a class="b-l" target="_blank" rel="noopener" href="${wa(['Olá, Dr. Igor! Tudo bem?','Tenho interesse em: '+b[1],'Quero agendar uma avaliação.'])}"><svg class="ic"><use href="#i-wa"/></svg>Perguntar sobre isso</a></div>`;
  }
  sh.addEventListener('click',e=>{const s=e.target.closest('.sp');if(s)open(+s.dataset.k)});
  open(0);
})();

/* odômetro */
(function(){
  const ods=$$('.od');
  ods.forEach(o=>{
    const v=o.dataset.v,dr=$('.dr',o);let h='';
    if(o.dataset.pre)h+=`<span class="x">${o.dataset.pre}</span>`;
    [...v].forEach(()=>{h+='<div class="dg"><ul>'+Array.from({length:40},(_,i)=>`<li>${i%10}</li>`).join('')+'</ul></div>'});
    if(o.dataset.suf)h+=`<span class="x">${o.dataset.suf}</span>`;
    dr.innerHTML=h;
  });
  const oi=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;oi.unobserve(e.target);
    const v=e.target.dataset.v;$$('.dg ul',e.target).forEach((u,i)=>{u.style.setProperty('--d',(i*.25)+'s');u.style.transform=`translateY(-${reduce?+v[i]:30+ +v[i]}em)`})}),{threshold:.6});
  ods.forEach(o=>oi.observe(o));
})();

/* depoimentos */
(function(){
  const T=[
   ['@gislaynemesquita','16/04/2026','DXMkBRbAJ6M','Trabalho maravilhoso! Procurei defeitos e não encontrei!','Comentário no Instagram'],
   ['@_gleydsonpaullo','05/06/2026','DZNf3v8lWLi','Gostei muito do resultado final, excelente trabalho! Profissional top.','Comentário no Instagram'],
   ['@renizyps','07/09/2026','Dc_Umv5IHBq','Fiquei muito feliz com o resultado! Obrigada.','Paciente, comentário no Instagram'],
   ['@aptrciaa','09/09/2026','DdFIDM-D_lR','Um verdadeiro show de naturalidade!','Comentário no Instagram'],
   ['@mariabetaniarebelo','16/04/2026','DXMkBRbAJ6M','Que perfeição teu trabalho, uma obra de arte!','Comentário no Instagram'],
   ['@monicaribeiro8','14/11/2026','DfuSbP3G7Sh','Perfeito, eu amei.','Comentário no Instagram'],
   ['@cristielealvess','30/01/2024','C2uaKTYLhFa','Trabalho muito bem elaborado, sem perder a naturalidade.','Comentário no Instagram'],
   ['@hayrlla_honda','19/10/2026','DesVHxvoFsW','Arrasou demais.','Comentário no Instagram'],
   ['@franciscofilho_pereira','28/08/2026','Dcll7QqlV2v','Um excelente trabalho.','Comentário no Instagram'],
   ['@donisettecarvalho','abr/2024','C6HmUM5O_KW','Estou super feliz com o resultado! Se precisarem de um profissional de confiança, recomendo muito o trabalho dele.','Paciente, em reel no Instagram']];
  const rl=$('#reel'),dots=$('#rdots');
  rl.innerHTML=T.map(t=>`<article class="rc"><div class="qm" aria-hidden="true">“</div><blockquote>${t[3]}</blockquote><div class="who"><div><b>${t[0]}</b><span>${t[4]} · ${t[1]}</span></div><a href="https://www.instagram.com/p/${t[2]}/" target="_blank" rel="noopener" aria-label="Ver o post de ${t[0]}"><svg class="ic"><use href="#i-arr"/></svg></a></div></article>`).join('');
  dots.innerHTML=T.map(()=>'<i></i>').join('');
  const cs=$$('.rc',rl),ds=$$('i',dots);let a=-1,vis=false,hold=0;
  function set(i){if(i===a)return;a=i;cs.forEach((c,k)=>c.classList.toggle('on',k===i));ds.forEach((d,k)=>{d.classList.remove('on');if(k===i){void d.offsetWidth;d.classList.add('on')}});$('#rcnt').textContent=(i+1)+' / '+T.length}
  function sc(){const r=rl.getBoundingClientRect(),c=r.left+r.width/2;let b=0,bd=1e9;cs.forEach((x,k)=>{const q=x.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-c);if(d<bd){bd=d;b=k}});set(b)}
  rl.addEventListener('scroll',sc,{passive:true});
  ['pointerdown','touchstart'].forEach(ev=>rl.addEventListener(ev,()=>{hold=Date.now()+9000},{passive:true}));
  setInterval(()=>{if(!vis||Date.now()<hold||reduce)return;const n=(a+1)%T.length,c=cs[n];rl.scrollTo({left:c.offsetLeft-(rl.clientWidth-c.clientWidth)/2,behavior:'smooth'})},6500);
  new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(rl);
  set(0);
})();

/* mapa: rota entre as cidades */
(function(){
  const rp=$('#rtp'),len=rp.getTotalLength(),dot=$('#rdot');
  rp.style.strokeDasharray=len;rp.style.strokeDashoffset=len;
  const map=$('#map');let vis=false;
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)rp.style.strokeDashoffset=0}).observe(map);
  (function f(t){if(vis){const k=(t/4200)%2,p=k<1?k:2-k,e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,q=rp.getPointAtLength(e*len);dot.setAttribute('cx',q.x);dot.setAttribute('cy',q.y)}requestAnimationFrame(f)})(0);
  const cs=$$('.city');
  function pick(n){cs.forEach(c=>c.classList.toggle('on',c.dataset.c===n))}
  cs.forEach(c=>c.addEventListener('click',()=>pick(c.dataset.c)));
  $$('.pn').forEach(p=>p.addEventListener('click',()=>pick(p.dataset.c)));
})();

/* perguntas */
(function(){
  const qs=$$('.qa');
  qs.forEach(q=>$('.qq',q).addEventListener('click',()=>{
    const o=!q.classList.contains('open');
    qs.forEach(x=>{x.classList.remove('open');$('.qq',x).setAttribute('aria-expanded',false)});
    if(o){q.classList.add('open');$('.qq',q).setAttribute('aria-expanded',true)}
  }));
})();

/* início */
function init(){buildThread();onScroll();setMenu(0)}
init();
addEventListener('load',()=>{buildThread();onScroll()});
addEventListener('resize',()=>{buildThread();onScroll()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{buildThread();onScroll()});
setTimeout(()=>{buildThread();onScroll()},1800);
})();
