import type { ImageMetadata } from 'astro';
import cutClip from '../assets/cut-clip.png';
import cutLotus from '../assets/cut-lotus.png';
import cutSockBlue from '../assets/cut-sock-blue.png';
import cutSockWhite from '../assets/cut-sock-white.png';
import clip from '../assets/clip.webp';
import lotus from '../assets/lotus.webp';
import sockWhite from '../assets/sock-white.webp';
import sockBlue from '../assets/sock-blue.webp';
import pilates from '../assets/pilates.webp';
import coffee from '../assets/coffee.webp';
import pouch from '../assets/pouch.webp';
import unboxing from '../assets/unboxing.webp';
import pouchMini from '../assets/pouch-mini.webp';
import travelSet from '../assets/travel-set.webp';
import hairBrush from '../assets/hair-brush.webp';
import jellyBrush from '../assets/jelly-brush.webp';
import brushHolder from '../assets/brush-holder.webp';
import hotToolsMat from '../assets/hot-tools-mat.webp';
import dryShampoo from '../assets/dry-shampoo.webp';
import dryShampooPowder from '../assets/dry-shampoo-powder.webp';
import bodyOil from '../assets/body-oil.webp';
import pressedPowder from '../assets/pressed-powder.webp';

export const EMAIL = 'hswaine820@gmail.com';
export const ETSY = 'https://www.etsy.com/shop/CleoQuinnStudio';

// Checkout lives on the Squarespace store. If this site takes over cleoquinn.com, point this at the store's new home.
const STORE = 'https://www.cleoquinn.com/shop/p/';

export const mailto = (subject: string): string => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export interface Color {
  name: string;
  swatch: string;
  cutout?: ImageMetadata;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  status: 'available' | 'preorder';
  tone: 'pink' | 'lilac' | 'cobalt' | 'sky';
  blurb: string;
  buyUrl: string;
  cutout?: ImageMetadata;
  colors?: Color[];
  photos: Photo[];
}

export interface Upcoming {
  name: string;
  price?: number;
  blurb: string;
  photo: ImageMetadata;
}

export const products: Product[] = [
  {
    slug: 'evil-eye-royal-clip',
    name: 'Evil Eye Royal Clip',
    price: 27,
    status: 'available',
    tone: 'pink',
    blurb: 'A claw clip with a little personality. Ward off bad energy with the Evil Eye clip.',
    buyUrl: `${STORE}product-3-szb2y-gzh2r-tzhkx-b6hhj-8jtax`,
    cutout: cutClip,
    photos: [{ src: clip, alt: 'Cobalt claw clip shaped like an evil eye, with a pearl white and pink center' }],
  },
  {
    slug: 'grippy-socks',
    name: 'Grippy Socks',
    price: 18,
    status: 'available',
    tone: 'lilac',
    blurb: 'Great for travel, pilates, yoga, and just being cozy at home.',
    buyUrl: `${STORE}grippy-socks`,
    cutout: cutSockBlue,
    colors: [
      { name: 'Blue', swatch: '#1c46b0', cutout: cutSockBlue },
      { name: 'White', swatch: '#fffdf6', cutout: cutSockWhite },
    ],
    photos: [
      { src: sockBlue, alt: 'Blue ankle sock with white grip dots and an embroidered eye' },
      { src: sockWhite, alt: 'White ankle sock with grip dots and an embroidered blue eye' },
      { src: pilates, alt: 'White grippy socks worn on a pilates reformer' },
      { src: coffee, alt: 'White grippy socks worn with sneakers on a coffee run' },
    ],
  },
  {
    slug: 'lotus-flower-clip',
    name: 'Lotus Flower Clip',
    price: 28,
    status: 'available',
    tone: 'cobalt',
    blurb: 'A blush lotus in full bloom, edged in gold, on a comb that tucks into your hair.',
    buyUrl: `${STORE}lotus-flower-clip`,
    cutout: cutLotus,
    photos: [{ src: lotus, alt: 'Pearly pink lotus flower hair comb with gold edging and center' }],
  },
  {
    slug: 'crocodile-pouch',
    name: 'Crocodile Pouch, Large',
    price: 68,
    status: 'preorder',
    tone: 'sky',
    blurb: 'The CQ original. Perfect for every day, travel, and the in between.',
    buyUrl: `${STORE}crocodile-pouch`,
    colors: [
      { name: 'Baby Blue', swatch: '#8fb4d8' },
      { name: 'Deep Purple', swatch: '#4a2352' },
    ],
    photos: [
      { src: pouch, alt: 'Baby blue croc pouch embroidered “Break out the good stuff”, holding a clip and socks' },
      { src: unboxing, alt: 'Croc pouch, clip, and socks in a navy gift box lined with eye-print tissue' },
    ],
  },
  {
    slug: 'crocodile-pouch-mini',
    name: 'Crocodile Pouch, Mini',
    price: 42,
    status: 'preorder',
    tone: 'sky',
    blurb: 'Silk with a croc print, in five colors. Plain, or with “Break out the good stuff” in white script and a maroon evil eye.',
    buyUrl: `${STORE}crocodile-pouch-1`,
    photos: [{ src: pouchMini, alt: 'Small baby blue drawstring pouch embroidered “Break out the good stuff”' }],
  },
];

export const upcoming: Upcoming[] = [
  { name: 'Travel Set', price: 125, blurb: 'Silk pillowcase, grippy socks, packing cubes, neck pillow, and a silk scarf.', photo: travelSet },
  { name: 'Hair Brush', blurb: 'North Coast lotus print with a little mati charm. Good hair days, protected.', photo: hairBrush },
  { name: 'Jelly Hair Brush', price: 44, blurb: 'Translucent baby blue, made to order with your initial.', photo: jellyBrush },
  { name: 'Hot Tools Mat', price: 34, blurb: 'Your hot tools finally have a pretty place to land. Heat-resistant and ruffled.', photo: hotToolsMat },
  { name: 'Makeup Brush Holder', price: 29, blurb: 'Lotus print outside, calm blue stripes inside.', photo: brushHolder },
  { name: 'Dry Shampoo', price: 32, blurb: 'Clean ingredients, fresh smell, no more grease.', photo: dryShampoo },
  { name: 'Dry Shampoo Powder', price: 15, blurb: 'Powder based, with a brush to apply.', photo: dryShampooPowder },
  { name: 'Body Oil', price: 48, blurb: 'Barely scented, seriously powerful.', photo: bodyOil },
  { name: 'Pressed Powder', price: 32, blurb: 'Breathable pressed perfection that controls shine and sets makeup all day.', photo: pressedPowder },
];

export const available: Product[] = products.filter((p) => p.status === 'available');
export const preorder: Product[] = products.filter((p) => p.status === 'preorder');
