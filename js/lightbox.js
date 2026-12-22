// 바닐라 라이트박스: jQuery/lightGallery 없이 갤러리 상세 이미지를 크게 봅니다.
(function () {
  const gallery = document.getElementById('lightgallery');
  if (!gallery) return;

  const items = Array.from(gallery.querySelectorAll('.item[data-src]'));
  if (!items.length) return;

  const overlay = document.createElement('div');
  overlay.className = 'lightbox';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', '이미지 크게 보기');
  overlay.hidden = true;
  overlay.innerHTML = `
    <button type="button" class="lightbox-close" aria-label="닫기"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 5 14 14M19 5 5 19"/></svg></button>
    <button type="button" class="lightbox-prev" aria-label="이전 이미지"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg></button>
    <figure class="lightbox-figure">
      <img class="lightbox-img" alt="" />
      <figcaption class="lightbox-caption"></figcaption>
    </figure>
    <button type="button" class="lightbox-next" aria-label="다음 이미지"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button>
    <div class="lightbox-counter" aria-live="polite"></div>
  `;
  document.body.append(overlay);

  const img = overlay.querySelector('.lightbox-img');
  const caption = overlay.querySelector('.lightbox-caption');
  const counter = overlay.querySelector('.lightbox-counter');
  let index = 0;
  let lastFocus = null;

  function show(i) {
    index = (i + items.length) % items.length;
    const item = items[index];
    img.classList.remove('zoomed');
    img.src = item.dataset.src;
    const cover = item.querySelector('img');
    img.alt = cover ? cover.alt : '';
    caption.innerHTML = item.dataset.subHtml || '';
    caption.hidden = !caption.innerHTML;
    counter.textContent = `${index + 1} / ${items.length}`;
    // 이웃 이미지 미리 불러오기
    [index - 1, index + 1].forEach((n) => {
      const pre = new Image();
      pre.src = items[(n + items.length) % items.length].dataset.src;
    });
  }

  function open(i) {
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = 'hidden';
    show(i);
    overlay.querySelector('.lightbox-close').focus();
  }

  function close() {
    overlay.hidden = true;
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  // 스와이퍼 드래그 뒤의 클릭은 열지 않음
  let downX = 0;
  let downY = 0;
  gallery.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
  });
  items.forEach((item, i) => {
    item.addEventListener('click', (e) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      e.preventDefault();
      open(i);
    });
  });

  overlay.querySelector('.lightbox-close').addEventListener('click', close);
  overlay.querySelector('.lightbox-prev').addEventListener('click', () => show(index - 1));
  overlay.querySelector('.lightbox-next').addEventListener('click', () => show(index + 1));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });
  img.addEventListener('dblclick', () => img.classList.toggle('zoomed'));

  document.addEventListener('keydown', (e) => {
    if (overlay.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  let touchX = null;
  overlay.addEventListener('touchstart', (e) => {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  overlay.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) show(index + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });
})();
