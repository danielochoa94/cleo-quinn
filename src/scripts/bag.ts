export interface BagItem {
  name: string;
  color?: string;
  price: number;
  preorder: boolean;
  href: string;
  tone: string;
  cutout: boolean;
  img: string;
}

const KEY = 'cq-bag';
const MAX = 9;
const items: Record<string, BagItem> = JSON.parse(document.getElementById('bag-items')!.textContent!);
const template = document.querySelector<HTMLTemplateElement>('#bag-line')!;
const dialog = document.querySelector<HTMLDialogElement>('#bag')!;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const all = (selector: string): NodeListOf<HTMLElement> => document.querySelectorAll<HTMLElement>(selector);

function load(): Map<string, number> {
  try {
    const saved: [string, number][] = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return new Map(saved.filter(([id, qty]) => id in items && qty >= 1 && qty <= MAX));
  } catch {
    return new Map();
  }
}

let bag = load();

function line(id: string, qty: number): HTMLElement {
  const item = items[id];
  const el = (template.content.cloneNode(true) as DocumentFragment).querySelector<HTMLElement>('li')!;
  const label = item.color ? `${item.name}, ${item.color}` : item.name;
  const art = el.querySelector<HTMLAnchorElement>('.line-art')!;
  const name = el.querySelector<HTMLAnchorElement>('.line-name')!;
  el.dataset.id = id;
  art.href = name.href = item.href;
  art.tabIndex = -1;
  art.classList.add(item.tone);
  art.classList.toggle('photo', !item.cutout);
  art.querySelector('img')!.src = item.img;
  name.textContent = item.name;
  el.querySelector('.line-meta')!.textContent = [item.color, item.preorder && 'Pre-order'].filter(Boolean).join(', ');
  el.querySelector('output')!.textContent = String(qty);
  el.querySelector('.line-price')!.textContent = `$${item.price * qty}`;
  el.querySelector('[data-step="-1"]')!.setAttribute('aria-label', qty === 1 ? `Remove ${label}` : `One fewer ${label}`);
  const more = el.querySelector<HTMLButtonElement>('[data-step="1"]')!;
  more.setAttribute('aria-label', `One more ${label}`);
  more.disabled = qty === MAX;
  return el;
}

function render(): void {
  const entries = [...bag];
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const total = entries.reduce((sum, [id, qty]) => sum + items[id].price * qty, 0);
  for (const el of all('[data-bag-lines]')) el.replaceChildren(...entries.map(([id, qty]) => line(id, qty)));
  for (const el of all('[data-bag-count]')) el.textContent = String(count);
  for (const el of all('[data-bag-total]')) el.textContent = `$${total}`;
  for (const el of all('[data-bag-empty]')) el.hidden = count > 0;
  for (const el of all('[data-bag-full]')) el.hidden = count === 0;
  for (const el of all('[data-bag-open]')) el.setAttribute('aria-label', `Open bag, ${count} ${count === 1 ? 'item' : 'items'}`);
}

function setQty(id: string, qty: number): void {
  if (qty < 1) bag.delete(id);
  else bag.set(id, Math.min(MAX, qty));
  try {
    localStorage.setItem(KEY, JSON.stringify([...bag]));
  } catch {
    // Storage can be blocked. The bag still works until the page changes.
  }
  render();
}

export function emptyBag(): void {
  for (const id of [...bag.keys()]) setQty(id, 0);
}

async function close(): Promise<void> {
  if (!still) await dialog.animate([{ translate: '0' }, { translate: '100%' }], { duration: 220, easing: 'ease-in' }).finished;
  dialog.close();
}

document.addEventListener('click', (e) => {
  const target = e.target as HTMLElement;
  if (target.closest('[data-bag-open]')) dialog.showModal();
  if (target === dialog || target.closest('[data-bag-close]')) void close();

  const step = target.closest<HTMLButtonElement>('.line [data-step]');
  if (step) {
    const list = step.closest<HTMLElement>('[data-bag-lines]')!;
    const id = step.closest<HTMLElement>('.line')!.dataset.id!;
    setQty(id, (bag.get(id) ?? 0) + Number(step.dataset.step));
    // Rendering replaces the pressed button, so hand focus to its replacement.
    const same = list.querySelector<HTMLElement>(`[data-id="${CSS.escape(id)}"] [data-step="${step.dataset.step}"]:enabled`);
    (same ?? list.querySelector<HTMLElement>('[data-step]') ?? dialog.querySelector<HTMLElement>('[data-bag-close]'))?.focus();
  }

  const add = target.closest<HTMLElement>('[data-add]');
  if (add) {
    const scope = add.closest<HTMLElement>('[data-product]')!;
    const color = scope.querySelector<HTMLInputElement>('[data-swatches] input:checked')?.value;
    const id = color ? `${add.dataset.add}|${color}` : add.dataset.add!;
    setQty(id, (bag.get(id) ?? 0) + Number(scope.querySelector('[data-qty] output')?.textContent ?? 1));
    dialog.showModal();
    for (const iris of all('.bag-iris')) iris.animate([{ scale: '1 1' }, { scale: '1.15 .08' }, { scale: '1 1' }], { duration: still ? 0 : 420, delay: 180 });
  }
});

dialog.addEventListener('cancel', (e) => {
  e.preventDefault();
  void close();
});
addEventListener('storage', (e) => {
  if (e.key !== KEY) return;
  bag = load();
  render();
});
addEventListener('pageshow', (e) => {
  if (!e.persisted) return;
  bag = load();
  if (dialog.open) dialog.close();
  render();
});
render();
