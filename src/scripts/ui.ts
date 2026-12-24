for (const group of document.querySelectorAll<HTMLElement>('[data-swatches]')) {
  const scope = group.closest<HTMLElement>('[data-product]')!;
  const sync = (): void => {
    const input = group.querySelector<HTMLInputElement>('input:checked')!;
    for (const img of scope.querySelectorAll<HTMLElement>('[data-color]')) img.hidden = img.dataset.color !== input.value;
    for (const el of scope.querySelectorAll<HTMLElement>('[data-tone]')) el.dataset.tone = input.dataset.colorTone;
    for (const el of scope.querySelectorAll<HTMLElement>('[data-color-name]')) el.textContent = input.value;
    for (const el of scope.querySelectorAll<HTMLElement>('[data-shown-in]')) el.hidden = el.dataset.shownIn === input.value;
  };
  group.addEventListener('change', () => {
    scope.classList.add('swapped');
    sync();
  });
  sync();
}

const menu = document.querySelector<HTMLDetailsElement>('details.menu')!;
menu.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) menu.open = false;
});

const header = document.querySelector<HTMLElement>('header.site')!;
const shop = header.querySelector<HTMLElement>('[data-shop-menu]')!;
const shopLink = shop.querySelector<HTMLElement>('a')!;
let timer = 0;

function setShop(open: boolean, delay = 0): void {
  clearTimeout(timer);
  timer = setTimeout(() => shop.classList.toggle('open', open), delay);
}

// Crossing the header or a neighboring link on the way to the panel shouldn't close it, so only a pause there does.
header.addEventListener('pointerover', (e) => {
  if (e.pointerType !== 'mouse') return;
  const target = e.target as HTMLElement;
  if (shop.contains(target)) setShop(true, shop.classList.contains('open') ? 0 : 60);
  else if (target.closest('a, button')) setShop(false, 500);
  else if (shop.classList.contains('open')) clearTimeout(timer);
});
header.addEventListener('pointerleave', () => setShop(false, 450));
shop.addEventListener('focusin', () => {
  if (shop.matches(':has(:focus-visible)')) setShop(true);
});
shop.addEventListener('focusout', (e) => {
  if (!shop.contains(e.relatedTarget as Node | null) && !shop.matches(':hover')) setShop(false);
});

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (shop.classList.contains('open')) {
    if (shop.contains(document.activeElement)) shopLink.focus();
    setShop(false);
  }
  if (menu.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
