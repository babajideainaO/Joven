(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Sections swing into view as you scroll
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
    }), { threshold: 0.08 });
    document.querySelectorAll('main section > *').forEach(el => {
      el.classList.add('reveal'); seen.observe(el);
    });
  }

  // Photos tilt in 3D (mouse move, or finger press on phones)
  document.querySelectorAll('main figure').forEach(box => {
    const img = box.querySelector('img');
    box.classList.add('tilt');
    box.addEventListener('pointermove', e => {
      const r = box.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      img.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
    });
    ['pointerleave', 'pointerup', 'pointercancel'].forEach(type =>
      box.addEventListener(type, () => img.style.transform = ''));
  });
})();
