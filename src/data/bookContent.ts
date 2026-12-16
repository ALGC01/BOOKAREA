export const bookIdentity = {
  brand: 'BOOKAREA',
  title: 'The Beauty of Heena',
  tagline: 'A Beauty Like Nature',
  edition: 'Birthday Edition',
  supportingLine: 'Every colour, every expression, a story of her own.',
  subject: 'Heena',
} as const;

export const layoutSettings = {
  maxPhotosPerPage: 3,
} as const;

export type Accent = 'gold' | 'wine' | 'rose' | 'royal' | 'silver';

export interface Outfit {
  id: string;
  number: string;
  title: string;
  caption: string;
  quote: string;
  description: string;
  folder: string;
  accent: Accent;
  heroFirstPhoto?: boolean;
  photoPosition?: string;
}

export interface Chapter {
  id: string;
  numeral: string;
  title: string;
  accent: Accent;
  outfits: Outfit[];
}

export interface MemorySection {
  id: string;
  title: string;
  text: string;
  folder: string | null;
}

export const introduction = {
  title: 'A Book About Heena',
  paragraphs: [
    'Like nature, beauty has many expressions. Sometimes it appears in the softness of a colour, sometimes in the elegance of a moment, and sometimes in the little details that make someone unique.',
    'This book is a collection of those moments — different colours, different styles, and beautiful expressions.',
    'This is the beauty of Heena.',
  ],
} as const;

export const chapters: Chapter[] = [
  {
    id: 'part-1',
    numeral: 'Part I',
    title: 'A Little Everyday Magic',
    accent: 'gold',
    outfits: [
      {
        id: 'look-01',
        number: '01',
        title: 'Effortlessly Her',
        caption: 'Red top with blue jeans.',
        quote: 'Simple outfit, unmistakable charm.',
        description:
          'A simple colour combination, a comfortable outfit, and an easygoing style. Sometimes, the simplest looks leave the sweetest impression.',
        folder: 'everyday/red-top-blue-jeans',
        accent: 'wine',
      },
      {
        id: 'look-02',
        number: '02',
        title: 'The Playful Chapter',
        caption: 'White and grey T-shirt with a blue casual overall-style outfit.',
        quote: 'A little comfort, a little colour, and a lot of cuteness.',
        description:
          'A relaxed combination that brings a youthful and playful touch to the collection.',
        folder: 'everyday/white-grey-tshirt-blue-outfit',
        accent: 'royal',
      },
      {
        id: 'look-03',
        number: '03',
        title: 'The Quiet Elegance',
        caption: 'Light yellow and white outfit with a brown chunni.',
        quote: 'Some styles speak softly and stay memorable.',
        description:
          "There's a lovely softness in this combination of light yellow, white and brown. The colours come together in a subtle, graceful way, creating a traditional look that feels warm and elegant.",
        folder: 'everyday/yellow-white-brown-chunni',
        accent: 'gold',
      },
    ],
  },
  {
    id: 'part-2',
    numeral: 'Part II',
    title: 'Nine Nights, Many Colours',
    accent: 'wine',
    outfits: [
      {
        id: 'look-04',
        number: '04',
        title: 'When Blue Meets Waves',
        caption: 'Blue Chaniya Choli with white wavy patterns.',
        quote: 'A little rhythm in every pattern, a little magic in every detail.',
        description:
          'The flowing white patterns across the blue outfit give it a distinctive character. Every line adds movement and rhythm to the overall look.',
        folder: 'navratri/blue-white-wave-pattern',
        accent: 'royal',
      },
      {
        id: 'look-05',
        number: '05',
        title: 'Threads of Tradition',
        caption: 'Saurashtra-style Chaniya Choli with Bharat-kaam embroidery.',
        quote: 'Some designs are more than decoration; they carry stories of tradition.',
        description:
          'Traditional Bharat embroidery brings a beautiful artistic identity to this look. Inspired by the textile heritage of Saurashtra, its detailed patterns celebrate the beauty of regional craftsmanship.',
        folder: 'navratri/saurashtra-bharat-kaam',
        accent: 'gold',
      },
      {
        id: 'look-06',
        number: '06',
        title: 'A Celebration in Red',
        caption: 'Red Chaniya Choli with white chunni.',
        quote: 'A little boldness, a little elegance.',
        description: '',
        folder: 'navratri/red-chaniya-white-chunni',
        accent: 'wine',
      },
      {
        id: 'look-07',
        number: '07',
        title: 'A Little Sunshine in Purple',
        caption: 'Purple Chaniya Choli with yellow designed chunni.',
        quote: 'Where purple meets sunshine.',
        description: '',
        folder: 'navratri/purple-chaniya-yellow-chunni',
        accent: 'rose',
      },
      {
        id: 'look-08',
        number: '08',
        title: 'The Royal Folk Story',
        caption: 'Black Chaniya Choli with Rajasthani-inspired artwork.',
        quote: 'Every pattern has a story; every detail has a character.',
        description: '',
        folder: 'navratri/black-rajasthani-inspired',
        accent: 'gold',
      },
    ],
  },
  {
    id: 'part-3',
    numeral: 'Part III',
    title: 'Shades of Her',
    accent: 'silver',
    outfits: [
      {
        id: 'look-09',
        number: '09',
        title: 'A Different Shade of Grace',
        caption: 'Blue saree.',
        quote: "Elegance is not always loud. Sometimes, it's dressed in blue.",
        description: '',
        folder: 'special-outfits/blue-saree',
        accent: 'royal',
        heroFirstPhoto: true,
      },
      {
        id: 'look-10',
        number: '10',
        title: 'The Poetry of White',
        caption: 'White full-length dress.',
        quote: 'Sometimes, simplicity is the most beautiful detail.',
        description: '',
        folder: 'special-outfits/white-full-length-dress',
        accent: 'silver',
      },
      {
        id: 'look-11',
        number: '11',
        title: 'The Blush of Beauty',
        caption: 'Light pink outfit.',
        quote: 'Soft colours, unforgettable impressions.',
        description: '',
        folder: 'special-outfits/light-pink-outfit',
        accent: 'rose',
      },
    ],
  },
];

export const memorySections: MemorySection[] = [
  {
    id: 'smile',
    title: 'Her Smile',
    text: 'Moments that show the smile that is entirely her own.',
    folder: 'portraits/smiling',
  },
  {
    id: 'expressions',
    title: 'Different Expressions',
    text: 'Every expression, captured as it happened.',
    folder: 'portraits/expressions',
  },
  {
    id: 'candid',
    title: 'Candid Moments',
    text: 'Unposed moments, exactly as they were.',
    folder: 'portraits/candid',
  },
  {
    id: 'cute-details',
    title: 'Cute Little Details',
    text: 'The small details that make her unique.',
    folder: 'details/closeups',
  },
  {
    id: 'personality',
    title: 'Personality and Kindness',
    text: 'Add your own words about her personality and kindness here.',
    folder: null,
  },
  {
    id: 'special-memories',
    title: 'Special Memories',
    text: 'Memories worth keeping, one photograph at a time.',
    folder: 'details/memories',
  },
];

export const birthdayLetter = {
  opening: 'To someone who deserves a beautiful day...',
  body: [
    'Today is a day to celebrate you, and to remember how much beauty you bring into the world. Like nature, you have many expressions, and each one deserves to be cherished.',
    'May this year bring you colours as warm as the ones you love to wear, moments as graceful as your favourite looks, and a happiness that stays with you long after the day is over.',
  ],
  closing: 'With love, and a little book full of memories.',
  signature: 'BOOKAREA',
} as const;

export const finalMessage = {
  paragraphs: [
    'Nature never creates beauty in just one form. Every shade, every pattern, every little detail has its own charm.',
    'And this book is a small celebration of all those beautiful expressions.',
    'The Beauty of Heena.',
  ],
  endingLines: ['BOOKAREA', 'THE BEAUTY OF HEENA', 'A BEAUTY LIKE NATURE'],
} as const;
