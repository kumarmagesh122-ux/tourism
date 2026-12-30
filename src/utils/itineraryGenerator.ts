import type { Destination, GeneratedDay, GeneratedItinerary } from '../types/travel';

interface PlannerInput {
  destination: Destination;
  departureCity: string;
  startDate: string;
  endDate: string;
  travellers: number;
  budgetTier: 'Essential' | 'Comfort' | 'Luxury';
  accommodationType: 'Boutique Hotel' | 'Eco Resort' | 'Luxury Villa' | 'City Heritage Stay';
  travelStyle: 'Relaxed' | 'Balanced' | 'Explorer';
  preferences: string[];
}

export function generateItinerary(input: PlannerInput): GeneratedItinerary {
  const {
    destination,
    departureCity,
    startDate,
    endDate,
    travellers,
    budgetTier,
    accommodationType,
    travelStyle,
    preferences,
  } = input;

  const start = new Date(startDate);
  const end = new Date(endDate);
  const rawDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const dayCount = Number.isFinite(rawDays) ? Math.min(Math.max(rawDays, 2), 10) : destination.durationDays;

  const budgetMultiplier =
    budgetTier === 'Luxury' ? 1.75 : budgetTier === 'Comfort' ? 1.25 : 0.92;
  const styleDistanceBase =
    travelStyle === 'Explorer' ? 38 : travelStyle === 'Balanced' ? 24 : 12;

  const stayMatch =
    budgetTier === 'Luxury'
      ? destination.accommodations[2] ?? destination.accommodations[0]
      : budgetTier === 'Comfort'
      ? destination.accommodations[1] ?? destination.accommodations[0]
      : destination.accommodations[0];

  const baseDailyCost = Math.round(
    (destination.budgetBreakdown.stayPerNightUsd +
      destination.budgetBreakdown.foodAndTransportPerDayUsd +
      destination.budgetBreakdown.activitiesEstimateUsd / Math.max(destination.durationDays, 1)) *
      budgetMultiplier
  );

  const days: GeneratedDay[] = [];

  for (let i = 0; i < dayCount; i++) {
    const dayNumber = i + 1;
    const attr = destination.topAttractions[i % destination.topAttractions.length];
    const activity = destination.popularActivities[i % destination.popularActivities.length];
    const dish =
      destination.foodAndCulture.mustTryDishes[
        i % destination.foodAndCulture.mustTryDishes.length
      ];
    const transport =
      destination.localTransportation.gettingAround[
        i % destination.localTransportation.gettingAround.length
      ];

    const isArrival = dayNumber === 1;
    const isDeparture = dayNumber === dayCount;

    let title = `Discover ${attr.name}`;
    let morning = `Golden-hour walk & local breakfast before exploring ${attr.name}.`;
    let afternoon = `${activity}.`;
    let evening = `Evening tasting featuring ${dish} in a curated neighborhood spot.`;
    let distanceKm = styleDistanceBase + ((i * 7) % 14);

    if (isArrival) {
      title = `Arrival from ${departureCity} & ${destination.name} Welcome`;
      morning = `Arrive at ${destination.localTransportation.airport} and private transfer to ${stayMatch.area}.`;
      afternoon = `Check in at ${stayMatch.name} (${accommodationType}) followed by an orientation stroll near ${attr.name}.`;
      evening = `Welcome dinner featuring ${dish} and sunset viewpoints.`;
      distanceKm = 28;
    } else if (isDeparture) {
      title = `Slow Morning & Departure to ${departureCity}`;
      morning = `Unwind at ${stayMatch.name}, pick up local artisan keepsakes, and enjoy ${dish}.`;
      afternoon = `Final panoramic stop near ${attr.name} before airport transfer to ${destination.localTransportation.airport}.`;
      evening = `Outbound flight home to ${departureCity} with unforgettable memories.`;
      distanceKm = 22;
    } else if (preferences.includes('Photography') && i === 1) {
      morning = `Sunrise photography session at ${attr.name} during soft morning light.`;
    } else if (preferences.includes('Relaxation & Spa') && travelStyle === 'Relaxed') {
      evening = `Restorative spa & wellness evening followed by ${dish}.`;
    }

    const dayCostPerPerson = isDeparture ? Math.round(baseDailyCost * 0.65) : baseDailyCost;

    days.push({
      dayNumber,
      title,
      morningActivity: morning,
      afternoonAttraction: afternoon,
      eveningExperience: evening,
      distanceKm,
      transportMode: transport,
      estimatedDayCostUsd: dayCostPerPerson * travellers,
      staySuggestion: isDeparture
        ? 'Airport Transfer / Outbound Flight'
        : `${stayMatch.name} (${stayMatch.area})`,
    });
  }

  const flightsTotal = destination.budgetBreakdown.flightsEstimateUsd * travellers;
  const landTotal = days.reduce((sum, d) => sum + d.estimatedDayCostUsd, 0);

  return {
    destinationSlug: destination.slug,
    destinationName: `${destination.name}, ${destination.country}`,
    departureCity,
    startDate,
    endDate,
    travellers,
    budgetTier,
    accommodationType,
    travelStyle,
    preferences,
    totalEstimatedCostUsd: flightsTotal + landTotal,
    days,
  };
}
