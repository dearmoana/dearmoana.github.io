// 공통 포트폴리오 갤러리: data/*.js의 항목을 기존 슬라이드 구조로 표시합니다.
(function () {
  const mount = document.currentScript.parentElement;
  const items = window.portfolioItems || [];
  const fragment = document.createDocumentFragment();
  items.forEach((item, index) => {
    const slide = document.createElement('div');
    slide.className = 'swiper-slide item';
    const image = document.createElement('img');
    image.src = item.cover;
    image.loading = index < 8 ? 'eager' : 'lazy';
    image.decoding = 'async';
    image.alt = item.alt || (item.caption || '').replace(/<[^>]+>/g, '');
    if (item.image) {
      slide.dataset.src = item.image;
      slide.dataset.subHtml = item.detailCaption || item.caption || '';
      const link = document.createElement('a');
      link.href = '';
      const figure = document.createElement('figure');
      figure.append(image);
      const caption = document.createElement('div');
      caption.className = 'caption';
      // Local, author-maintained text supports the original span emphasis markup.
      caption.innerHTML = item.caption || '';
      link.append(figure, caption);
      slide.append(link);
    } else {
      slide.append(image);
    }
    fragment.append(slide);
  });
  mount.append(fragment);
  const script = document.currentScript;
  const dataScript = script.previousElementSibling;
  if (dataScript && dataScript.tagName === "SCRIPT") dataScript.remove();
  script.remove();
})();
