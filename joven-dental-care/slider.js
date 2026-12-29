(() => {
  const box = document.querySelector('.slider');
  const slides = [...box.querySelectorAll('.slide')];
  const dots = box.querySelector('.dots');
  let now = 0, startX = null;

  function show(i) {
    now = (i + slides.length) % slides.length;
    slides.forEach((s, n) => { s.classList.toggle('on', n === now); s.classList.toggle('before', n < now); });
    [...dots.children].forEach((d, n) => d.setAttribute('aria-current', n === now));
  }
  slides.forEach((_, n) => {
    const d = document.createElement('button');
    d.type = 'button'; d.className = 'dot'; d.setAttribute('aria-label', `Show testimonial ${n + 1}`);
    d.onclick = () => show(n); dots.append(d);
  });
  box.querySelector('.prev').onclick = () => show(now - 1);
  box.querySelector('.next').onclick = () => show(now + 1);
  box.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(now - 1);
    if (e.key === 'ArrowRight') show(now + 1);
  });
  // swipe on phones, drag with a mouse
  box.addEventListener('dragstart', e => e.preventDefault());
  box.addEventListener('pointerdown', e => startX = e.clientX);
  box.addEventListener('pointerup', e => {
    const move = e.clientX - startX;
    if (startX !== null && Math.abs(move) > 50) show(now + (move < 0 ? 1 : -1));
    startX = null;
  });
  show(0);
})();
