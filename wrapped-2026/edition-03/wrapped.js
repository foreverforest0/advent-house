window.startWrapped = () => {
  'use strict';
  const d=window.RECAP, extended=window.WrappedMore(d);
  const pages=[
    ['Welcome','intro','welcome'],['Top 5 Lessons','concentric','topics'],
    ['Top 5 Grammar','concentric','grammar'],['Top 5 Words','flip','phrases'],
    ['Analog Receipt','checkers','print'],['Your English Place','concentric','place'],
    ['Guess the Word','flip','guess'],['Plot Twist of the Year','intro','milestone'],['New Activity of the Year','intro','plot'],
    ['Aura Points','checkers','aura'],['Word Cipher','checkers','cipher'],
    ['Choose Your 2027 Sequel','flip','sequel'],['Your Year Archive','concentric','archive']
  ];
  const plot=d.scratch;
  const deck=document.querySelector('#deck'), screen=document.querySelector('#screen'), frame=document.querySelector('#motion'),
        back=document.querySelector('#back'), next=document.querySelector('#next'), progress=document.querySelector('#progress');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  let n=0, levelUnlocked=false, unlocked=false, talkOpen=false, printed=false, choice=-1, flipped=new Set(), touch=null;
  const printer=new Audio('media/receipt-printer.mp3');
  printer.preload='auto';printer.volume=.6;
  function show(index){
    printer.pause();
    n=(index+pages.length)%pages.length;
    const [title, background, key]=pages[n];
    deck.dataset.story=String(n);
    deck.dataset.slide=key;
    frame.hidden=key==='place';
    const media='scenes/'+background;
    const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    frame.pause();frame.removeAttribute('src');frame.poster=media+'.webp';frame.loop=n!==0;
    frame.load();
    if(animate&&key!=='place'){frame.src=media+'.mp4';frame.play().catch(()=>{});}
    progress.replaceChildren(...pages.map(([t],i)=>{
      const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',t);
      if(i===n)b.setAttribute('aria-current','step');
      b.onclick=()=>show(i);return b;
    }));
    back.disabled=n===0;next.textContent=n===pages.length-1?'Replay':'Next';
    const name=esc(d.name);
    const originals=[
      '<section class="story welcome"><p class="eyebrow">YOUR 2026 IN ENGLISH</p><h1 class="headline"><span class="slab">Let’s dive deep into your wrapped, '+name+'</span></h1><p class="text-pad">'+esc(d.welcomeLine)+'</p></section>',
      '<section class="story"><p class="eyebrow">NEW ACTIVITY OF THE YEAR</p><h2 class="headline"><span class="slab">Your English superpower.</span></h2><div id="reveal-box"><span class="unlock" '+(unlocked?'':'aria-hidden="true"')+'>'+esc(plot.answer)+'</span>'+(unlocked?'':'<canvas id="scratch" aria-hidden="true"></canvas>')+'</div><p class="text-pad" id="reveal-message" role="status">'+esc(unlocked?plot.after:plot.before)+'</p><button class="button" type="button" id="reveal" '+(unlocked?'hidden':'')+'>Reveal</button><button class="button strong" type="button" id="play-talk" '+(unlocked?'':'hidden')+'>Play Random Talk</button></section>',
      '<section class="story"><h2 class="headline"><span class="slab">Analog Receipt</span></h2><button class="button strong" type="button" id="print">'+(printed?'Print again':'Print my year')+'</button><div class="receipt" id="receipt" '+(printed?'':'hidden')+'><div class="slot"></div><div class="feed '+(printed?'printed':'')+'"><div class="paper"><div class="receipt-total">'+d.lessons+' <span>lessons</span></div><dl><div><dt>'+d.wordCountLabel+'</dt><dd>'+esc(d.wordCount??'—')+'</dd></div><div><dt>'+esc(d.topicCountLabel)+'</dt><dd>'+esc(d.topicCount??d.topics.length)+'</dd></div></dl></div></div></div></section>',
      '<section class="story quiz ext-story"><h2 class="headline"><span class="slab">Top 5 Lessons</span></h2><p class="text-pad">Guess the lesson. Tap a clue to flip.</p><div class="topic-rows topic-scroll">'+d.topics.map((q,i)=>'<button class="topic" type="button" data-i="'+i+'" aria-pressed="'+flipped.has(i)+'"><span class="turn"><span class="face clue"><b>0'+(i+1)+'</b>'+esc(q.clue)+'</span><span class="face answer"><b>'+esc(q.name)+'</b><span>'+esc(q.phrase)+'</span></span></span></button>').join('')+'</div></section>',
      '<section class="story ext-story sequel"><h2 class="headline"><span class="slab">Choose your 2027 sequel.</span></h2><p class="text-pad">What do you want more of next season?</p><div class="options sequel-options">'+d.sequels.map((q,i)=>'<button class="button" type="button" aria-pressed="'+(i===choice)+'" data-sequel="'+i+'"><strong>'+esc(q.title)+'</strong><span>'+esc(q.tag)+'</span></button>').join('')+'</div><div class="cover" '+(choice<0?'hidden':'')+' aria-live="polite"><small>NEXT SEASON · '+name+'</small><p>'+esc(d.sequels[choice]?.title??'')+'</p></div></section>'
    ];
    const oldKeys=['welcome','plot','print','topics','sequel'], oi=oldKeys.indexOf(key);
    if(key==='milestone'){
      screen.innerHTML='<section class="story"><p class="eyebrow">YOUR BIGGEST MILESTONE</p><h2 class="headline"><span class="slab">Plot twist of the year.</span></h2><div id="reveal-box"><span class="unlock" '+(levelUnlocked?'':'aria-hidden="true"')+'>'+esc(d.to)+'</span>'+(levelUnlocked?'':'<canvas id="scratch" aria-hidden="true"></canvas>')+'</div><p class="text-pad" id="reveal-message" role="status">'+(levelUnlocked?esc(d.to)+' unlocked.':'Scratch off the old level.')+'</p><button class="button" type="button" id="reveal" '+(levelUnlocked?'hidden':'')+'>Reveal</button></section>';
      bindLevel();
    } else if(key==='plot'&&talkOpen){
      showTalk();
    } else if(oi>=0){
      screen.innerHTML=originals[oi];
      [()=>{},bindScratch,bindPrint,bindFlip,bindSequel][oi]();
    } else {
      screen.innerHTML=extended.html(key);
      extended.bind(key,screen,delta=>show(n+delta));
    }
    deck.setAttribute('aria-label',(n+1)+' of '+pages.length+': '+title);
    if(key==='place')screen.querySelector('.immersive-place').focus({preventScroll:true});
    else if(document.activeElement===document.body&&index!==0)next.focus({preventScroll:true});

  }
  function showTalk(){
    screen.innerHTML=extended.html('talk');
    extended.bind('talk',screen);
    screen.querySelector('h2').setAttribute('tabindex','-1');
    screen.querySelector('h2').focus({preventScroll:true});
  }
  function bindScratch(){
    const reveal=screen.querySelector('#reveal'), canvas=screen.querySelector('#scratch'), play=screen.querySelector('#play-talk');
    play.onclick=()=>{talkOpen=true;showTalk();};
    if(!canvas)return;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    function finish(){
      if(unlocked)return;
      unlocked=true;canvas.remove();
      screen.querySelector('#reveal-box').classList.add('revealed');
      screen.querySelector('.unlock').removeAttribute('aria-hidden');
      screen.querySelector('#reveal-message').textContent=plot.after;
      play.hidden=false;
      if(document.activeElement===reveal)play.focus();
      reveal.hidden=true;
    }
    const size=()=>{
      const b=canvas.getBoundingClientRect();canvas.width=Math.ceil(b.width);canvas.height=Math.ceil(b.height);
      ctx.globalCompositeOperation='source-over';ctx.fillStyle='#99f';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#000';ctx.font=Math.round(canvas.height*.55)+'px Dela, sans-serif';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(plot.cover,canvas.width/2,canvas.height*.49,canvas.width*.85);
      ctx.globalCompositeOperation='destination-out';
      ctx.lineWidth=Math.max(29,canvas.width/7);ctx.lineCap='round';
    };
    document.fonts.ready.then(()=>{if(canvas.isConnected)size();});size();
    reveal.onclick=finish;
    let last=null,moves=0;
    function draw(e){
      const r=canvas.getBoundingClientRect(), x=(e.clientX-r.left)*canvas.width/r.width, y=(e.clientY-r.top)*canvas.height/r.height;
      ctx.beginPath();ctx.moveTo(last?.x??x,last?.y??y);ctx.lineTo(last?x:x+.05,y);ctx.stroke();last={x,y};
    }
    function check(){const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;let empty=0,total=0;for(let i=3;i<data.length;i+=52){total++;if(data[i]<20)empty++;}if(empty/total>.38)finish();}
    canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);draw(e);};
    canvas.onpointermove=e=>{if(last){draw(e);if(++moves%7===0)check();}};
    canvas.onpointerup=()=>{last=null;check();};canvas.onpointercancel=()=>{last=null;};
  }
  function bindLevel(){
    const reveal=screen.querySelector('#reveal'), canvas=screen.querySelector('#scratch');
    if(!canvas)return;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    function finish(){
      if(levelUnlocked)return;
      levelUnlocked=true;canvas.remove();
      screen.querySelector('#reveal-box').classList.add('revealed');
      screen.querySelector('.unlock').removeAttribute('aria-hidden');
      screen.querySelector('#reveal-message').textContent=d.to+' unlocked!';
      if(document.activeElement===reveal)next.focus();
      reveal.hidden=true;
    }
    const size=()=>{
      const b=canvas.getBoundingClientRect();canvas.width=Math.ceil(b.width);canvas.height=Math.ceil(b.height);
      ctx.globalCompositeOperation='source-over';ctx.fillStyle='#99f';ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle='#000';ctx.font=Math.round(canvas.height*.55)+'px Dela, sans-serif';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(d.from,canvas.width/2,canvas.height*.49);
      ctx.globalCompositeOperation='destination-out';
      ctx.lineWidth=Math.max(29,canvas.width/7);ctx.lineCap='round';
    };
    document.fonts.ready.then(()=>{if(canvas.isConnected)size();});size();
    reveal.onclick=finish;
    let last=null,moves=0;
    function draw(e){
      const r=canvas.getBoundingClientRect(), x=(e.clientX-r.left)*canvas.width/r.width, y=(e.clientY-r.top)*canvas.height/r.height;
      ctx.beginPath();ctx.moveTo(last?.x??x,last?.y??y);ctx.lineTo(last?x:x+.05,y);ctx.stroke();last={x,y};
    }
    function check(){const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;let empty=0,total=0;for(let i=3;i<data.length;i+=52){total++;if(data[i]<20)empty++;}if(empty/total>.38)finish();}
    canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);draw(e);};
    canvas.onpointermove=e=>{if(last){draw(e);if(++moves%7===0)check();}};
    canvas.onpointerup=()=>{last=null;check();};canvas.onpointercancel=()=>{last=null;};
  }
  function bindPrint(){
    const receipt=screen.querySelector('#receipt'), feed=receipt.querySelector('.feed'), b=screen.querySelector('#print');
    b.onclick=()=>{printer.pause();printer.currentTime=0;printer.play().catch(()=>{});printed=true;receipt.hidden=false;feed.classList.remove('printed');void feed.offsetWidth;feed.classList.add('printed');b.textContent='Print again';};
  }
  function bindFlip(){
    screen.querySelectorAll('.topic').forEach(b=>b.onclick=()=>{
      const i=+b.dataset.i;
      if(flipped.has(i))flipped.delete(i);else flipped.add(i);
      b.setAttribute('aria-pressed',String(flipped.has(i)));
    });
  }
  function bindSequel(){
    const cover=screen.querySelector('.cover'), buttons=[...screen.querySelectorAll('[data-sequel]')];
    const gloss=()=>{cover.classList.remove('gloss');void cover.offsetWidth;cover.classList.add('gloss');};
    buttons.forEach(b=>b.onclick=()=>{
      choice=+b.dataset.sequel;buttons.forEach((v,i)=>v.setAttribute('aria-pressed',String(i===choice)));
      cover.hidden=false;cover.querySelector('p').textContent=d.sequels[choice].title;gloss();
    });
    cover.onclick=gloss;
    const quiet=matchMedia('(prefers-reduced-motion: reduce)');
    cover.onpointermove=e=>{
      if(e.pointerType!=='mouse'||quiet.matches)return;
      const r=cover.getBoundingClientRect();
      cover.style.transform='perspective(500px) rotateY('+((e.clientX-r.left-r.width/2)/r.width*14)+'deg)';
    };
    cover.onpointerleave=()=>cover.style.transform='';
  }
  back.onclick=()=>show(n-1);next.onclick=()=>show(n+1);
  document.addEventListener('keydown',e=>{if(e.defaultPrevented||e.target.closest('input,textarea,select,[data-no-swipe]'))return;if(e.key==='ArrowRight')show(n+1);if(e.key==='ArrowLeft'&&n>0)show(n-1);});
  deck.addEventListener('touchstart',e=>{if(e.target.closest('button,canvas,[data-no-swipe]'))return;const t=e.changedTouches[0];touch={x:t.clientX,y:t.clientY};},{passive:true});
  deck.addEventListener('touchend',e=>{if(!touch)return;const t=e.changedTouches[0], dx=t.clientX-touch.x, dy=t.clientY-touch.y;touch=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0)show(n+1);else if(n>0)show(n-1);}},{passive:true});
  show(0);
};
