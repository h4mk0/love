


const CFG={
 "startDate": "2026-07-01T00:00",
 "dateLabel": "١ / ٧ / ٢٠٢٦",
 "secretPhrase": "شقلوبة",
 "timeline": [
  {
   "t": "١ / ٧ — أول تعارف",
   "d": "اليوم اللي عرفتك فيه."
  },
  {
   "t": "١٢ / ٧ — بداية قصتنا",
   "d": "من هون بلشت الحكاية."
  },
  {
   "t": "٥ شهور بتجنن",
   "d": "فيها الحلوة والزعل والنكد والغيرة والضحك والاشتياق."
  },
  {
   "t": "عيد ميلادك",
   "d": "هدية مصممة مخصوص إلك 🎂"
  }
 ],
 "quiz": [
  {
   "q": "أنا مين؟",
   "o": [
    "عبودي",
    "برتقالة",
    "هلقلقلق"
   ],
   "a": 0
  }
 ]
};


const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let sound=false,AC;
function toast(t) {
  const e=$('#toast');
  e.textContent=t;
  e.classList.add('on');
  clearTimeout(e.t);
  e.t=setTimeout(()=>e.classList.remove('on'),3800)
}
function tone(f=660) {
  if(!sound)return;
  try {
    AC=AC||new AudioContext;
    const o=AC.createOscillator(),
    g=AC.createGain();
    o.frequency.value=f;
    g.gain.value=.05;
    o.connect(g);
    g.connect(AC.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.6);
    o.stop(AC.currentTime+.6)
  } catch(e) {}
}


const bg=$('#bg'),bx=bg.getContext('2d');
let W,H,stars=[],pet=[],vis=true;
function rs() {
  W=bg.width=innerWidth;
  H=bg.height=innerHeight;
  stars=Array.from({
    length:Math.min(170,W/3)
  },()=>({
    x:Math.random()*W,
    y:Math.random()*H,
    r:Math.random()*1.4+.3,
    p:Math.random()*6
  }));
  pet=Array.from({
    length:14
  },()=>({
    x:Math.random()*W,
    y:Math.random()*H,
    s:Math.random()*6+4,
    v:Math.random()*.5+.2,
    a:Math.random()*6
  }))
}
addEventListener('resize',rs);
rs();
function frame(t) {
  bx.clearRect(0,0,W,H);
  for(const s of stars) {
    bx.globalAlpha=.4+.6*Math.abs(Math.sin(t/900+s.p));
    bx.fillStyle='#fff';
    bx.beginPath();
    bx.arc(s.x,s.y,s.r,0,7);
    bx.fill()
  }
  bx.fillStyle='#ff9ec4';
  for(const p of pet) {
    p.y+=p.v;
    p.x+=Math.sin(t/1500+p.a)*.4;
    if(p.y>H+10) {
      p.y=-10;
      p.x=Math.random()*W
    }
    bx.globalAlpha=.35;
    bx.beginPath();
    bx.ellipse(p.x,p.y,p.s,p.s/2,p.a+t/2000,0,7);
    bx.fill()
  }
  if(!RM)requestAnimationFrame(frame)
}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&!RM)requestAnimationFrame(frame)
});


const seq=(ids,gap)=>ids.forEach((id,i)=>setTimeout(()=>$(id).classList.add('on'),gap*i+600));
seq(['#i1','#i2','#intro .heart','#enter'],2600);
$('#enter').onclick=()=>{
  $('#intro').classList.add('out');
  $('#main').hidden=false;
  document.body.style.overflow='';
  sound=false;
  setTimeout(()=>{
    $('#intro').style.display='none';
    typeHero();
    heartLoop()
  },1500)
};


const HT="بيوم ميلادك حبيت أعمللك هدية مميزة، مصممة مخصوص إلك. كل عام وانتي بألف خير يا شهد.";
let typed=false;
function typeHero() {
  if(typed)return;
  typed=true;
  const e=$('#typed');
  if(RM) {
    e.textContent=HT;
    return
  }
  let i=0;
  (function n() {
    e.textContent=HT.slice(0,++i);
    if(i<HT.length)setTimeout(n,45)
  })()
}
const hc=$('#hc'),hx=hc.getContext('2d'),P=[];
let ph=0,hOn=false;
for(let i=0;i<240;i++) {
  const a=i/240*6.283,
  tx=280+16*Math.pow(Math.sin(a),3)*11,
  ty=250-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))*11;
  P.push({
    x:Math.random()*560,
    y:Math.random()*560,
    tx,
    ty,
    s:Math.random()*2+1
  })
}
function heartLoop() {
  if(hOn)return;
  hOn=true;
  setInterval(()=>ph^=1,4200);
  (function f(t) {
    hx.clearRect(0,0,560,560);
    const b=1+.05*Math.sin(t/220);
    for(const p of P) {
      let gx=ph?p.tx:p.tx+Math.sin(t/700+p.s*9)*140,
      gy=ph?p.ty:p.ty+Math.cos(t/800+p.s*7)*140;
      p.x+=(gx-p.x)*.03;
      p.y+=(gy-p.y)*.03;
      hx.fillStyle=`hsl(${320+p.s*12},100%,${75}%)`;
      hx.shadowColor='#ff9ec4';
      hx.shadowBlur=12;
      hx.beginPath();
      hx.arc(280+(p.x-280)*b,280+(p.y-280)*b,p.s,0,7);
      hx.fill()
    }
    if(!RM||1)requestAnimationFrame(f)
  })(0)
}


let hk=0;
hc.onclick=()=>{
  tone(440);
  if(++hk===5) {
    hk=0;
    toast("سرّ: ربما لا تعلمين، لكن ذكرياتنا لسا بتضحّكني ♡")
  }
};
$('#sec1').onclick=()=>toast("رسالة: أنتِ أكثر إشراقًا من كل النجوم ✦");


$('#gs1').onclick=()=>toast("وصف: ضحكتكِ أجمل نور ✦");


setTimeout(()=>{
  const h=document.createElement('button');
  h.className='fh';
  h.textContent='♡';
  h.setAttribute('aria-label','سرّ');
  h.onclick=()=>{
    toast("قلب صغير: بتمنالك يومًا حلوًا ♡");
    h.remove()
  };
  document.body.appendChild(h)
},5000);


function openLetter(env,paper) {
  env.classList.add('open');
  paper.classList.add('open');
  tone(520);
  $$('#'+paper.id+' p').forEach((p,i)=>setTimeout(()=>p.classList.add('on'),RM?0:1200+i*1500))
}
$('#env').onclick=()=>openLetter($('#env'),$('#paper'));
$('#fenv').onclick=()=>openLetter($('#fenv'),$('#fpaper'));


let mem=[];
try {
  mem=JSON.parse(localStorage.getItem('mem')||'[]')
} catch(e) {}function renderTL() {
  const tl=$('#tl');
  tl.innerHTML='';
  [...CFG.timeline,...mem].forEach(m=>{
    const d=document.createElement('div');
    d.className='it glass';
    const h=document.createElement('h3'),
    p=document.createElement('p');
    h.textContent=m.t;
    p.textContent=m.d;
    d.append(h,p);
    tl.appendChild(d);
    io.observe(d)
  })
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting)e.target.classList.add('in')
}),{
  threshold:.2
});
$('#addb').onclick=()=>$('#af').classList.toggle('on');
$('#af').onsubmit=e=>{
  e.preventDefault();
  mem.push({
    t:$('#at').value,
    d:$('#ad').value
  });
  try {
    localStorage.setItem('mem',JSON.stringify(mem))
  } catch(x) {}e.target.reset();
  e.target.classList.remove('on');
  renderTL();
  toast("تم حفظ الذكرى ♡")
};
renderTL();


const R=["لأنك إنسانة طيبة.", "لأنك كيوت.", "لأنك عفوية.", "لأني ضحكت معك كثير.", "لأني جد مبسوط إني عرفتك.", "لأن ما في زيك.", "لأن ذكرياتك حلوة بقلبي."];
const sky=$('#sky');
R.forEach((t,i)=>{
  const a=i*2.399,
  r=.12+.36*Math.sqrt((i+1)/R.length),
  b=document.createElement('button');
  b.className='st';
  b.textContent='✦';
  b.setAttribute('aria-label','سبب');
  b.style.left=50+r*Math.cos(a)*100+'%';
  b.style.top=50+r*Math.sin(a)*100+'%';
  b.style.animationDelay=i*.3+'s';
  b.onclick=()=>{
    $$('.st.on').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');
    const k=sky.getBoundingClientRect(),
    q=b.getBoundingClientRect(),
    l=$('#ln');
    l.setAttribute('x1',k.width/2);
    l.setAttribute('y1',k.height/2);
    l.setAttribute('x2',q.left-k.left+15);
    l.setAttribute('y2',q.top-k.top+15);
    l.style.opacity=.8;
    $('#rmsg').textContent=t;
    tone(500+i*12)
  };
  sky.appendChild(b)
});


const BM=["كل عام وانتي بخير 🎂", "ضلّي اضحكي من قلبك.", "يا أحلى شهود.", "ذكرياتنا حلوة."];
function heartTap() {
  const h=$('#bh');
  h.style.animation='none';
  h.getBoundingClientRect();
  h.style.animation='beat 1s';
  $('#bm').textContent=BM[Math.random()*BM.length|0];
  tone(330);
  for(let i=0;i<10;i++) {
    const s=document.createElement('span');
    s.textContent='♡';
    const r=h.getBoundingClientRect();
    s.style.cssText=`position:fixed;z-index:9;color:#ff9ec4;left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;transition:1.6s;opacity:1;pointer-events:none`;
    document.body.appendChild(s);
    requestAnimationFrame(()=>{
      s.style.translate=`${(Math.random()-.5)*240}px ${-Math.random()*200}px`;
      s.style.opacity=0
    });
    setTimeout(()=>s.remove(),1700)
  }
}
$('#bh').onclick=heartTap;
$('#tm').onclick=heartTap;


const G=["بتمنى تكون سنتك أحلى سنة.", "بتمنى تحققي كل إشي بتتمنيه.", "بتمنى تضحكي من قلبك.", "بتمنى ما تشوفي زعل ولا ضيقة.", "بتمنى تضلي بنفس طيبتك.", "بتمنى تصيري أحسن شيف."];
const gd=$('#gd');
G.forEach(t=>{
  const f=document.createElement('button');
  f.className='fl';
  f.textContent='❀';
  f.setAttribute('aria-label','زهرة');
  f.onclick=()=>{
    f.classList.add('b');
    $('#gm').textContent=t;
    tone(600)
  };
  gd.appendChild(f)
});
const gr=document.createElement('button');
gr.className='gold';
gr.textContent='❀';
gr.setAttribute('aria-label','سرّ');
gr.onclick=()=>$('#gm').textContent="الزهرة الذهبية: كل عام وانتي بخير يا أحلى شهود ♡";
gd.appendChild(gr);


const T={
  a:"أنا بشكر ربي إني عرفت إنسانة زيك.",
  b:"أمنيتي الصغيرة: تضلي مبسوطة وين ما كنتي.",
  c:""
};
$('#chest').onclick=()=>{
  $('#chest').textContent='◇';
  $('#tr').classList.add('on');
  tone(700)
};
$$('#tr button').forEach(b=>b.onclick=()=>{
  if(b.dataset.t==='c')$('#co').classList.add('on');
  else $('#tm2').textContent=T[b.dataset.t]
});
$('#cx').onclick=()=>$('#co').classList.remove('on');


let qi=0,sc=0;
function showQ() {
  const q=CFG.quiz[qi],
  a=$('#qa');
  a.innerHTML='';
  if(!q) {
    $('#qq').innerHTML='';
    $('#qq').textContent=`أجبتِ إجابة صحيحة على ${sc} من ${CFG.quiz.length} — لكن الحب لا يُقاس بالدرجات ♡`;
    const b=document.createElement('button');
    b.textContent='ابدئي من جديد';
    b.onclick=()=>{
      qi=sc=0;
      showQ()
    };
    a.appendChild(b);
    return
  }
  $('#qq').textContent=q.q;
  q.o.forEach((o,i)=>{
    const b=document.createElement('button');
    b.textContent=o;
    b.onclick=()=>{
      b.classList.add('pk');
      tone(500);
      const ok=i===q.a;
      if(ok)sc++;
      $('#qq').textContent=ok?"أحسنتِ! جواب صح ♡":"لا يا مشاكسة، حاولي مرة ثانية ♡";
      setTimeout(()=>{
        qi++;
        showQ()
      },1400);
      $$('#qa button').forEach(x=>x.disabled=true)
    };
    a.appendChild(b)
  })
}
showQ();



const cn=$('#cn');
function cnt() {
  if(!CFG.startDate) {
    cn.innerHTML='<p style="grid-column:1/-1"> كل قصة تبدأ في يوم جميل ';
    return
  }
  let s=Math.max(0,(Date.now()-new Date(CFG.startDate))/1000|0);
  const v=[s/86400|0,s/3600%24|0,s/60%60|0,s%60],
  n=['يوم','ساعة','دقيقة','ثانية'];
  cn.innerHTML=v.map((x,i)=>`<div><b>${x}</b><span>${n[i]}</span></div>`).join('')
}
cnt();
setInterval(cnt,1000);


const wc=$('#wc'),wx=wc.getContext('2d');
let fw=[],wOn=false;
function burst(x,y) {
  const c=Math.random()*60+310;
  for(let i=0;i<70;i++) {
    const a=i/70*6.283,
    hx=16*Math.pow(Math.sin(a),3),
    hy=-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a));
    fw.push({
      x,
      y,
      vx:hx*.22,
      vy:hy*.22,
      l:1,
      c
    })
  }
}
function wl() {
  if(!wOn)return;
  wx.fillStyle='rgba(6,3,15,.2)';
  wx.fillRect(0,0,wc.width,wc.height);
  fw=fw.filter(p=>p.l>0);
  for(const p of fw) {
    p.x+=p.vx;
    p.y+=p.vy;
    p.vy+=.02;
    p.l-=.01;
    wx.fillStyle=`hsla(${p.c},100%,75%,${p.l})`;
    wx.beginPath();
    wx.arc(p.x,p.y,2,0,7);
    wx.fill()
  }
  requestAnimationFrame(wl)
}
$('#wish').onclick=()=>{
  $('#wo').classList.add('on');
  wc.width=innerWidth;
  wc.height=innerHeight;
  wOn=true;
  $('#w1').textContent='';
  $('#w2').textContent='';
  if(!RM)wl();
  else wx.clearRect(0,0,9999,9999);
  const iv=setInterval(()=>{
    if(!wOn)return clearInterval(iv);
    burst(Math.random()*wc.width*.8+wc.width*.1,Math.random()*wc.height*.5+80)
  },900);
  burst(wc.width/2,200);
  setTimeout(()=>$('#w1').textContent="لو استطاعت كل نجمة أن تمنحكِ أمنية، لما كفتكِ السماء على اتساعها.",1500);
  setTimeout(()=>$('#w2').textContent="أتمنى أن تحيطكِ السعادة والطمأنينة والأحلام الجميلة وكل الخير.",5500)
};
$('#wx').onclick=()=>{
  wOn=false;
  $('#wo').classList.remove('on')
};


let fs=false;
new IntersectionObserver(es=>{
  if(es[0].isIntersecting&&!fs) {
    fs=true;
    ['#f1','#f2','#f3','#f4','#f5','#f6','#f7'].forEach((id,i)=>setTimeout(()=>$(id).classList.add('on'),RM?0:i*2600+(i>4?2000:0)))
  }
},{
  threshold:.4
}).observe($('#fin'));
$('#again').onclick=()=>{
  fs=false;
  $$('#fin p').forEach(p=>p.classList.remove('on'));
  scrollTo({
    top:0,
    behavior:'smooth'
  })
};


let buf='';
addEventListener('keydown',e=>{
  buf=(buf+e.key).slice(-CFG.secretPhrase.length);
  if(buf===CFG.secretPhrase)toast("اكتشفتِ السرّ: شقلوبة ✦♡")
});


const au=$('#au');
au.src="firoz.mp3";
$('#mpb').onclick=()=>$('#mp').classList.toggle('min');
$('#pp').onclick=()=>{
  if(au.paused){au.play();$('#pp').textContent='❚❚';$('#disc').classList.add('sp');sound=true}
  else{au.pause();$('#pp').textContent='▶';$('#disc').classList.remove('sp')}
};
$('#mu').onclick=()=>{au.muted=!au.muted;sound=!au.muted;$('#mu').textContent=au.muted?'🔇':'🔊'};
$('#vo').oninput=e=>au.volume=e.target.value;
au.volume=.6;

(function(){
  const HP=t=>[16*Math.pow(Math.sin(t),3),-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))];
  const cv=$('#nc'),x=cv.getContext('2d');
  let last=null,hid=0,down=false;
  
  function fit(){const r=cv.getBoundingClientRect();if(r.width&&cv.width!==Math.round(r.width)){cv.width=r.width;cv.height=r.height}}
  new IntersectionObserver(e=>{if(e[0].isIntersecting)fit()}).observe(cv);
  function star(px,py){
    x.shadowColor='#ffe9a8';x.shadowBlur=14;x.fillStyle='#fff';
    x.beginPath();x.arc(px,py,2+Math.random()*2,0,7);x.fill();
    if(last){x.strokeStyle='rgba(236,210,155,.55)';x.lineWidth=1.2;x.beginPath();x.moveTo(last[0],last[1]);x.lineTo(px,py);x.stroke()}
    last=[px,py];
  }
  const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.onpointerdown=e=>{fit();down=true;last=null;cv.setPointerCapture(e.pointerId);star(...pos(e))};
  cv.onpointermove=e=>{if(!down)return;const p=pos(e);if(!last||Math.hypot(p[0]-last[0],p[1]-last[1])>14)star(...p)};
  cv.onpointerup=()=>{down=false;last=null};
  $('#nx').onclick=()=>{clearInterval(hid);x.clearRect(0,0,cv.width,cv.height);last=null};
  $('#nh').onclick=()=>{
    fit();clearInterval(hid);x.clearRect(0,0,cv.width,cv.height);last=null;
    let i=0;const n=48,s=Math.min(cv.width,cv.height)/36;
    hid=setInterval(()=>{const [a,b]=HP(i/n*6.2832);star(cv.width/2+a*s,cv.height/2-2+b*s);if(++i>n){clearInterval(hid);last=null}},60);
  };
})();


(function(){
  const cv=$('#ac'),x=cv.getContext('2d'),D=devicePixelRatio||1;
  $('#al').textContent=CFG.dateLabel+' ✦';
  let W,H,S=[],L=[],shots=[],vis=false,ready=false,run=false;
  function build(){
    
    let seed=[...CFG.startDate].reduce((a,ch)=>a+ch.charCodeAt(0)*7,0)>>>0;
    const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    W=cv.width=cv.clientWidth*D;H=cv.height=cv.clientHeight*D;
    for(let i=0;i<70;i++)S.push({x:rnd()*W,y:rnd()*H*.85,r:(rnd()*1.6+.6)*D,p:rnd()*6});
    S.forEach((a,i)=>{
      let b=null,bd=1e9;
      S.forEach((q,k)=>{const d=Math.hypot(a.x-q.x,a.y-q.y);if(k!==i&&d<bd){bd=d;b=q}});
      if(b&&bd<W*.2)L.push([a,b]);
    });
  }
  new IntersectionObserver(e=>{
    vis=e[0].isIntersecting;
    if(vis){if(!ready){build();ready=true}if(!run){run=true;requestAnimationFrame(draw)}}
  }).observe(cv);
  cv.onclick=e=>{const r=cv.getBoundingClientRect();shots.push({x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height-40*D,l:1})};
  function draw(t){
    if(!vis){run=false;return}
    x.clearRect(0,0,W,H);x.strokeStyle='rgba(205,187,255,.22)';x.lineWidth=D;
    L.forEach(([a,b])=>{x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()});
    S.forEach(s=>{x.globalAlpha=.5+.5*Math.abs(Math.sin(t/900+s.p));x.fillStyle='#fff';x.shadowColor='#cdbbff';x.shadowBlur=8;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});
    x.globalAlpha=1;
    for(let i=shots.length-1;i>=0;i--){
      const s=shots[i];s.x+=9*D;s.y+=5*D;s.l-=.02;
      if(s.l<=0){shots.splice(i,1);continue}
      const g=x.createLinearGradient(s.x,s.y,s.x-90*D,s.y-50*D);
      g.addColorStop(0,'rgba(255,233,168,'+s.l+')');g.addColorStop(1,'transparent');
      x.strokeStyle=g;x.lineWidth=2.5*D;x.beginPath();x.moveTo(s.x,s.y);x.lineTo(s.x-90*D,s.y-50*D);x.stroke();
    }
    requestAnimationFrame(draw);
  }
})();
