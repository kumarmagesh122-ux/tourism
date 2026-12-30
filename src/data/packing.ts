import type { PackingItem } from '../types/travel';

export const PACKING_ITEMS: PackingItem[] = [
  {
    id: 'camera',
    name: 'Camera & 35mm Lens',
    subtitle: 'Compact mirrorless setup for golden hour streets and vistas.',
    category: 'Electronics',
    climates: ['all'],
    essential: true,
  },
  {
    id: 'sunhat',
    name: 'Woven Sunhat & UV400 Shades',
    subtitle: 'Breathable sun protection for coastal and midday walks.',
    category: 'Apparel',
    climates: ['all'],
    essential: true,
  },
  {
    id: 'passport',
    name: 'Passport & Travel Guide',
    subtitle: 'Physical passport, digital boarding passes and offline city guide.',
    category: 'Documents',
    climates: ['all'],
    essential: true,
  },
  {
    id: 'map-compass',
    name: 'Offline Topo & City Map',
    subtitle: 'Pre-cached route tiles for mountain passes and old towns.',
    category: 'Essentials',
    climates: ['all'],
  },
  {
    id: 'universal-adapter',
    name: 'Universal GaN Travel Adapter',
    subtitle: 'Multi-country Type A/C/G/I fast charger for phone and camera.',
    category: 'Electronics',
    climates: ['all'],
  },
  {
    id: 'reef-sunscreen',
    name: 'Reef-Safe SPF 50+ Sunscreen',
    subtitle: 'Sun protection for beach destinations and coastal excursions.',
    category: 'Weather',
    climates: ['tropical', 'desert'],
  },
  {
    id: 'merino-fleece',
    name: 'Merino Base Layer & Down Jacket',
    subtitle: 'Packable thermal insulation for crisp alpine and highland ridges.',
    category: 'Weather',
    climates: ['alpine', 'misty-hills'],
  },
  {
    id: 'rain-shell',
    name: 'Compact Waterproof Shell',
    subtitle: 'Lightweight breathable jacket for misty evenings and city walks.',
    category: 'Weather',
    climates: ['temperate'],
  },
];

export const WEATHER_ADVISORIES: Record<
  'tropical' | 'temperate' | 'alpine' | 'desert' | 'misty-hills',
  { label: string; tempRange: string; shortSummary: string; tip: string }
> = {
  tropical: {
    label: 'Warm & Coastal',
    tempRange: '26°C – 31°C',
    shortSummary: 'Sunny skies, light clothing, and travel essentials.',
    tip: 'Prioritize airy linen, reef-safe SPF 50+, hydration packs, and dry-bag protection for boat transfers.',
  },
  temperate: {
    label: 'Crisp City Seasons',
    tempRange: '12°C – 23°C',
    shortSummary: 'Mild afternoon sun, layered knits, and walking sneakers.',
    tip: 'Pack versatile layers, comfortable cobblestone shoes, and a compact waterproof shell for passing showers.',
  },
  alpine: {
    label: 'High-Altitude Alpine',
    tempRange: '2°C – 16°C',
    shortSummary: 'Crisp mountain air, thermal layers, and UV glacier eyewear.',
    tip: 'Layer merino wool under a packable insulated shell, plus polarized sunglasses and lip balm.',
  },
  desert: {
    label: 'Sunlit Arid & Coastal',
    tempRange: '21°C – 32°C',
    shortSummary: 'Bright desert sun, breathable cottons, and evening wraps.',
    tip: 'Bring breathable cottons for outdoor dunes, a light wrap for chilled interiors, and high-UV eyewear.',
  },
  'misty-hills': {
    label: 'Cool Misty Highlands',
    tempRange: '10°C – 20°C',
    shortSummary: 'Morning hill mist, cozy fleece layers, and trail shoes.',
    tip: 'Mornings bring cool valley fog—pack a warm fleece, waterproof shell, and grippy trail shoes.',
  },
};
