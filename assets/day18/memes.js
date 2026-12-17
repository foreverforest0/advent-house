(function () {
  'use strict';
  const base = 'assets/day18/';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  function picture(m, i, compact = false) {
    const source = compact ? '' : m.lines.map((line, j) => '<span class="mc-line mc-line-' + j + '">' + esc(line) + '</span>').join('');
    return '<figure class="mc-picture mc-' + esc(m.layout || 'standard') + (compact ? ' mc-compact' : '') + '">' +
      '<img src="' + base + esc(m.file) + '" alt="' + esc(m.alt) + '" decoding="async">' +
      '<figcaption ' + (compact ? 'lang="en" id="mc-board-caption-' + (i + 1) + '" class="mc-source mc-en"' : 'lang="ru" class="mc-source"') + '>' + source + '</figcaption>' +
      '<span class="mc-badge" aria-hidden="true">' + (i + 1) + '</span></figure>';
  }
  function html(d, heading) {
    return '<section class="translation-lesson">' + heading + '<p class="tp-text">' + esc(d.task) + '</p>' +
      '<div class="mc-workspace"><picture class="mc-gif"><source media="(prefers-reduced-motion: reduce)" srcset="' + base + 'tree-still.png"><img src="' + base + 'tree-scene.gif" alt="Snow falls outside while someone decorates a Christmas tree." width="540" height="366"></picture><section class="mc-editor" aria-label="Meme carousel">' +
      '<div class="mc-stage" role="group" aria-roledescription="carousel" aria-label="Russian New Year memes"></div>' +
      '<div class="mc-nav"><button type="button" class="mc-prev" aria-label="Previous meme">‹</button><div class="mc-dots"></div>' +
      '<button type="button" class="mc-next" aria-label="Next meme">›</button></div>' +
      '<label for="mc-answer">Your English caption</label><textarea id="mc-answer" maxlength="1000" placeholder="Write your translation…"></textarea>' +
      '<p class="mc-status" role="status"></p></section>' +
      '<aside class="mc-aside">' +
      '<section class="mc-board" aria-label="Your meme board"><h3>Your meme board <span class="mc-count"></span></h3>' +
      '<p class="mc-empty">Write a caption to pin your first meme here.</p><div class="mc-pins"></div></section></aside></div></section>';
  }
  function mount(root, memes, account) {
    let current = 0, touch = null;
    const find = x => root.querySelector(x);
    const stage = find('.mc-stage'), input = find('#mc-answer'), status = find('.mc-status');
    const pins = find('.mc-pins'), count = find('.mc-count'), blank = find('.mc-empty');
    const prev = find('.mc-prev'), next = find('.mc-next'), dots = find('.mc-dots');
    const prefix = 'meme.18.translation.';
    const saved = memes.map((_, i) => {const a = account.read(prefix + (i + 1), ''); return typeof a === 'string' ? a : '';});
    const boardItems = new Map();
    function syncBoard(i, animated) {
      let card = boardItems.get(i);
      if (saved[i].trim()) {
        if (!card) {
          card = document.createElement('button');
          card.type = 'button'; card.className = 'mc-pin' + (animated ? ' mc-new' : '');
          card.setAttribute('aria-label', 'Edit translation for meme ' + (i + 1));
          card.setAttribute('aria-describedby', 'mc-board-caption-' + (i + 1));
          card.innerHTML = picture(memes[i], i, true);
          card.addEventListener('click', () => { show(i); input.focus({preventScroll:true}); if (matchMedia('(max-width: 720px)').matches) input.scrollIntoView({block:'center'}); });
          const later = [...boardItems.keys()].sort((a,b)=>a-b).find(k=>k>i);
          pins.insertBefore(card, later === undefined ? null : boardItems.get(later));
          boardItems.set(i, card);
        }
        card.querySelector('.mc-en').textContent = saved[i].trim();
      } else if (card) {
        card.remove(); boardItems.delete(i);
      }
      blank.hidden = boardItems.size > 0;
      count.textContent = boardItems.size + '/' + memes.length;
    }
    function show(i) {
      current = (i + memes.length) % memes.length;
      stage.innerHTML = picture(memes[current], current);
      input.value = saved[current];
      input.setAttribute('aria-label', 'Your English caption for meme ' + (current + 1));
      status.textContent = saved[current].trim() ? 'On your board.' : '';
      dots.querySelectorAll('button').forEach((b, j) => b.setAttribute('aria-current', j===current ? 'true' : 'false'));
    }
    memes.forEach((_, i) => {
      const b = document.createElement('button');
      b.type='button'; b.className='mc-dot'; b.setAttribute('aria-label','Go to meme '+(i+1));
      b.addEventListener('click',()=>show(i)); dots.append(b);
      syncBoard(i,false);
    });
    prev.addEventListener('click',()=>show(current-1));
    next.addEventListener('click',()=>show(current+1));
    find('.mc-nav').addEventListener('keydown', e => {
      if (e.key==='ArrowLeft'||e.key==='ArrowRight') {e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));}
    });
    stage.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen') touch = {x:e.clientX,y:e.clientY}; });
    stage.addEventListener('pointercancel', () => { touch = null; });
    stage.addEventListener('pointerup', e => {
      if (!touch) return;
      const dx=e.clientX-touch.x, dy=e.clientY-touch.y;
      touch=null;
      if (Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.3) show(current+(dx<0?1:-1));
    });
    input.addEventListener('input', () => {
      const i = current;
      saved[i] = input.value;
      account.save(prefix + (i + 1), saved[i]);
      syncBoard(i, true);
      status.textContent = saved[i].trim() ? 'On your board.' : '';
    });
    show(0);
  }
  window.AdventMemeCarousel = {html, mount};
})();
