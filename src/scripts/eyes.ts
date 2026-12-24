const eyes = [...document.querySelectorAll<SVGSVGElement>('[data-eye]')].map((svg) => ({
  svg,
  iris: svg.querySelector<SVGGElement>('[data-iris]')!,
}));

function look(iris: SVGGElement, x: number, y: number): void {
  iris.style.transform = `translate(${x * 190}px, ${y * 60}px)`;
}

function lookAt(clientX: number, clientY: number): void {
  for (const { svg, iris } of eyes) {
    const box = svg.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) continue;
    const dx = clientX - (box.left + box.width / 2);
    const dy = clientY - (box.top + box.height * 0.68);
    const reach = Math.max(1, Math.hypot(dx, dy) / (box.width * 0.6));
    look(iris, dx / (box.width * 0.6) / reach, dy / (box.width * 0.6) / reach);
  }
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let tracking = false;
  let queued = false;

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    tracking = true;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      lookAt(e.clientX, e.clientY);
    });
  }, { passive: true });
  addEventListener('pointerdown', (e) => lookAt(e.clientX, e.clientY), { passive: true });

  // Without a mouse, glance at the clip on the left, then the lotus on the right.
  const glances = [[-0.9, 0.3], [0.9, 0.3], [0, 0]];
  let step = 0;
  setInterval(() => {
    if (document.hidden) return;
    if (!tracking) {
      const [x, y] = glances[step++ % glances.length];
      for (const { iris } of eyes) look(iris, x, y);
    }
    for (const { svg } of eyes) {
      svg.classList.add('blink');
      setTimeout(() => svg.classList.remove('blink'), 170);
    }
  }, 3800);
}
