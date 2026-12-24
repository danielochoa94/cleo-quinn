for (const group of document.querySelectorAll<HTMLElement>('[data-swatches]')) {
  const scope = group.closest('article')!;
  const sync = (): void => {
    const color = group.querySelector<HTMLInputElement>('input:checked')?.value;
    for (const img of scope.querySelectorAll<HTMLElement>('[data-color]')) img.hidden = img.dataset.color !== color;
  };
  group.addEventListener('change', sync);
  sync();
}

const menu = document.querySelector<HTMLDetailsElement>('details.menu');
menu?.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('a')) menu.open = false;
});
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
  }
});
