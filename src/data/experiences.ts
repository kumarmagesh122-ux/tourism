import type { ExperienceCategory } from '../types/travel';

export const EXPERIENCES: ExperienceCategory[] = [
  {
    id: 'adventure',
    slug: 'adventure-tourism',
    title: 'Adventure Tourism',
    subtitle: 'Volcanic dawns, desert dunes & alpine ridges',
    description:
      'Summit active calderas before sunrise, paraglide over glacial valleys in Interlaken, or traverse high desert dunes with local wilderness guides.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg/1920px-Road_Padum_Zanskar_Range_Jun24_A7CR_00818.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['bali', 'switzerland', 'dubai', 'kodaikanal'],
    highlights: ['Sunrise volcano treks', 'Alpine paragliding', 'Desert 4x4 expeditions'],
    typicalDuration: '5–8 Days',
    startingPriceUsd: 980,
  },
  {
    id: 'beach',
    slug: 'beach-holidays',
    title: 'Beach Holidays',
    subtitle: 'Turquoise lagoons, coral coves & golden coastlines',
    description:
      'Unwind on powdery coral sandbanks in the Maldives, surf cliffside swells in Bali, or drift along palm-shaded Arabian Gulf shores.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Bora_Bora_ISS006.jpg/1920px-Bora_Bora_ISS006.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['maldives', 'bali', 'dubai', 'kerala'],
    highlights: ['Overwater villa decks', 'Manta ray snorkeling', 'Private sunset cruises'],
    typicalDuration: '5–7 Days',
    startingPriceUsd: 1150,
  },
  {
    id: 'mountain',
    slug: 'mountain-escapes',
    title: 'Mountain Escapes',
    subtitle: 'Glacier peaks, misty shola hills & scenic railways',
    description:
      'Breathe crisp pine air across Switzerland’s Matterhorn trails, ride heritage toy trains through Ooty’s tea ridges, or wake up above the clouds in Kodaikanal.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/1920px-Moraine_Lake_17092005.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['switzerland', 'ooty', 'kodaikanal'],
    highlights: ['Scenic cogwheel rails', 'Misty forest trails', 'Fireside chalet stays'],
    typicalDuration: '4–7 Days',
    startingPriceUsd: 540,
  },
  {
    id: 'heritage',
    slug: 'heritage-and-culture',
    title: 'Heritage and Culture',
    subtitle: 'Imperial monuments, ancient shrines & living traditions',
    description:
      'Step inside Rome’s Colosseum, admire cedar-wood temples in Tokyo, wander Fort Kochi’s spice lanes, and explore Parisian art palaces with private historians.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Machu_Picchu%2C_2023_%28012%29.jpg/1920px-Machu_Picchu%2C_2023_%28012%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['rome', 'tokyo', 'paris', 'london', 'kerala'],
    highlights: ['Skip-the-line museum access', 'Traditional culinary walks', 'Local artisan workshops'],
    typicalDuration: '4–6 Days',
    startingPriceUsd: 1190,
  },
  {
    id: 'wildlife',
    slug: 'wildlife-tourism',
    title: 'Wildlife Tourism',
    subtitle: 'Protected rainforests, coral reserves & highland sanctuaries',
    description:
      'Spot wild elephants along Periyar Lake in Kerala, swim alongside gentle whale sharks in the Maldives, and explore pristine Nilgiri shola forests.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/7/78/Bengal-Tiger_Corbett_Uttarakhand_Dec-2013.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    recommendedDestinations: ['kerala', 'maldives', 'ooty'],
    highlights: ['Naturalist-led boat safaris', 'UNESCO biosphere reefs', 'Eco-lodge stays'],
    typicalDuration: '5–6 Days',
    startingPriceUsd: 890,
  },
  {
    id: 'family',
    slug: 'family-vacations',
    title: 'Family Vacations',
    subtitle: 'Effortless pacing, interactive discovery & multi-gen comfort',
    description:
      'Curated routes built around smooth transfers, connecting suites, and memorable experiences for every generation—from New York museums to Ooty toy trains.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Cinderella_Castle%2C_Magic_Kingdom_%282026%29.jpg/1920px-Cinderella_Castle%2C_Magic_Kingdom_%282026%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['london', 'new-york', 'dubai', 'ooty', 'tokyo'],
    highlights: ['Family-friendly pacing', 'Private airport transfers', 'Interactive workshops'],
    typicalDuration: '5–7 Days',
    startingPriceUsd: 1290,
  },
  {
    id: 'honeymoon',
    slug: 'honeymoon-packages',
    title: 'Honeymoon Packages',
    subtitle: 'Candlelit coastlines, private villas & unhurried romance',
    description:
      'Celebrate together with private Seine twilight cruises in Paris, cliffside pool villas in Bali, secluded Maldivian sandbank dinners, and misty Kodaikanal retreats.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg/1920px-Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['maldives', 'bali', 'paris', 'rome', 'kerala'],
    highlights: ['Private infinity-pool suites', 'Sunset yacht charters', 'Couples spa rituals'],
    typicalDuration: '5–7 Days',
    startingPriceUsd: 1450,
  },
  {
    id: 'luxury',
    slug: 'luxury-travel',
    title: 'Luxury Travel',
    subtitle: 'Five-star sanctuaries, private aviation & concierge access',
    description:
      'Experience travel without friction: private seaplane transfers, heritage palace suites, Michelin-starred chef tables, and dedicated 24/7 journey concierges.',
    image:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Sentiero_del_Viandante_DSC_6340_%2814020554463%29.jpg/1920px-Sentiero_del_Viandante_DSC_6340_%2814020554463%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    recommendedDestinations: ['switzerland', 'dubai', 'maldives', 'paris', 'tokyo'],
    highlights: ['Private chauffeur & seaplanes', 'Iconic flagship hotels', 'Bespoke concierge access'],
    typicalDuration: '5–8 Days',
    startingPriceUsd: 2650,
  },
];
