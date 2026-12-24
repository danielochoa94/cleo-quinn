const product = document.querySelector<HTMLElement>('.product')!;
const track = product.querySelector<HTMLElement>('[data-track]')!;
const slides = [...track.children] as HTMLElement[];
const thumbs = [...product.querySelectorAll<HTMLButtonElement>('[data-thumb]')];
const arrows = [...product.querySelectorAll<HTMLButtonElement>('[data-slide]')];
const behavior: ScrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
let index = 0;

function show(i: number): void {
  track.scrollTo({ left: slides[i].offsetLeft, behavior });
}

function mark(): void {
  index = Math.round(track.scrollLeft / track.clientWidth);
  thumbs.forEach((thumb, i) => (i === index ? thumb.setAttribute('aria-current', 'true') : thumb.removeAttribute('aria-current')));
  slides.forEach((slide, i) => (slide.inert = i !== index));
}

track.addEventListener('scroll', mark, { passive: true });
thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)));
for (const arrow of arrows) {
  arrow.addEventListener('click', () => show((index + Number(arrow.dataset.slide) + slides.length) % slides.length));
}
// The first picture is the one that changes color, so bring it back when a color is picked.
product.querySelector('[data-swatches]')?.addEventListener('change', () => {
  if (slides[0].querySelector('[data-color]')) show(0);
});
mark();

const qty = product.querySelector<HTMLElement>('[data-qty]')!;
const output = qty.querySelector('output')!;
const total = product.querySelector<HTMLElement>('[data-total]')!;
qty.addEventListener('click', (e) => {
  const step = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-step]');
  if (!step) return;
  const n = Math.min(9, Math.max(1, Number(output.textContent) + Number(step.dataset.step)));
  output.textContent = String(n);
  total.textContent = `$${Number(total.dataset.total) * n}`;
});
