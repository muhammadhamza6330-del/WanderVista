const travelData = {
  destinations: [
    {
      id: 'hunza-valley',
      name: 'Hunza Valley',
      country: 'Pakistan',
      category: 'Mountains',
      price: 299,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=900&q=80',
      shortDescription: 'A jewel of the Karakoram with emerald rivers, snowy peaks, and timeless villages.',
      overview: 'Hunza Valley is one of Pakistan’s most famous mountain escapes, known for dramatic peaks, welcoming locals, and serene villages.',
      highlights: ['Attabad Lake', 'Baltit Fort', 'Passu Cones', 'Khunjerab Pass'],
      bestTime: 'March – October',
      budget: '$300 – $600',
      activities: ['Hiking', 'Photography', 'Camping', 'Cultural tours'],
      gallery: ['https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80', 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80']
    },
    {
      id: 'skardu',
      name: 'Skardu',
      country: 'Pakistan',
      category: 'Mountains',
      price: 349,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
      shortDescription: 'Crystal-blue lakes and alpine scenery make Skardu one of the dreamiest escapes in the region.',
      overview: 'Skardu welcomes adventurers with dramatic valleys, turquoise lakes, and some of the most stunning mountain views in the world.',
      highlights: ['Satpara Lake', 'Shangrila Resort', 'Deosai Plains', 'Kachura Lakes'],
      bestTime: 'May – September',
      budget: '$350 – $700',
      activities: ['Trekking', 'Camping', 'Photography', 'Road trips'],
      gallery: ['https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80']
    },
    {
      id: 'maldives',
      name: 'Maldives',
      country: 'Indian Ocean',
      category: 'Beaches',
      price: 799,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80',
      shortDescription: 'Private villas, turquoise lagoons, and tranquil sunsets for a luxury island escape.',
      overview: 'The Maldives offers world-class overwater villas, vibrant coral reefs, and a sense of serenity that feels unmatched.',
      highlights: ['Overwater villas', 'Snorkeling', 'Sunset cruises', 'Spa retreats'],
      bestTime: 'November – April',
      budget: '$800 – $1800',
      activities: ['Snorkeling', 'Diving', 'Spa', 'Island hopping'],
      gallery: ['https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80']
    },
    {
      id: 'paris',
      name: 'Paris',
      country: 'France',
      category: 'Cities',
      price: 699,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
      shortDescription: 'Elegant streets, iconic landmarks, and world-class cuisine make Paris magical year-round.',
      overview: 'From the Eiffel Tower to hidden cafés, Paris combines romance, art, and culinary delights across every arrondissement.',
      highlights: ['Eiffel Tower', 'Louvre', 'Seine River', 'Montmartre'],
      bestTime: 'April – June',
      budget: '$700 – $1400',
      activities: ['Museums', 'Dining', 'Shopping', 'River cruises'],
      gallery: ['https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80']
    }
  ],
  tours: [
    {
      id: 'hunza-adventure',
      title: 'Hunza Adventure Tour',
      destination: 'Hunza Valley',
      durationDays: 5,
      durationNights: 4,
      price: 299,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
      overview: 'A premium mountain journey across lakes, forts, and valleys in the heart of the Karakoram.',
      itinerary: [
        'Day 01: Islamabad → Hunza',
        'Day 02: Hunza Valley Exploration',
        'Day 03: Attabad Lake & Passu',
        'Day 04: Khunjerab Pass',
        'Day 05: Return journey'
      ],
      included: ['Hotel accommodation', 'Transportation', 'Breakfast', 'Tour guide', 'Sightseeing'],
      notIncluded: ['Flights', 'Personal expenses', 'Travel insurance']
    },
    {
      id: 'skardu-expedition',
      title: 'Skardu Expedition',
      destination: 'Skardu',
      durationDays: 6,
      durationNights: 5,
      price: 399,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80',
      overview: 'A scenic adventure to turquoise lakes, alpine meadows, and dramatic highlands.',
      itinerary: ['Day 01: Arrival in Skardu', 'Day 02: Shangrila & Kachura', 'Day 03: Deosai Plains', 'Day 04: Satpara Lake', 'Day 05: Return'],
      included: ['Hotel accommodation', 'Transport', 'Breakfast', 'Tour guide'],
      notIncluded: ['Flights', 'Meals beyond breakfast', 'Insurance']
    },
    {
      id: 'maldives-luxury',
      title: 'Maldives Luxury Escape',
      destination: 'Maldives',
      durationDays: 7,
      durationNights: 6,
      price: 899,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
      overview: 'A refined island retreat with private stays, reef encounters, and effortless luxury.',
      itinerary: ['Day 01: Arrival', 'Day 02: Reef exploration', 'Day 03: Sunset cruise', 'Day 04: Spa indulgence', 'Day 05: Relaxation'],
      included: ['Water villa stay', 'Breakfast', 'Airport pickup', 'Boat transfers'],
      notIncluded: ['International flights', 'Spa services', 'Personal expenses']
    }
  ],
  blogPosts: [
    {
      id: 1,
      title: '10 Best Places to Visit in Pakistan',
      category: 'Guides',
      date: 'April 14, 2026',
      image: 'https://images.unsplash.com/photo-1578301978018-3005759f48f7?auto=format&fit=crop&w=900&q=80',
      description: 'From mountain valleys to desert landscapes, discover the jewels that define Pakistan.'
    },
    {
      id: 2,
      title: 'Complete Hunza Travel Guide',
      category: 'Planning',
      date: 'May 22, 2026',
      image: 'https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?auto=format&fit=crop&w=900&q=80',
      description: 'Everything you need to know about timing, routes, and what to pack for Hunza.'
    },
    {
      id: 3,
      title: 'Best Time to Visit Skardu',
      category: 'Seasonal',
      date: 'June 03, 2026',
      image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80',
      description: 'Plan your mountain trip around the seasons for the best views and trails.'
    }
  ],
  categories: ['Mountains', 'Beaches', 'Deserts', 'Historical Places', 'Nature & Wildlife', 'Cities', 'Adventure', 'Honeymoon']
};
