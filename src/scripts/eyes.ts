type Ease = (t: number) => number;

const easeOut: Ease = (t) => 1 - (1 - t) ** 3;
const easeBack: Ease = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;
const wait = (ms: number): Promise<void> => new Promise((done) => setTimeout(done, ms));

// How far each lash rides down with the lid: the lid's own travel at that lash's position on the curve.
const LASH_TRAVEL = [0.25, 0.43, 0.5, 0.43, 0.25];

class Eye {
  readonly svg: SVGSVGElement;
  busy = false;
  asleep = false;
  private readonly iris: SVGGElement;
  private readonly lids: SVGPathElement[];
  private readonly lashes: SVGPathElement[];
  private openness = 1;

  constructor(svg: SVGSVGElement) {
    this.svg = svg;
    this.iris = svg.querySelector<SVGGElement>('[data-iris]')!;
    this.lids = [...svg.querySelectorAll<SVGPathElement>('[data-lid]')];
    this.lashes = [...svg.querySelectorAll<SVGPathElement>('[data-lash]')];
  }

  /** 1 is wide open. 0 is shut, with the upper lid resting on the lower one in a smile. */
  draw(openness: number): void {
    this.openness = openness;
    const upper = 640 - 644 * openness;
    const lower = 664 + 120 * openness;
    for (const lid of this.lids) lid.setAttribute('d', `M24 390Q500 ${upper} 976 390Q500 ${lower} 24 390Z`);
    this.lashes.forEach((lash, i) => lash.setAttribute('transform', `translate(0 ${(upper + 4) * LASH_TRAVEL[i]})`));
  }

  look(x: number, y: number): void {
    this.iris.style.transform = `translate(${x * 190}px, ${y * 60}px)`;
  }

  lookAt(clientX: number, clientY: number): void {
    const box = this.svg.getBoundingClientRect();
    if (this.busy || box.bottom < 0 || box.top > innerHeight) return;
    const dx = (clientX - (box.left + box.width / 2)) / (box.width * 0.6);
    const dy = (clientY - (box.top + box.height * 0.68)) / (box.width * 0.6);
    const reach = Math.max(1, Math.hypot(dx, dy));
    this.look(dx / reach, dy / reach);
  }

  async blink(): Promise<void> {
    await this.play(async () => {
      await this.lidTo(0, 90, easeOut);
      await wait(40);
      await this.lidTo(1, 170, easeOut);
    });
  }

  async wink(): Promise<void> {
    await this.play(() => this.winkOnce());
  }

  async greet(): Promise<void> {
    await this.play(async () => {
      await wait(450);
      await this.lidTo(1, 560, easeBack);
      for (const [x, y, ms] of [[-0.9, 0.3, 620], [0.9, 0.3, 700], [0, 0, 480]]) {
        this.look(x, y);
        await wait(ms);
      }
      await this.winkOnce();
    });
  }

  async wake(): Promise<void> {
    this.asleep = false;
    await this.play(async () => {
      await wait(200);
      await this.lidTo(1, 560, easeBack);
      await wait(700);
      await this.winkOnce();
    });
  }

  /** Opens halfway for a look around, then goes back to sleep. */
  async peek(): Promise<void> {
    await this.play(async () => {
      await wait(500);
      await this.lidTo(0.42, 700, easeOut);
      for (const [x, ms] of [[-0.8, 700], [0.8, 800], [0, 400]]) {
        this.look(x, 0.25);
        await wait(ms);
      }
      await this.lidTo(0, 500, easeOut);
    });
  }

  private async winkOnce(): Promise<void> {
    this.svg.animate(
      [{ rotate: '0deg', scale: '1' }, { rotate: '-4deg', scale: '.97', offset: 0.3 }, { rotate: '-4deg', scale: '.97', offset: 0.55 }, { rotate: '0deg', scale: '1' }],
      { duration: 820, easing: 'ease-in-out' },
    );
    await this.lidTo(0, 150, easeOut);
    await wait(300);
    await this.lidTo(1, 420, easeBack);
  }

  private async play(scene: () => Promise<void>): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    await scene();
    this.busy = false;
  }

  private lidTo(target: number, ms: number, ease: Ease): Promise<void> {
    const from = this.openness;
    const start = performance.now();
    return new Promise((done) => {
      const frame = (now: number): void => {
        const t = Math.min(1, Math.max(0, (now - start) / ms));
        this.draw(from + (target - from) * ease(t));
        if (t < 1) requestAnimationFrame(frame);
        else done();
      };
      requestAnimationFrame(frame);
    });
  }


}

const eyes: Eye[] = [...document.querySelectorAll<SVGSVGElement>('[data-eye]')].map((svg) => new Eye(svg));

export const findEye = (id: string): Eye | undefined => eyes.find((e) => e.svg.dataset.eye === id);

const visitors = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    visitors.unobserve(entry.target);
    void eyes.find((e) => e.svg === entry.target)?.wake();
  }
}, { threshold: 0.6 });

for (const eye of eyes) {
  eye.svg.addEventListener('click', () => {
    if (!eye.asleep) void eye.wink();
    else if (eye.svg.dataset.mood === 'drowsy') void eye.peek();
  });
  if (!eye.svg.dataset.mood) continue;
  eye.draw(0);
  if (eye.svg.dataset.mood === 'greet') {
    void eye.greet();
    continue;
  }
  eye.asleep = true;
  if (eye.svg.dataset.mood === 'drowsy') void eye.peek();
  else visitors.observe(eye.svg);
}
document.documentElement.classList.add('eyes-ready');

let tracking = false;
let queued = false;
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  tracking = true;
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    for (const eye of eyes) eye.lookAt(e.clientX, e.clientY);
  });
}, { passive: true });
addEventListener('pointerdown', (e) => {
  for (const eye of eyes) eye.lookAt(e.clientX, e.clientY);
}, { passive: true });

// Without a mouse to follow, glance at the clip on the left, then the lotus on the right.
const glances = [[-0.9, 0.3], [0.9, 0.3], [0, 0]];
let step = 0;
setInterval(() => {
  if (document.hidden) return;
  step++;
  for (const eye of eyes) {
    if (eye.svg.dataset.mood === 'drowsy' && step % 2 === 0) void eye.peek();
    if (eye.busy || eye.asleep) continue;
    if (!tracking) eye.look(glances[step % 3][0], glances[step % 3][1]);
    void eye.blink();
  }
}, 4600);
