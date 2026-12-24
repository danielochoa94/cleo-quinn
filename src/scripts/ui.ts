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

const shop = document.querySelector<HTMLElement>('[data-shop-menu]')!;
for (const type of ['pointerleave', 'focusout']) shop.addEventListener(type, () => shop.classList.remove('shut'));

addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (shop.matches(':hover, :focus-within')) shop.classList.add('shut');
  if (menu.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
