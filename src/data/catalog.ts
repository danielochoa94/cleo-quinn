import type { ImageMetadata } from 'astro';
import cutClip from '../assets/cut-clip.png';
import cutLotus from '../assets/cut-lotus.png';
import cutSockBlue from '../assets/cut-sock-blue.png';
import cutSockWhite from '../assets/cut-sock-white.png';
import clip from '../assets/clip.webp';
import lotus from '../assets/lotus.webp';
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

export const mailto = (subject: string): string => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`;

export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** The color pictured, so the page can say so when a different one is selected. */
  color?: string;
}

export type Tone = 'pink' | 'lilac' | 'cobalt' | 'sky';

export interface Color {
  name: string;
  swatch: string;
  cutout?: Photo;
  tone?: Tone;
}

export interface Product {
  slug: string;
  name: string;
  price: number;
  status: 'available' | 'preorder';
  tone: Tone;
  blurb: string;
  details: string[];
  image: Photo;
  cutout?: Photo;
  colors?: Color[];
  /** Extra gallery pictures, shown after the cutout or main image. */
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
    details: ['Cobalt marbled claw clip', 'Pearl white and pink eye on both sides'],
    image: { src: clip, alt: 'Cobalt claw clip shaped like an evil eye, with a pearl white and pink center' },
    cutout: { src: cutClip, alt: 'Cobalt claw clip shaped like an evil eye, with a pearl white and pink center' },
    photos: [],
  },
  {
    slug: 'grippy-socks',
    name: 'Grippy Socks',
    price: 18,
    status: 'available',
    tone: 'lilac',
    blurb: 'Great for travel, pilates, yoga, and just being cozy at home.',
    details: ['Grip dots along the sole', 'Embroidered eye at the ankle', 'Red Cleo Quinn label on the cuff'],
    image: { src: sockBlue, alt: 'Blue ankle sock with white grip dots and an embroidered eye' },
    colors: [
      {
        name: 'Blue',
        swatch: '#1c46b0',
        tone: 'lilac',
        cutout: { src: cutSockBlue, alt: 'Blue ankle sock with white grip dots and an embroidered white eye' },
      },
      {
        name: 'White',
        swatch: '#fffdf6',
        tone: 'cobalt',
        cutout: { src: cutSockWhite, alt: 'White ankle sock with grip dots and an embroidered blue eye' },
      },
    ],
    photos: [
      { src: pilates, alt: 'White grippy socks worn on a pilates reformer', color: 'White' },
      { src: coffee, alt: 'White grippy socks worn with sneakers on a coffee run', color: 'White' },
    ],
  },
  {
    slug: 'lotus-flower-clip',
    name: 'Lotus Flower Clip',
    price: 28,
    status: 'available',
    tone: 'cobalt',
    blurb: 'A blush lotus in full bloom, edged in gold, on a comb that tucks into your hair.',
    details: ['Pearly blush petals with gold edging', 'Hair comb back'],
    image: { src: lotus, alt: 'Pearly pink lotus flower hair comb with gold edging and center' },
    cutout: { src: cutLotus, alt: 'Pearly pink lotus flower hair comb with gold edging and center' },
    photos: [],
  },
  {
    slug: 'crocodile-pouch',
    name: 'Crocodile Pouch, Large',
    price: 68,
    status: 'preorder',
    tone: 'sky',
    blurb: 'The CQ original. Perfect for every day, travel, and the in between.',
    colors: [
      { name: 'Baby Blue', swatch: '#8fb4d8' },
      { name: 'Deep Purple', swatch: '#4a2352' },
    ],
    details: ['Croc texture with a zip top', '“Break out the good stuff” embroidered on the front'],
    image: { src: pouch, alt: 'Baby blue croc pouch embroidered “Break out the good stuff”, holding a clip and socks', color: 'Baby Blue' },
    photos: [
      { src: unboxing, alt: 'Croc pouch, clip, and socks in a navy gift box lined with eye-print tissue', color: 'Baby Blue' },
    ],
  },
  {
    slug: 'crocodile-pouch-mini',
    name: 'Crocodile Pouch, Mini',
    price: 42,
    status: 'preorder',
    tone: 'sky',
    blurb: 'Silk with a croc print, in five colors. Plain, or with “Break out the good stuff” in white script and a maroon evil eye.',
    details: ['Drawstring top', 'Embroidered or plain'],
    image: { src: pouchMini, alt: 'Small baby blue drawstring pouch embroidered “Break out the good stuff”' },
    photos: [],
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
