import type { Destination } from '../types/travel';

export const DESTINATIONS: Destination[] = [
  {
    slug: 'bali',
    number: '01',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Asia',
    tagline: 'Emerald rice terraces, sea cliffs & sacred temple sunsets',
    shortDescription: 'Cliffside ocean temples, volcanic sunrises, and tranquil Ubud rainforest retreats.',
    overview:
      'Bali blends dramatic Indian Ocean sea cliffs with lush emerald highland valleys. From watching Kecak fire dances above Uluwatu at sunset to trekking Mount Batur before dawn and drifting between artisan cafés in Ubud, every day unfolds at an unhurried island rhythm.',
    duration: '7 Days / 6 Nights',
    durationDays: 7,
    startingPriceUsd: 1180,
    cardAccent: 'from-[#FF8C42] to-[#FF4E26]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Pura_Luhur_Uluwatu_2017-08-17_%2834%29.jpg/1920px-Pura_Luhur_Uluwatu_2017-08-17_%2834%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/TanahLot_2014.JPG/1920px-TanahLot_2014.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Tanah Lot sea temple perched on coastal rock',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Broken_Bay%2C_Nusa_Penida.jpg/1920px-Broken_Bay%2C_Nusa_Penida.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Limestone cliffs & turquoise coves of Nusa Penida',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/View_Of_Mt.Batur_on_April_8th_2026.jpg/1920px-View_Of_Mt.Batur_on_April_8th_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Dawn views across the caldera of Mount Batur',
      },
    ],
    coordinates: [-8.5069, 115.2625],
    bestTimeToVisit: {
      season: 'April – October (Dry Season)',
      weather: 'Warm tropical sunshine, low humidity, and calm offshore swells.',
      temperature: '26°C – 31°C',
    },
    topAttractions: [
      {
        name: 'Uluwatu Cliff Temple',
        description: '70-meter limestone sea cliff temple famous for golden-hour Kecak dance.',
        lat: -8.8291,
        lng: 115.0849,
        category: 'Heritage',
      },
      {
        name: 'Tegallalang & Ubud Highlands',
        description: 'Sculpted subak-irrigated rice terraces and jungle ridge trails.',
        lat: -8.4312,
        lng: 115.2793,
        category: 'Nature',
      },
      {
        name: 'Nusa Penida Broken Beach',
        description: 'Dramatic natural sea arch and manta ray snorkeling reefs.',
        lat: -8.7327,
        lng: 115.4517,
        category: 'Coast',
      },
      {
        name: 'Mount Batur Caldera',
        description: 'Active volcanic ridge offering panoramic sunrise treks above the clouds.',
        lat: -8.2422,
        lng: 115.3753,
        category: 'Adventure',
      },
    ],
    popularActivities: [
      'Guided sunrise hike up Mount Batur with volcanic steam breakfast',
      'Private speedboat island hopping to Nusa Penida & Crystal Bay',
      'Balinese temple purification ceremony at Tirta Empul',
      'Surf lessons in Canggu & cliffside seafood dining at Jimbaran Bay',
    ],
    localTransportation: {
      airport: 'Ngurah Rai International Airport (DPS), Denpasar',
      gettingAround: [
        'Private air-conditioned car with English-speaking local driver',
        'High-speed ferry transfers from Sanur Harbour to Nusa Penida',
        'Scooter rentals or ride-hailing apps in Seminyak, Canggu & Ubud',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Bisma Eight Sanctuary', area: 'Ubud Jungle', pricePerNightUsd: 165 },
      { tier: 'Resort', name: 'Alila Villas Uluwatu', area: 'Bukit Peninsula', pricePerNightUsd: 420 },
      { tier: 'Luxury', name: 'Four Seasons Sayan', area: 'Ayung River Valley', pricePerNightUsd: 790 },
    ],
    foodAndCulture: {
      highlights: [
        'Daily Canang Sari flower offerings and classical gamelan ceremonies',
        'Artisan woodcarving villages in Mas and silversmiths in Celuk',
      ],
      mustTryDishes: ['Babi Guling', 'Bebek Betutu', 'Nasi Campur Bali', 'Kopi Luwak & tropical smoothie bowls'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 620,
      stayPerNightUsd: 145,
      foodAndTransportPerDayUsd: 55,
      activitiesEstimateUsd: 210,
    },
    experienceTags: ['Beach Holidays', 'Adventure Tourism', 'Honeymoon Packages', 'Heritage and Culture', 'Luxury Travel'],
    climateType: 'tropical',
  },
  {
    slug: 'tokyo',
    number: '02',
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    tagline: 'Neon skylines, cedar shrines & Michelin-starred alleys',
    shortDescription: 'Shinkansen precision, quiet cedar temples, and electric Shibuya nights.',
    overview:
      'Tokyo is a masterclass in contrast—century-old wooden lanterns glow beneath serene Senso-ji gates just minutes away from futuristic Shibuya observation decks and late-night ramen counters. Seamless rail connections also unlock Hakone hot springs and views of Mount Fuji.',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    startingPriceUsd: 1690,
    cardAccent: 'from-[#FF5E7E] to-[#C81D4E]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Chuurei-tou_Fujiyoshida_17025277650_c59733d6ba_o.jpg/1920px-Chuurei-tou_Fujiyoshida_17025277650_c59733d6ba_o.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Tokyo_Tower_2023.jpg/1920px-Tokyo_Tower_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Tokyo Tower glowing across Minato City at dusk',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Sensoji_2023.jpg/1920px-Sensoji_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Historic Kaminarimon Gate and Senso-ji Temple in Asakusa',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Shibuya_skyline_from_Tokyu_Plaza_in_Omotesando%2C_Harajuku%2C_Tokyo%2C_2024_May.jpg/1920px-Shibuya_skyline_from_Tokyu_Plaza_in_Omotesando%2C_Harajuku%2C_Tokyo%2C_2024_May.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Omotesando and Shibuya skyline canopy',
      },
    ],
    coordinates: [35.6762, 139.6503],
    bestTimeToVisit: {
      season: 'March – May (Cherry Blossoms) & October – November (Autumn)',
      weather: 'Crisp blue skies, mild daytime warmth, and clear Mount Fuji visibility.',
      temperature: '12°C – 22°C',
    },
    topAttractions: [
      {
        name: 'Senso-ji Temple, Asakusa',
        description: 'Tokyo’s oldest Buddhist temple approached via lively Nakamise street.',
        lat: 35.7148,
        lng: 139.7967,
        category: 'Heritage',
      },
      {
        name: 'Shibuya Sky & Crossing',
        description: '360-degree open-air rooftop deck towering 229m above Shibuya.',
        lat: 35.6584,
        lng: 139.7022,
        category: 'Skyline',
      },
      {
        name: 'Meiji Jingu Forest Shrine',
        description: '170-acre urban cedar forest sanctuary beside Harajuku.',
        lat: 35.6764,
        lng: 139.6993,
        category: 'Culture',
      },
      {
        name: 'Tokyo Tower & Roppongi',
        description: 'Iconic crimson-and-white lattice tower overlooking Tokyo Bay.',
        lat: 35.6586,
        lng: 139.7454,
        category: 'Landmark',
      },
    ],
    popularActivities: [
      'Early-morning Tsukiji Outer Market sushi & matcha tasting tour',
      'Shinkansen bullet-train day trip to Hakone & Mount Fuji viewpoints',
      'Immersive digital light art at teamLab Planets',
      'Lantern-lit Omoide Yokocho yakitori & izakaya evening walk',
    ],
    localTransportation: {
      airport: 'Haneda (HND) & Narita International Airport (NRT)',
      gettingAround: [
        'Suica / Pasmo IC contactless cards across Tokyo Metro & JR Yamanote Line',
        'Shinkansen high-speed rail for day trips to Fuji, Hakone & Kyoto',
        'Airport Limousine Bus & Narita Express direct city transfers',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Trunk Hotel Yoyogi Park', area: 'Shibuya', pricePerNightUsd: 240 },
      { tier: 'Resort', name: 'Hoshinoya Tokyo Ryokan', area: 'Otemachi', pricePerNightUsd: 540 },
      { tier: 'Luxury', name: 'Aman Tokyo', area: 'Marunouchi', pricePerNightUsd: 980 },
    ],
    foodAndCulture: {
      highlights: [
        'Omotenashi hospitality, traditional tea houses & minimalist craft design',
        'World’s highest concentration of Michelin-starred and neighborhood ramen shops',
      ],
      mustTryDishes: ['Edomae Omakase Sushi', 'Tonkotsu Ramen', 'A5 Wagyu Teppanyaki', 'Matcha Parfait'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 890,
      stayPerNightUsd: 210,
      foodAndTransportPerDayUsd: 85,
      activitiesEstimateUsd: 260,
    },
    experienceTags: ['Heritage and Culture', 'Family Vacations', 'Luxury Travel', 'Adventure Tourism'],
    climateType: 'temperate',
  },
  {
    slug: 'paris',
    number: '03',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    tagline: 'Haussmann boulevards, Louvre masterpieces & Seine twilight',
    shortDescription: 'Golden-hour river cruises, Le pâtisseries, and timeless art.',
    overview:
      'Paris invites you to slow down and savor every street corner—from warm croissants in Le Marais to twilight picnics beneath the sparkling Eiffel Tower. Art, architecture, and riverside cafés weave together an effortlessly romantic European escape.',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    startingPriceUsd: 1320,
    cardAccent: 'from-[#6366F1] to-[#3B26A8]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg/1920px-Tour_Eiffel_Wikimedia_Commons_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/1920px-Louvre_Museum_Wikimedia_Commons.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Glass pyramid courtyard of the Louvre Museum',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/View_from_Notre-Dame_de_Paris%2C_24_June_2014_004.jpg/1920px-View_from_Notre-Dame_de_Paris%2C_24_June_2014_004.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Sweeping Parisian rooftops & River Seine panorama',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Bercy%2C_Paris_01.jpg/1920px-Bercy%2C_Paris_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Evening reflections along the banks of the Seine',
      },
    ],
    coordinates: [48.8566, 2.3522],
    bestTimeToVisit: {
      season: 'April – June & September – October',
      weather: 'Sunlit café terraces, blooming Luxembourg Gardens, and pleasant walking weather.',
      temperature: '14°C – 23°C',
    },
    topAttractions: [
      {
        name: 'Eiffel Tower & Champ de Mars',
        description: 'Iconic iron lattice landmark with panoramic summit views over Paris.',
        lat: 48.8584,
        lng: 2.2945,
        category: 'Landmark',
      },
      {
        name: 'The Louvre Museum',
        description: 'World-renowned palace housing the Mona Lisa and Winged Victory.',
        lat: 48.8606,
        lng: 2.3376,
        category: 'Art',
      },
      {
        name: 'Montmartre & Sacré-Cœur',
        description: 'Cobblestone hilltop artist quarter with panoramic city steps.',
        lat: 48.8867,
        lng: 2.3431,
        category: 'Culture',
      },
      {
        name: 'Musée d’Orsay & Seine Quays',
        description: 'Beaux-Arts railway station gallery featuring Monet and Van Gogh.',
        lat: 48.86,
        lng: 2.3266,
        category: 'Art',
      },
    ],
    popularActivities: [
      'Private sunset Bateaux Parisiens cruise along the Seine',
      'Skip-the-line guided art tour of the Louvre & Musée d’Orsay',
      'Hands-on French pastry & croissant workshop in Montmartre',
      'Palace of Versailles gardens & Hall of Mirrors half-day excursion',
    ],
    localTransportation: {
      airport: 'Charles de Gaulle (CDG) & Paris Orly (ORY)',
      gettingAround: [
        'Paris Métro & RER B express train into central Châtelet',
        'Walkable arrondissements and Vélib’ electric bike network',
        'Batobus river shuttle linking major Seine landmarks',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Hôtel Le Petit Moulin', area: 'Le Marais', pricePerNightUsd: 260 },
      { tier: 'Resort', name: 'Hôtel Lutetia', area: 'Saint-Germain-des-Prés', pricePerNightUsd: 590 },
      { tier: 'Luxury', name: 'Le Bristol Paris', area: 'Faubourg Saint-Honoré', pricePerNightUsd: 1120 },
    ],
    foodAndCulture: {
      highlights: [
        'UNESCO-recognized French gastronomy, boulangerie mornings & wine bistros',
        'Haute couture ateliers, independent bookshops & jazz cellars',
      ],
      mustTryDishes: ['Artisanal Croissants', 'Boeuf Bourguignon', 'Crème Brûlée', 'Macarons & Espresso'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 780,
      stayPerNightUsd: 230,
      foodAndTransportPerDayUsd: 95,
      activitiesEstimateUsd: 240,
    },
    experienceTags: ['Honeymoon Packages', 'Heritage and Culture', 'Luxury Travel', 'Family Vacations'],
    climateType: 'temperate',
  },
  {
    slug: 'new-york',
    number: '04',
    name: 'New York',
    country: 'United States',
    region: 'North America',
    tagline: 'Skyscraper canyons, Broadway lights & vibrant neighborhoods',
    shortDescription: 'Iconic skyline decks, Central Park strolls, and Brooklyn Bridge views.',
    overview:
      'New York City pulses with unmistakable energy across five distinct boroughs. Walk the elevated High Line, catch golden hour from Top of the Rock, cross the historic Brooklyn Bridge at sunrise, and explore world-class museums and culinary neighborhoods.',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    startingPriceUsd: 1620,
    cardAccent: 'from-[#22D3EE] to-[#0284C7]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach%2C_New_York.jpg/1920px-Brooklyn_Bridge_and_the_Lower_Manhattan_skyline_from_Pebble_Beach%2C_New_York.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Front_view_of_Statue_of_Liberty_%28cropped%29.jpg/1920px-Front_view_of_Statue_of_Liberty_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Statue of Liberty standing over New York Harbor',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg/1920px-View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Midtown Manhattan and Empire State Building skyline',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg/1920px-Global_Citizen_Festival_Central_Park_New_York_City_from_NYonAir_%2815351915006%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Aerial view over lush Central Park greenery',
      },
    ],
    coordinates: [40.7128, -74.006],
    bestTimeToVisit: {
      season: 'April – June & September – November',
      weather: 'Crisp autumn foliage in Central Park and comfortable sunlit avenue walks.',
      temperature: '13°C – 24°C',
    },
    topAttractions: [
      {
        name: 'Statue of Liberty & Ellis Island',
        description: 'Harbor ferry to America’s most recognizable monument.',
        lat: 40.6892,
        lng: -74.0445,
        category: 'Landmark',
      },
      {
        name: 'Central Park',
        description: '843-acre green oasis of bridges, lakes, and tree-lined promenades.',
        lat: 40.7829,
        lng: -73.9654,
        category: 'Nature',
      },
      {
        name: 'Brooklyn Bridge & DUMBO',
        description: 'Historic suspension bridge framing Lower Manhattan.',
        lat: 40.7061,
        lng: -73.9969,
        category: 'Architecture',
      },
      {
        name: 'SUMMIT One Vanderbilt / Top of the Rock',
        description: 'Panoramic sky-high observation decks over Midtown.',
        lat: 40.7527,
        lng: -73.9787,
        category: 'Skyline',
      },
    ],
    popularActivities: [
      'Broadway evening theater performance in the Theater District',
      'Sunrise pedestrian walk across Brooklyn Bridge into DUMBO',
      'Metropolitan Museum of Art & Guggenheim curated museum afternoon',
      'West Village & Chelsea Market culinary walking tour',
    ],
    localTransportation: {
      airport: 'John F. Kennedy (JFK), Newark (EWR) & LaGuardia (LGA)',
      gettingAround: [
        '24/7 NYC Subway with contactless OMNY tap-to-pay',
        'NYC Ferry along the East River connecting Midtown, DUMBO & Williamsburg',
        'Yellow cabs & walkable Manhattan grid avenues',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'The Ludlow Hotel', area: 'Lower East Side', pricePerNightUsd: 275 },
      { tier: 'Resort', name: '1 Hotel Brooklyn Bridge', area: 'DUMBO Waterfront', pricePerNightUsd: 495 },
      { tier: 'Luxury', name: 'The Plaza New York', area: 'Fifth Avenue & Central Park', pricePerNightUsd: 960 },
    ],
    foodAndCulture: {
      highlights: [
        'World capital of Broadway musical theater, live jazz & modern art',
        'Over 150 global cuisines represented from Queens to Manhattan',
      ],
      mustTryDishes: ['Artisanal Bagels & Lox', 'Classic NY Slice Pizza', 'Pastrami on Rye', 'NY Cheesecake'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 790,
      stayPerNightUsd: 260,
      foodAndTransportPerDayUsd: 105,
      activitiesEstimateUsd: 280,
    },
    experienceTags: ['Family Vacations', 'Heritage and Culture', 'Luxury Travel', 'Adventure Tourism'],
    climateType: 'temperate',
  },
  {
    slug: 'rome',
    number: '05',
    name: 'Rome',
    country: 'Italy',
    region: 'Europe',
    tagline: 'Ancient amphitheaters, baroque fountains & trattoria evenings',
    shortDescription: 'Two millennia of imperial marble, cobblestone piazzas, and espresso culture.',
    overview:
      'Rome feels like an open-air living museum where millennia-old ruins meet lively neighborhood piazzas. Step inside the Colosseum at dawn, marvel at the Pantheon’s oculus, toss a coin into the Trevi Fountain, and dine under string lights in Trastevere.',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    startingPriceUsd: 1380,
    cardAccent: 'from-[#D97706] to-[#92400E]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/1920px-Colosseo_2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Pantheon_%28Rome%29_-_Right_side_and_front.jpg/1920px-Pantheon_%28Rome%29_-_Right_side_and_front.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Ancient Roman Pantheon facade in Piazza della Rotonda',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Trevi_Fountain_-_Roma_cropped.jpg/1920px-Trevi_Fountain_-_Roma_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Baroque marble sculptures of the Trevi Fountain',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Foro_Romano_Musei_Capitolini_Roma.jpg/1920px-Foro_Romano_Musei_Capitolini_Roma.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Panoramic vista across the Roman Forum ruins',
      },
    ],
    coordinates: [41.9028, 12.4964],
    bestTimeToVisit: {
      season: 'April – June & September – October',
      weather: 'Warm Mediterranean sun with golden evening light and mild nights.',
      temperature: '16°C – 26°C',
    },
    topAttractions: [
      {
        name: 'The Colosseum & Arena Floor',
        description: 'Monumental Flavian amphitheater and heart of Imperial Rome.',
        lat: 41.8902,
        lng: 12.4922,
        category: 'Heritage',
      },
      {
        name: 'The Pantheon',
        description: '2,000-year-old architectural marvel crowned by an unreinforced concrete dome.',
        lat: 41.8986,
        lng: 12.4769,
        category: 'Architecture',
      },
      {
        name: 'Vatican Museums & St. Peter’s Basilica',
        description: 'Renaissance masterpieces including Michelangelo’s Sistine Chapel.',
        lat: 41.9022,
        lng: 12.4539,
        category: 'Art',
      },
      {
        name: 'Trevi Fountain & Piazza Navona',
        description: 'Iconic baroque travertine fountains and historic open-air squares.',
        lat: 41.9009,
        lng: 12.4833,
        category: 'Landmark',
      },
    ],
    popularActivities: [
      'Early-access Colosseum underground & Roman Forum guided tour',
      'Private pasta-making & tiramisu class near Piazza Navona',
      'Sunset vintage Vespa sidecar tour through Trastevere & Aventine Hill',
      'Vatican Museums & St. Peter’s dome climb',
    ],
    localTransportation: {
      airport: 'Leonardo da Vinci–Fiumicino Airport (FCO)',
      gettingAround: [
        'Leonardo Express 32-minute direct rail from FCO to Roma Termini',
        'Pedestrian-friendly historic center linking major piazzas',
        'Rome Metro Lines A & B plus tram network to Trastevere',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Chapter Roma', area: 'Regola / Campo de’ Fiori', pricePerNightUsd: 215 },
      { tier: 'Resort', name: 'Hotel Eden Rome', area: 'Via Veneto', pricePerNightUsd: 620 },
      { tier: 'Luxury', name: 'Hotel de Russie', area: 'Piazza del Popolo', pricePerNightUsd: 990 },
    ],
    foodAndCulture: {
      highlights: [
        'Evening passeggiata strolls, piazza gelaterias & Roman espresso bars',
        'Living centuries of Classical, Renaissance & Baroque heritage',
      ],
      mustTryDishes: ['Cacio e Pepe', 'Carbonara Classica', 'Supplì al Telefono', 'Artisanal Pistachio Gelato'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 740,
      stayPerNightUsd: 195,
      foodAndTransportPerDayUsd: 80,
      activitiesEstimateUsd: 210,
    },
    experienceTags: ['Heritage and Culture', 'Honeymoon Packages', 'Family Vacations', 'Luxury Travel'],
    climateType: 'temperate',
  },
  {
    slug: 'london',
    number: '06',
    name: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    tagline: 'Royal riverfronts, West End stages & hidden bookshop lanes',
    shortDescription: 'Big Ben chimes, Tower Bridge crossings, and curated neighborhood markets.',
    overview:
      'London seamlessly pairs centuries of royal pageantry with contemporary design, theater, and street food. Wander past Big Ben along the Thames, browse Borough Market stalls, explore world-class free museums in South Kensington, and unwind in candlelit pubs.',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    startingPriceUsd: 1460,
    cardAccent: 'from-[#84A98C] to-[#354F52]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg/1920px-Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Tower_Bridge_at_Dawn.jpg/1920px-Tower_Bridge_at_Dawn.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Tower Bridge spanning the Thames at first light',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Buckingham_Palace_London_Morning_2020_01_%28cropped%29.jpg/1920px-Buckingham_Palace_London_Morning_2020_01_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Buckingham Palace and The Mall ceremonial avenue',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/London-Eye-2009.JPG/1920px-London-Eye-2009.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'London Eye overlooking South Bank and Westminster',
      },
    ],
    coordinates: [51.5072, -0.1276],
    bestTimeToVisit: {
      season: 'May – September',
      weather: 'Long daylight hours, blooming Hyde Park roses, and lively outdoor markets.',
      temperature: '14°C – 22°C',
    },
    topAttractions: [
      {
        name: 'Big Ben & Palace of Westminster',
        description: 'Gothic riverside landmark overlooking Westminster Bridge.',
        lat: 51.5007,
        lng: -0.1246,
        category: 'Landmark',
      },
      {
        name: 'Tower Bridge & Tower of London',
        description: 'Victorian bascule bridge and historic Crown Jewels fortress.',
        lat: 51.5055,
        lng: -0.0754,
        category: 'Heritage',
      },
      {
        name: 'Buckingham Palace & St. James’s Park',
        description: 'Iconic royal residence framed by tranquil lakeside gardens.',
        lat: 51.5014,
        lng: -0.1419,
        category: 'Royal',
      },
      {
        name: 'Borough Market & South Bank',
        description: 'Artisanal food hall and riverside promenade past Tate Modern.',
        lat: 51.5055,
        lng: -0.091,
        category: 'Culture',
      },
    ],
    popularActivities: [
      'Thames Clipper boat ride from Westminster to Greenwich',
      'Afternoon tea service in Mayfair & West End theater evening',
      'Portobello Road antique stroll in colorful Notting Hill',
      'British Museum & Victoria and Albert Museum curated visit',
    ],
    localTransportation: {
      airport: 'London Heathrow (LHR) & Gatwick (LGW)',
      gettingAround: [
        'Elizabeth Line & Heathrow Express into central Paddington',
        'London Underground (Tube) with contactless card tap-in',
        'Iconic red double-decker buses & Uber Boat by Thames Clippers',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'The Hoxton, Shoreditch', area: 'East London', pricePerNightUsd: 230 },
      { tier: 'Resort', name: 'Ham Yard Hotel', area: 'Soho', pricePerNightUsd: 520 },
      { tier: 'Luxury', name: 'Claridge’s', area: 'Mayfair', pricePerNightUsd: 1050 },
    ],
    foodAndCulture: {
      highlights: [
        'Historic pubs, global street markets & world-leading theater districts',
        'Royal parks, Victorian arcades & independent literary bookshops',
      ],
      mustTryDishes: ['Traditional Sunday Roast', 'Borough Market Gourmet Pies', 'Classic Afternoon Tea', 'Fish & Chips'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 760,
      stayPerNightUsd: 225,
      foodAndTransportPerDayUsd: 95,
      activitiesEstimateUsd: 220,
    },
    experienceTags: ['Heritage and Culture', 'Family Vacations', 'Luxury Travel'],
    climateType: 'temperate',
  },
  {
    slug: 'maldives',
    number: '07',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Asia',
    tagline: 'Overwater villas, bioluminescent lagoons & coral reefs',
    shortDescription: 'Glass-clear turquoise atolls, private sandbanks, and seaplane horizons.',
    overview:
      'Scattered like pearls across the Indian Ocean, the Maldives is the gold standard for barefoot serenity. Step straight from your overwater deck into coral gardens teeming with sea turtles, sail aboard a traditional dhoni at sunset, and stargaze over tranquil lagoons.',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    startingPriceUsd: 2150,
    cardAccent: 'from-[#06B6D4] to-[#0E7490]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/BEAUTIFUL_LAGOON_OF_KURUMBA_ISLAND_-_panoramio_%281%29.jpg/1920px-BEAUTIFUL_LAGOON_OF_KURUMBA_ISLAND_-_panoramio_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/AriAtoll.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'Turquoise coral atoll rings of South Ari Atoll',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Malediven_R%C3%BCckflug_Hulhumale_6.jpg/1920px-Malediven_R%C3%BCckflug_Hulhumale_6.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Aerial seaplane approach over emerald island lagoons',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/BEAUTIFUL_LAGOON_OF_KURUMBA_ISLAND_-_panoramio_%281%29.jpg/1920px-BEAUTIFUL_LAGOON_OF_KURUMBA_ISLAND_-_panoramio_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Calm crystal reef lagoon bordered by white coral sand',
      },
    ],
    coordinates: [3.2028, 73.2207],
    bestTimeToVisit: {
      season: 'November – April (Northeast Monsoon)',
      weather: 'Endless blue skies, glassy lagoons, and peak underwater visibility.',
      temperature: '27°C – 31°C',
    },
    topAttractions: [
      {
        name: 'Baa Atoll UNESCO Biosphere',
        description: 'Protected marine reserve famous for manta ray gatherings in Hanifaru Bay.',
        lat: 5.1128,
        lng: 73.0681,
        category: 'Marine',
      },
      {
        name: 'South Ari Atoll Whale Shark Reef',
        description: 'Year-round coral walls teeming with gentle whale sharks and sea turtles.',
        lat: 3.635,
        lng: 72.838,
        category: 'Diving',
      },
      {
        name: 'North Malé Lagoon Islands',
        description: 'Accessible reef resorts just a brief speedboat ride from Malé.',
        lat: 4.2266,
        lng: 73.5192,
        category: 'Resort',
      },
      {
        name: 'Private Sandbank Atolls',
        description: 'Tidal white-sand islets ideal for secluded sunset dining.',
        lat: 4.1755,
        lng: 73.5093,
        category: 'Coast',
      },
    ],
    popularActivities: [
      'Scenic low-altitude seaplane transfer across coral atolls',
      'Guided snorkeling with manta rays and sea turtles',
      'Sunset dhoni sailboat cruise with dolphin spotting',
      'Overwater spa ritual & candlelit sandbank dinner',
    ],
    localTransportation: {
      airport: 'Velana International Airport (MLE), Malé',
      gettingAround: [
        'Resort luxury speedboats for North & South Malé Atolls',
        'Trans Maldivian Airways seaplanes for outer coral atolls',
        'Domestic island hopper flights + dhoni transfers',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Kurumba Island Retreat', area: 'North Malé Atoll', pricePerNightUsd: 380 },
      { tier: 'Resort', name: 'Conrad Rangali Overwater', area: 'South Ari Atoll', pricePerNightUsd: 780 },
      { tier: 'Luxury', name: 'Soneva Fushi & Jani', area: 'Baa & Noonu Atoll', pricePerNightUsd: 1450 },
    ],
    foodAndCulture: {
      highlights: [
        'Traditional Boduberu drumming evenings and island coral architecture',
        'Fresh ocean-to-table seafood infused with coconut and Maldivian spices',
      ],
      mustTryDishes: ['Mas Huni Breakfast', 'Garudhiya Tuna Broth', 'Grilled Reef Lobster', 'Coconut Rihaakuru'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 780,
      stayPerNightUsd: 460,
      foodAndTransportPerDayUsd: 140,
      activitiesEstimateUsd: 320,
    },
    experienceTags: ['Beach Holidays', 'Honeymoon Packages', 'Luxury Travel', 'Wildlife Tourism'],
    climateType: 'tropical',
  },
  {
    slug: 'switzerland',
    number: '08',
    name: 'Switzerland',
    country: 'Switzerland',
    region: 'Europe',
    tagline: 'Glacier railways, emerald alpine lakes & Matterhorn peaks',
    shortDescription: 'Panoramic mountain trains, car-free Zermatt chalets, and crystal lakes.',
    overview:
      'Switzerland turns transit itself into pure theater. Ride panoramic trains past turquoise glacial lakes, ascend to Jungfraujoch’s eternal snowfields, stroll flower-lined balconies in car-free Zermatt beneath the Matterhorn, and savor velvety Swiss fondue.',
    duration: '7 Days / 6 Nights',
    durationDays: 7,
    startingPriceUsd: 2090,
    cardAccent: 'from-[#0EA5E9] to-[#1E3A8A]',
    heroImage:
      'https://upload.wikimedia.org/wikipedia/commons/6/60/Matterhorn_from_Domh%C3%BCtte_-_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Goldswil-Viadukt_Panorama_mit_Interlaken_im_Hintergrund_2.jpg/1920px-Goldswil-Viadukt_Panorama_mit_Interlaken_im_Hintergrund_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Alpine valley railway panorama above Interlaken',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Sphinx_et_Jungfrau_-_img_06980.jpg/1920px-Sphinx_et_Jungfrau_-_img_06980.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Sphinx Observatory & Aletsch Glacier at Jungfraujoch',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Vierwaldstaettersee.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'Mirror-still waters of Lake Lucerne surrounded by peaks',
      },
    ],
    coordinates: [46.8182, 8.2275],
    bestTimeToVisit: {
      season: 'June – September (Alpine Trails) & December – March (Snow)',
      weather: 'Crisp mountain air, vibrant wildflower meadows in summer, and snowy pistes in winter.',
      temperature: '2°C – 19°C',
    },
    topAttractions: [
      {
        name: 'Matterhorn & Zermatt',
        description: 'Car-free alpine village beneath Switzerland’s iconic pyramid peak.',
        lat: 45.9766,
        lng: 7.6585,
        category: 'Mountain',
      },
      {
        name: 'Jungfraujoch — Top of Europe',
        description: 'Europe’s highest railway station perched at 3,454m amidst eternal glaciers.',
        lat: 46.5475,
        lng: 7.9851,
        category: 'Glacier',
      },
      {
        name: 'Lake Lucerne & Mount Pilatus',
        description: 'Historic paddle steamers and the world’s steepest cogwheel railway.',
        lat: 47.0246,
        lng: 8.3822,
        category: 'Lake',
      },
      {
        name: 'Interlaken & Lauterbrunnen Valley',
        description: 'Glacial valley framed by 72 cascading waterfalls and paragliding skies.',
        lat: 46.5935,
        lng: 7.9091,
        category: 'Nature',
      },
    ],
    popularActivities: [
      'Glacier Express panoramic first-class train between Zermatt and St. Moritz',
      'Gornergrat cogwheel climb for sunrise over the Matterhorn',
      'Paddle steamer cruise across Lake Lucerne followed by cable car ascent',
      'Swiss artisan chocolate & Gruyères cheese dairy tasting',
    ],
    localTransportation: {
      airport: 'Zurich Airport (ZRH) & Geneva Airport (GVA)',
      gettingAround: [
        'Swiss Travel Pass covering trains, buses, lake boats & museum entries',
        'Cogwheel mountain railways & panoramic cable cars',
        'Electric village taxis inside car-free Zermatt',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'CERVO Mountain Resort', area: 'Zermatt', pricePerNightUsd: 390 },
      { tier: 'Resort', name: 'Victoria-Jungfrau Grand Hotel', area: 'Interlaken', pricePerNightUsd: 590 },
      { tier: 'Luxury', name: 'Bürgenstock Resort Lake Lucerne', area: 'Lake Lucerne', pricePerNightUsd: 1080 },
    ],
    foodAndCulture: {
      highlights: [
        'Precision watchmaking heritage, alpine wooden chalets & multilingual regions',
        'Sustainable mountain railways powered by hydroelectricity',
      ],
      mustTryDishes: ['Gruyère & Emmental Fondue', 'Zürcher Geschnetzeltes', 'Alpine Rösti', 'Single-Origin Swiss Pralines'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 860,
      stayPerNightUsd: 320,
      foodAndTransportPerDayUsd: 130,
      activitiesEstimateUsd: 340,
    },
    experienceTags: ['Mountain Escapes', 'Adventure Tourism', 'Honeymoon Packages', 'Luxury Travel'],
    climateType: 'alpine',
  },
  {
    slug: 'dubai',
    number: '09',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    tagline: 'Futuristic towers, golden desert dunes & Arabian Gulf marinas',
    shortDescription: 'Architectural icons, sunset desert safaris, and spice-scented historic souks.',
    overview:
      'Dubai rises dramatically between the turquoise Arabian Gulf and sweeping crimson desert dunes. Ride up the record-shattering Burj Khalifa, cross historic Dubai Creek on a wooden abra boat, and dine under desert stars at a luxury dune camp.',
    duration: '5 Days / 4 Nights',
    durationDays: 5,
    startingPriceUsd: 1340,
    cardAccent: 'from-[#F59E0B] to-[#B45309]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg/1920px-Burj_Khalifa_%28worlds_tallest_building%29_and_the_Dubai_skyline_%2825781049892%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Dubai_Marina_Skyline.jpg/1920px-Dubai_Marina_Skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Illuminated towers and yachts of Dubai Marina',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/en/2/2a/Burj_Al_Arab%2C_Dubai%2C_by_Joi_Ito_Dec2007.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'Iconic sail silhouette of Burj Al Arab over Jumeirah Beach',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Artificial_Archipelagos%2C_Dubai%2C_United_Arab_Emirates_ISS022-E-024940_lrg_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'Palm Jumeirah crescent coastline along the Arabian Gulf',
      },
    ],
    coordinates: [25.2048, 55.2708],
    bestTimeToVisit: {
      season: 'November – March',
      weather: 'Warm golden sunshine by day and pleasant breezy beachfront evenings.',
      temperature: '21°C – 29°C',
    },
    topAttractions: [
      {
        name: 'Burj Khalifa & Downtown Fountain',
        description: '828m architectural icon with sky lounges overlooking the entire emirate.',
        lat: 25.1972,
        lng: 55.2744,
        category: 'Skyline',
      },
      {
        name: 'Al Fahidi Historical District & Creek',
        description: 'Wind-tower courtyard alleys, Spice Souk & traditional wooden abras.',
        lat: 25.2634,
        lng: 55.2972,
        category: 'Heritage',
      },
      {
        name: 'Palm Jumeirah & Aura Skypool',
        description: 'Sweeping palm-shaped archipelago with beachfront promenades.',
        lat: 25.1124,
        lng: 55.139,
        category: 'Coast',
      },
      {
        name: 'Dubai Desert Conservation Reserve',
        description: 'Protected terracotta dunes home to Arabian oryx and falconry camps.',
        lat: 24.8261,
        lng: 55.6681,
        category: 'Adventure',
      },
    ],
    popularActivities: [
      'Private vintage Land Rover desert safari & stargazing dinner',
      'At The Top SKY lounge sunset access at Burj Khalifa',
      'Dubai Marina private yacht cruise past Palm Jumeirah & Ain Dubai',
      'Museum of the Future & Old Dubai spice market walk',
    ],
    localTransportation: {
      airport: 'Dubai International Airport (DXB)',
      gettingAround: [
        'Driverless Dubai Metro Red Line linking DXB, Downtown & Marina',
        'RTA regulated taxis & Palm Monorail',
        'Traditional wooden abra ferries across Dubai Creek',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'XVA Art Hotel', area: 'Al Fahidi Historic Quarter', pricePerNightUsd: 185 },
      { tier: 'Resort', name: 'Atlantis The Royal', area: 'Palm Jumeirah', pricePerNightUsd: 680 },
      { tier: 'Luxury', name: 'Al Maha Desert Resort', area: 'Dubai Desert Reserve', pricePerNightUsd: 1190 },
    ],
    foodAndCulture: {
      highlights: [
        'Warm Emirati hospitality, Arabic coffee (Gahwa) & architectural ambition',
        'Vibrant waterfront dining fusing Levantine, Persian & global fine dining',
      ],
      mustTryDishes: ['Lamb Machboos', 'Luqaimat Sweet Dumplings', 'Charcoal Shawarma', 'Saffron Camel Milk Gelato'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 640,
      stayPerNightUsd: 240,
      foodAndTransportPerDayUsd: 95,
      activitiesEstimateUsd: 260,
    },
    experienceTags: ['Luxury Travel', 'Adventure Tourism', 'Family Vacations', 'Beach Holidays'],
    climateType: 'desert',
  },
  {
    slug: 'kerala',
    number: '10',
    name: 'Kerala',
    country: 'India',
    region: 'India',
    tagline: 'Emerald backwaters, misty tea hills & spice-scented coasts',
    shortDescription: 'Private kettuvallam houseboats, Munnar tea estates, and Ayurvedic sanctuaries.',
    overview:
      'Known as God’s Own Country, Kerala offers an intoxicating blend of palm-fringed backwaters, cool emerald tea plantations in Munnar, cascading monsoon waterfalls, and heritage spice ports in Fort Kochi. Drift along tranquil canals aboard a wooden houseboat as dusk settles.',
    duration: '6 Days / 5 Nights',
    durationDays: 6,
    startingPriceUsd: 890,
    cardAccent: 'from-[#10B981] to-[#047857]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Alappuzha_Boat_Beauty_W.jpg/1920px-Alappuzha_Boat_Beauty_W.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1920px-Munnar_Overview.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Rolling emerald tea estates across the Munnar hills',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/The_View_of_the_Athirapally_Falls_during_the_onset_of_Monsoon.jpg/1920px-The_View_of_the_Athirapally_Falls_during_the_onset_of_Monsoon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Thundering Athirappilly Falls framed by Western Ghats rainforest',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/e/ee/House_Boat_DSW.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'Traditional thatched kettuvallam houseboat on Vembanad canals',
      },
    ],
    coordinates: [10.8505, 76.2711],
    bestTimeToVisit: {
      season: 'September – March',
      weather: 'Lush post-monsoon greenery, golden coastal sunsets, and crisp highland mornings.',
      temperature: '20°C – 30°C',
    },
    topAttractions: [
      {
        name: 'Alleppey & Kumarakom Backwaters',
        description: 'Interconnected palm-lined lagoons navigated by traditional houseboats.',
        lat: 9.4981,
        lng: 76.3388,
        category: 'Waterways',
      },
      {
        name: 'Munnar Tea Gardens',
        description: 'High-altitude mist-covered tea plantations at 1,600m elevation.',
        lat: 10.0889,
        lng: 77.0595,
        category: 'Highlands',
      },
      {
        name: 'Fort Kochi Chinese Fishing Nets',
        description: 'Historic seaside spice port blending Portuguese, Dutch & Indian heritage.',
        lat: 9.9658,
        lng: 76.2421,
        category: 'Heritage',
      },
      {
        name: 'Periyar Wildlife Sanctuary, Thekkady',
        description: 'Forest reserve known for wild elephant herds and aromatic spice gardens.',
        lat: 9.4622,
        lng: 77.2368,
        category: 'Wildlife',
      },
    ],
    popularActivities: [
      'Overnight luxury backwater cruise with onboard Kerala chef',
      'Sunrise tea-estate trek & tasting in Munnar & Kolukkumalai',
      'Classical Kathakali dance performance & spice market walk in Kochi',
      'Bamboo rafting & wildlife boat safari on Periyar Lake',
    ],
    localTransportation: {
      airport: 'Cochin International Airport (COK) & Thiruvananthapuram (TRV)',
      gettingAround: [
        'Private chauffeur-driven SUV across Kochi, Munnar, Thekkady & Alleppey',
        'Backwater country canoes and solar ferries',
        'Kochi Metro & coastal tuk-tuks for heritage quarters',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Brunton Boatyard', area: 'Fort Kochi', pricePerNightUsd: 175 },
      { tier: 'Resort', name: 'Kumarakom Lake Resort', area: 'Vembanad Lake', pricePerNightUsd: 340 },
      { tier: 'Luxury', name: 'SpiceTree Munnar', area: 'Munnar Highlands', pricePerNightUsd: 420 },
    ],
    foodAndCulture: {
      highlights: [
        'Ayurvedic wellness traditions, temple festivals & Kathakali storytelling',
        'Black pepper, cardamom & coconut-rich coastal cuisine',
      ],
      mustTryDishes: ['Appam & Coconut Stew', 'Kerala Sadya Feast', 'Karimeen Pollichathu', 'Malabar Parotta'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 420,
      stayPerNightUsd: 135,
      foodAndTransportPerDayUsd: 45,
      activitiesEstimateUsd: 160,
    },
    experienceTags: ['Wildlife Tourism', 'Honeymoon Packages', 'Heritage and Culture', 'Family Vacations', 'Beach Holidays'],
    climateType: 'tropical',
  },
  {
    slug: 'ooty',
    number: '11',
    name: 'Ooty',
    country: 'India',
    region: 'India',
    tagline: 'Heritage toy trains, eucalyptus mist & Nilgiri tea ridges',
    shortDescription: 'UNESCO Nilgiri Mountain Railway journeys, botanical gardens, and cool alpine air.',
    overview:
      'Nestled high in Tamil Nadu’s Blue Mountains, Ooty (Udhagamandalam) charms visitors with rolling tea slopes, pine forests, and colonial-era stone cottages. Ride the historic UNESCO Nilgiri Mountain Railway through tunnels and viaducts into crisp, pine-scented mist.',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    startingPriceUsd: 540,
    cardAccent: 'from-[#2563EB] to-[#1D4ED8]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Arts_College_Hill_Ooty_Nilgiris_Mar21_A7C_00188.jpg/1920px-Arts_College_Hill_Ooty_Nilgiris_Mar21_A7C_00188.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/4/41/NMR_train_at_Ketti_05-02-26_75.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'UNESCO Nilgiri Mountain Railway winding past Ketti Valley',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Avalanche_lake_ooty_1.jpg/1920px-Avalanche_lake_ooty_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Pristine shola forests surrounding Avalanche Lake',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Botanical_Gardens_-_Ootacamund_%28Ooty%29_-_India_03.JPG/1920px-Botanical_Gardens_-_Ootacamund_%28Ooty%29_-_India_03.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Terraced lawns of the Government Botanical Gardens',
      },
    ],
    coordinates: [11.4102, 76.695],
    bestTimeToVisit: {
      season: 'March – June & October – February',
      weather: 'Cool mountain sunshine, rolling valley fog, and crisp evening fireside temperatures.',
      temperature: '10°C – 21°C',
    },
    topAttractions: [
      {
        name: 'Nilgiri Mountain Railway',
        description: 'Iconic blue-and-cream heritage train climbing from Mettupalayam to Ooty.',
        lat: 11.4046,
        lng: 76.6958,
        category: 'Heritage',
      },
      {
        name: 'Doddabetta Peak',
        description: 'Highest summit in the Nilgiris at 2,637m with panoramic valley views.',
        lat: 11.4008,
        lng: 76.7358,
        category: 'Mountain',
      },
      {
        name: 'Avalanche & Emerald Lakes',
        description: 'Quiet shola-forest mountain lakes ideal for nature walks and trout streams.',
        lat: 11.2981,
        lng: 76.5919,
        category: 'Nature',
      },
      {
        name: 'Government Botanical Gardens',
        description: '1848 terraced botanical park featuring rare ferns and a fossilized tree trunk.',
        lat: 11.4184,
        lng: 76.7116,
        category: 'Gardens',
      },
    ],
    popularActivities: [
      'Scenic heritage toy-train journey from Coonoor to Ooty',
      'Private tea factory & Nilgiri frost-tea tasting session',
      'Guided eco-safari through Avalanche Lake shola forest',
      'Boating on Ooty Lake followed by handmade dark chocolate tasting',
    ],
    localTransportation: {
      airport: 'Coimbatore International Airport (CJB) — 3 hours scenic drive',
      gettingAround: [
        'Private hill-experienced cab via 36 hairpin bends or Coonoor highway',
        'Nilgiri Mountain Railway heritage rail between Coonoor and Ooty',
        'Guided forest jeeps for Avalanche & Upper Bhavani',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'Savoy — IHCL SeleQtions', area: 'Sylks Road', pricePerNightUsd: 165 },
      { tier: 'Resort', name: 'Sterling Ooty Fern Hill', area: 'Fern Hill', pricePerNightUsd: 120 },
      { tier: 'Luxury', name: 'The Tamara / Tea Estate Bungalows', area: 'Coonoor Ridge', pricePerNightUsd: 290 },
    ],
    foodAndCulture: {
      highlights: [
        'Toda tribal embroidery traditions and century-old Nilgiri tea culture',
        'Cozy hillside bakeries famous for freshly baked varkey and chocolates',
      ],
      mustTryDishes: ['Ooty Varkey & Nilgiri Tea', 'Homemade Fudge & Dark Chocolate', 'Badaga Millet Meals', 'Eucalyptus Honey'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 240,
      stayPerNightUsd: 95,
      foodAndTransportPerDayUsd: 35,
      activitiesEstimateUsd: 90,
    },
    experienceTags: ['Mountain Escapes', 'Family Vacations', 'Heritage and Culture', 'Honeymoon Packages'],
    climateType: 'misty-hills',
  },
  {
    slug: 'kodaikanal',
    number: '12',
    name: 'Kodaikanal',
    country: 'India',
    region: 'India',
    tagline: 'Star-shaped mist lakes, pine forests & cloud-kissed cliffs',
    shortDescription: 'Quiet shola trails, Coaker’s Walk cloud views, and serene highland cabins.',
    overview:
      'Affectionately called the Princess of Hill Stations, Kodaikanal sits atop the Palani Hills wrapped in eucalyptus mist and towering pine groves. Cycle around star-shaped Kodai Lake at dawn, gaze out over drifting cloud valleys from Coaker’s Walk, and hike secluded Vattakanal trails.',
    duration: '4 Days / 3 Nights',
    durationDays: 4,
    startingPriceUsd: 510,
    cardAccent: 'from-[#0D9488] to-[#115E59]',
    heroImage:
      'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Boating_in_Kodaikanal_Lake_with_Mist.jpg/1920px-Boating_in_Kodaikanal_Lake_with_Mist.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/c/c4/Kodaikanal_lake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
        caption: 'Star-shaped Kodaikanal Lake framed by lush hill slopes',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Berijam_lake.jpg/1920px-Berijam_lake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Mirror reflections at secluded Berijam Lake',
      },
      {
        url: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/PALANI_HILLS_southern_slopes.jpg/1920px-PALANI_HILLS_southern_slopes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
        caption: 'Dramatic cliff slopes of the Palani Hills',
      },
    ],
    coordinates: [10.2381, 77.4892],
    bestTimeToVisit: {
      season: 'September – May',
      weather: 'Crisp mountain air, drifting morning mist, and pleasant pine-shaded afternoons.',
      temperature: '11°C – 20°C',
    },
    topAttractions: [
      {
        name: 'Kodaikanal Lake',
        description: 'Iconic 60-acre man-made star-shaped lake ideal for morning cycling & rowing.',
        lat: 10.2344,
        lng: 77.4864,
        category: 'Lake',
      },
      {
        name: 'Coaker’s Walk & Pillar Rocks',
        description: 'Cliffside paved ridge walk revealing dramatic cloud inversions.',
        lat: 10.2314,
        lng: 77.4932,
        category: 'Viewpoint',
      },
      {
        name: 'Berijam Lake Forest Reserve',
        description: 'Permit-protected reservoir hidden deep inside tranquil pine woods.',
        lat: 10.1818,
        lng: 77.3948,
        category: 'Nature',
      },
      {
        name: 'Pine Forest & Dolphin’s Nose',
        description: 'Cathedral-like pine groves leading out to panoramic valley cliff edges.',
        lat: 10.2141,
        lng: 77.4694,
        category: 'Adventure',
      },
    ],
    popularActivities: [
      'Early-morning lakeside cycling & rowboat ride across Kodai Lake',
      'Guided ridge trek to Dolphin’s Nose & Echo Point in Vattakanal',
      'Permit forest excursion to pristine Berijam Lake & Caps Fly Valley',
      'Organic Kodai cheese & wild forest honey farm tasting',
    ],
    localTransportation: {
      airport: 'Madurai Airport (IXM) — 3 hrs / Coimbatore (CJB) — 4.5 hrs',
      gettingAround: [
        'Private mountain taxi from Madurai or Kodai Road Railway Station',
        'Local shuttle cabs & bicycles rented along Kodai Lake loop',
        'Forest-department permitted vehicles for Berijam Lake',
      ],
    },
    accommodations: [
      { tier: 'Boutique', name: 'The Carlton Kodaikanal', area: 'Lakefront', pricePerNightUsd: 170 },
      { tier: 'Resort', name: 'The Tamara Kodai', area: 'La Providence Estate', pricePerNightUsd: 260 },
      { tier: 'Luxury', name: 'Vattakanal Cloud Villas', area: 'Dolphin’s Nose Ridge', pricePerNightUsd: 340 },
    ],
    foodAndCulture: {
      highlights: [
        'Rare Kurinji blossoms that bloom once every twelve years across the Palani Hills',
        'Artisanal homemade cheeses, organic carrots & hill-station café culture',
      ],
      mustTryDishes: ['Artisanal Kodai Cheese', 'Hot Tibetan Thukpa', 'Plum Jam & Sourdough', 'Filter Coffee by the Fire'],
    },
    budgetBreakdown: {
      flightsEstimateUsd: 220,
      stayPerNightUsd: 90,
      foodAndTransportPerDayUsd: 32,
      activitiesEstimateUsd: 80,
    },
    experienceTags: ['Mountain Escapes', 'Honeymoon Packages', 'Adventure Tourism', 'Family Vacations'],
    climateType: 'misty-hills',
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
