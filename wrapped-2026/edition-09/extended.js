window.WrappedMore = d => {
  'use strict';
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const btn=(label,extra='',strong=false)=>'<button type="button" class="button'+(strong?' strong':'')+'" '+extra+'>'+label+'</button>';
  const slug=(kind,title,label,body)=>'<section class="story ext-story ext-'+kind+'">'+(label?'<p class="eyebrow">'+label+'</p>':'')+'<h2 class="headline"><span class="slab">'+title+'</span></h2>'+body+'</section>';
  const list=a=>'<ol class="ext-list">'+a.map((v,i)=>'<li><span class="row-index" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><span>'+esc(v)+'</span></li>').join('')+'</ol>';
  const signed=n=>n<0?'−'+Math.abs(n):'+'+n;
  const topics=d.topics.map(x=>x.name);
  const archives={
    lessons:{records:d.lessonArchive.length?d.lessonArchive:topics, note:d.archiveLessonNote},
    grammar:{records:d.grammarArchive,note:'Grammar from the lesson records.'},
    phrases:{records:d.phraseArchive,note:d.wordCount+' distinct words and phrases from the lesson records.'}
  };
  let talk=-1, archive='lessons';
  const initialQuiz=()=>({index:0,correct:0,done:false,locked:false,previous:null});
  const quizzes={cipher:initialQuiz(),guess:initialQuiz()};
  function html(key){
    switch(key){
      case 'place':
        return '<figure class="immersive-place" tabindex="0" data-no-swipe aria-label="'+esc(d.place)+'" aria-describedby="place-description"><div class="immersive-image"><img src="'+esc(d.photo.src)+'" alt="'+esc(d.photo.alt)+'" draggable="false" fetchpriority="high"></div><span class="place-credit" aria-hidden="true">'+esc(d.photo.author)+' · '+esc(d.photo.license)+'</span><figcaption class="sr-only" id="place-description">'+esc(d.place)+' · Photo by '+esc(d.photo.author)+'. Drag to gently turn the picture. Use Back or Next, swipe up or down, or use the arrow keys to change slides.</figcaption></figure>';
      case 'talk':
        return slug(key,'Random Talk','NEW ACTIVITY OF THE YEAR',
          '<div class="ext-paper talk-box talk-scroll" id="talk-box" data-no-swipe></div>');
      case 'aura':
        return slug(key,'+ Aura Points','THE MOST SCIENTIFIC STATS OF THE YEAR',
          '<ul class="aura-list">'+d.aura.map((a,i)=>'<li style="--row:'+i+'"><strong>'+signed(a.points)+'</strong><span>'+esc(a.text)+'</span></li>').join('')+'</ul><p class="text-pad aura-total"><span>Total aura</span> <b>'+signed(d.aura.reduce((n,a)=>n+a.points,0))+'</b></p>');
      case 'grammar':
        return slug(key,'Top 5 Grammar','THE GRAMMAR CUT',
          '<div class="ext-scroll" tabindex="0" aria-label="Top grammar topics" data-no-swipe>'+list(d.grammarTop.slice(0,5))+'</div>'+(d.grammarIsDemo?'<p class="text-pad demo-note">Sample topics for this preview.</p>':''));
      case 'phrases':
        return slug(key,'Top 5 Words','THE VOCABULARY CUT',
          '<div class="ext-scroll" tabindex="0" aria-label="Top words" data-no-swipe>'+list(d.wordTop.slice(0,5))+'</div>'+(d.phraseIsDemo?'<p class="text-pad demo-note">Sample words for this preview.</p>':''));
      case 'guess':
        return slug(key,'Guess the Word','FIVE CLUES FROM YOUR LESSONS','<div id="cipher-box" class="ext-paper cipher-box guess-box"></div>');
      case 'cipher':
        return slug(key,'Word Cipher','FIVE CLUES, FIVE LOCKS','<div id="cipher-box" class="ext-paper cipher-box"></div>');
      case 'archive':
        return slug(key,'Your Year Archive','THE FULL CUT',
          '<div class="archive-tabs" role="group" aria-label="Archive sections">'+Object.keys(archives).map(k=>btn(k==='phrases'?'Words &amp; phrases':k[0].toUpperCase()+k.slice(1),'data-archive="'+k+'" aria-pressed="'+(k===archive)+'"')).join('')+'</div>'+
          '<p class="text-pad archive-note" id="archive-note"></p><div tabindex="0" class="ext-scroll archive-scroll" id="archive-records" aria-label="Year archive list" data-no-swipe></div><p class="text-pad credits">'+esc(d.place)+' photo: <a href="'+esc(d.photo.source)+'" target="_blank" rel="noopener noreferrer">'+esc(d.photo.author)+'</a> · <a href="'+esc(d.photo.licenseUrl)+'" target="_blank" rel="noopener noreferrer">'+esc(d.photo.license)+'</a> · cropped on screen.</p>');
      default:return '';
    }
  }
  function bind(key,root,navigate){
    if(key==='talk'){
      let role=-1,revealed=false;
      const box=root.querySelector('#talk-box');
      function paint(focus){
        const scene=d.talks[talk], selected=role>=0;
        box.innerHTML=!scene?
          '<p class="talk-prompt">Plot Twist Roulette</p><p>'+esc(d.newTalkIntro)+'</p>'+btn('Draw a scene','data-scene',true):
          '<p class="round">PLOT TWIST ROULETTE</p><p class="talk-prompt" tabindex="-1">'+esc(scene.title)+'</p><p>'+esc(scene.setup)+'</p><div class="talk-roles" role="group" aria-label="Choose a role">'+scene.roles.map((r,i)=>btn(esc(r),'data-role="'+i+'" aria-pressed="'+(role===i)+'"')).join('')+'</div>'+
          (selected?'<p>'+esc(scene.mission)+'</p>':'<p>Pick a character to play.</p>')+
          (revealed?'<p class="talk-twist" tabindex="-1"><b>Plot twist:</b> '+esc(scene.twist)+'</p>':'')+
          '<div class="talk-roles">'+(selected&&!revealed?btn('Reveal the twist','data-twist',true):'')+btn('New scene','data-scene')+'</div>';
        box.querySelector('[data-scene]').onclick=()=>{const options=d.talks.map((_,i)=>i).filter(i=>i!==talk);talk=options[Math.floor(Math.random()*options.length)]??0;role=-1;revealed=false;paint('.talk-prompt');};
        box.querySelectorAll('[data-role]').forEach(b=>b.onclick=()=>{role=+b.dataset.role;revealed=false;paint('[data-role="'+role+'"]');});
        const twist=box.querySelector('[data-twist]');
        if(twist)twist.onclick=()=>{revealed=true;paint('.talk-twist');};
        if(focus)box.querySelector(focus)?.focus();
      }
      paint();
    } else if(key==='archive'){
      const entries=root.querySelector('#archive-records'), note=root.querySelector('#archive-note'), tabs=[...root.querySelectorAll('[data-archive]')];
      const show=()=>{const active=archives[archive];tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.archive===archive)));note.textContent=active.note;entries.innerHTML=list(active.records);entries.scrollTop=0;entries.setAttribute('aria-label',archive+' archive list');};
      tabs.forEach(b=>b.onclick=()=>{archive=b.dataset.archive;show();});show();
    } else if(key==='cipher'||key==='guess')bindQuiz(root,key);
    else if(key==='place')window.WrappedPlace(root.querySelector('.immersive-place'),navigate);
  }
  function bindQuiz(root,mode){
    const box=root.querySelector('#cipher-box'), questions=d[mode], n=questions.length, quiz=quizzes[mode], guessing=mode==='guess';
    const paint=()=>{
      if(quiz.done){
        box.innerHTML='<p class="round">'+(guessing?'GUESSING COMPLETE':'DECODE COMPLETE')+'</p><p class="cipher-code">'+quiz.correct+'/'+n+'</p><p>'+(guessing?'Answers guessed without revealing.':'Locks cracked without revealing.')+'</p>'+btn('Play again','id="retry-cipher"',true);
        box.querySelector('#retry-cipher').onclick=()=>{Object.assign(quiz,initialQuiz());paint();box.querySelector('input').focus();};
        return;
      }
      const q=questions[quiz.index];
      box.innerHTML='<p class="round">'+(guessing?'CLUE ':'LOCK ')+(quiz.index+1)+' OF '+n+'</p>'+
        (guessing?'<p class="guess-clue">'+esc(q.clue)+'</p>':'<p class="cipher-code">'+esc(q.code)+'</p><p>Unscramble the word or phrase.</p>')+
        '<form id="cipher-form"><label class="sr-only" for="cipher-answer">'+(guessing?'Your guess':'Decoded word')+'</label><input id="cipher-answer" name="word" placeholder="Type your word" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="24" required><button class="button strong" type="submit">Check</button></form>'+
        '<div class="cipher-actions">'+btn('Hint','id="word-hint" aria-expanded="false" aria-controls="hint-text"')+btn('Reveal','id="word-reveal"')+btn('Next word','id="word-next" hidden',true)+'</div><p id="hint-text" hidden>'+esc(q.hint)+'</p><p class="cipher-result" role="status"></p>';
      const input=box.querySelector('input'), form=box.querySelector('form'), result=box.querySelector('.cipher-result'), hint=box.querySelector('#word-hint'), reveal=box.querySelector('#word-reveal'), next=box.querySelector('#word-next');
      hint.onclick=()=>{box.querySelector('#hint-text').hidden=false;hint.setAttribute('aria-expanded','true');};
      function lockUi(){result.textContent=quiz.previous?(guessing?'Correct! ':'Cracked! ')+q.word.toUpperCase():'The word was '+q.word.toUpperCase()+'.';input.disabled=true;form.querySelector('button').disabled=true;reveal.hidden=true;next.hidden=false;next.textContent=quiz.index+1===n?'See my score':'Next word';}
      function unlock(correct){if(quiz.locked)return;quiz.locked=true;quiz.previous=correct;if(correct)quiz.correct++;lockUi();next.focus();}
      if(quiz.locked)lockUi();
      form.onsubmit=e=>{e.preventDefault();if(quiz.locked)return;const canonical=t=>t.toLowerCase().replace(/[\s\-–]+/g,'');const value=canonical(input.value);if(value===canonical(q.word))unlock(true);else result.textContent='Not quite. Try again, or tap Hint.';};
      reveal.onclick=()=>unlock(false);
      next.onclick=()=>{if(!quiz.locked)return;quiz.index++;quiz.done=quiz.index===n;quiz.locked=false;quiz.previous=null;paint();box.querySelector('input,#retry-cipher').focus();};
    };
    paint();
  }
  return {html,bind};
};
