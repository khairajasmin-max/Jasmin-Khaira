import React, { useState } from 'react';
import { CurrencyCode, TripItinerary } from '../types';
import { SAMPLE_DESTINATIONS, CURRENCY_RATES } from '../data/travelData';
import { X, Sparkles, MapPin, Calendar, Compass, ArrowRight, Layers } from 'lucide-react';

interface TripBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: CurrencyCode;
  onTripCreated: (itinerary: TripItinerary) => void;
}

export const TripBuilderModal: React.FC<TripBuilderModalProps> = ({
  isOpen,
  onClose,
  currency,
  onTripCreated,
}) => {
  const [destination, setDestination] = useState('Kyoto, Japan');
  const [durationDays, setDurationDays] = useState(5);
  const [vibe, setVibe] = useState('Zen Philosophy & Heritage');
  const [budgetTier, setBudgetTier] = useState('Boutique');
  const [travelers, setTravelers] = useState(2);
  const [isBuilding, setIsBuilding] = useState(false);

  if (!isOpen) return null;

  const currRate = CURRENCY_RATES[currency].rate;
  const currSym = CURRENCY_RATES[currency].symbol;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsBuilding(true);

    setTimeout(() => {
      // Find matching or closest sample image
      const matched = SAMPLE_DESTINATIONS.find(
        (d) => destination.toLowerCase().includes(d.name.toLowerCase()) || destination.toLowerCase().includes(d.country.toLowerCase())
      ) || SAMPLE_DESTINATIONS[1];

      const newTrip: TripItinerary = {
        id: 'trip-' + Date.now(),
        title: `${destination.split(',')[0]} Bespoke Odyssey`,
        subtitle: `A ${durationDays}-Day Algorithmic Atelier Synthesis for ${travelers} Traveler${travelers > 1 ? 's' : ''}`,
        destination: destination.split(',')[0].trim(),
        country: destination.includes(',') ? destination.split(',')[1].trim() : 'Global Destination',
        durationDays: durationDays,
        durationNights: Math.max(1, durationDays - 1),
        heroImage: matched.image,
        tags: ['Algorithmic Atelier', vibe, budgetTier],
        totalEstimatedCost: Math.round(matched.estimatedDailyBudget * durationDays * (budgetTier === 'Collector' ? 2.2 : budgetTier === 'Bohemian' ? 0.7 : 1.0)),
        currency: 'USD',
        season: 'Winter MMXXIV',
        issueNumber: `№ 0${Math.floor(Math.random() * 50) + 50}`,
        curatorStatement: `Specially generated for travelers seeking ${vibe.toLowerCase()} in ${destination.split(',')[0]}. Designed with deliberate pacing, hand-selected boutique stops, and authentic culinary tables.`,
        weather: {
          temp: '22°C / 72°F',
          condition: 'Crisp & Clear Skies',
          iconName: 'Sun',
        },
        packingList: [
          { id: 'pk-1', item: 'Breathable layered linen apparel', packed: true, category: 'Apparel' },
          { id: 'pk-2', item: 'Compact 35mm film or digital camera', packed: false, category: 'Photography' },
          { id: 'pk-3', item: 'Comfortable walking loafers', packed: true, category: 'Footwear' },
          { id: 'pk-4', item: 'Traveler journal & sketch pad', packed: false, category: 'Personal' },
        ],
        days: Array.from({ length: durationDays }, (_, i) => ({
          dayNumber: i + 1,
          title: i === 0 ? 'Arrival & Neighborhood Immersion' : i === durationDays - 1 ? 'Reflective Farewells & Keepsakes' : `Exploring the Inner Precincts & Local Flavors (Part ${i})`,
          date: `Day 0${i + 1}`,
          theme: i === 0 ? 'Settling In' : i === durationDays - 1 ? 'Culmination' : 'Deep Discovery',
          summary: `Curated exploration focusing on ${vibe.toLowerCase()} and architectural monuments.`,
          activities: [
            {
              id: `act-${i}-1`,
              time: '09:30',
              title: i === 0 ? 'Boutique Residence Check-In' : 'Architectural Heritage Walk',
              description: 'Intimate immersion into the historic district with private morning access.',
              location: `${destination.split(',')[0]} Historic Center`,
              category: 'culture',
              cost: 45,
              completed: false,
            },
            {
              id: `act-${i}-2`,
              time: '13:00',
              title: 'Artisanal Seasonal Tasting Lunch',
              description: 'Locally sourced heirloom recipes paired with regional refreshments.',
              location: 'Curated Atelier Bistro',
              category: 'dining',
              cost: 60,
              completed: false,
            },
            {
              id: `act-${i}-3`,
              time: '17:30',
              title: 'Twilight Vista & Golden Hour Contemplation',
              description: 'Scenic elevated vantage point capturing the changing hues over the city skyline.',
              location: 'Sunset Promontory',
              category: 'sightseeing',
              cost: 25,
              completed: false,
            },
          ]
        }))
      };

      setIsBuilding(false);
      onTripCreated(newTrip);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#141414]/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-xl bg-[#F5F5F0] border-2 border-[#141414] shadow-2xl p-6 sm:p-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-[#141414] text-[#F5F5F0] hover:bg-[#D95D39] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-6">
          <div className="border-b border-[#141414] pb-4">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-[#D95D39]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#141414]/60">
                WANDER.AI ITINERARY ARCHITECT
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif-editorial font-bold text-[#141414]">
              Plan a New <span className="italic font-normal">Expedition</span>
            </h2>
          </div>

          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                Target Destination
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Reykjavik, Iceland or Amalfi, Italy"
                className="w-full bg-white border border-[#141414] p-3 text-sm font-semibold text-[#141414] focus:outline-none focus:ring-1 focus:ring-[#D95D39]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                  Length of Stay
                </label>
                <select
                  value={durationDays}
                  onChange={(e) => setDurationDays(Number(e.target.value))}
                  className="w-full bg-white border border-[#141414] p-2.5 text-xs font-bold focus:outline-none"
                >
                  <option value={3}>3 Days (Weekend Drift)</option>
                  <option value={5}>5 Days (Classic Edit)</option>
                  <option value={7}>7 Days (Deep Immersion)</option>
                  <option value={10}>10 Days (Grand Tour)</option>
                  <option value={14}>14 Days (Extended Odyssey)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                  Travelers
                </label>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full bg-white border border-[#141414] p-2.5 text-xs font-bold focus:outline-none"
                >
                  <option value={1}>Solo Explorer (1)</option>
                  <option value={2}>Couple / Duo (2)</option>
                  <option value={4}>Small Group (4)</option>
                  <option value={6}>Family / Circle (6)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                  Atmospheric Vibe
                </label>
                <select
                  value={vibe}
                  onChange={(e) => setVibe(e.target.value)}
                  className="w-full bg-white border border-[#141414] p-2.5 text-xs font-bold focus:outline-none"
                >
                  <option value="Brutalist & Modern Architecture">Brutalist Architecture</option>
                  <option value="Coastal Susegad & Solitude">Coastal Susegad</option>
                  <option value="Zen Philosophy & Heritage">Zen & Monastic Stillness</option>
                  <option value="Gastronomy & Heirloom Tasting">Gastronomy & Wine</option>
                  <option value="Nordic Wilderness & Hot Springs">Nordic Wilderness</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                  Comfort Tier
                </label>
                <select
                  value={budgetTier}
                  onChange={(e) => setBudgetTier(e.target.value)}
                  className="w-full bg-white border border-[#141414] p-2.5 text-xs font-bold focus:outline-none"
                >
                  <option value="Bohemian">Bohemian ({currSym}{Math.round(85 * currRate)}/d)</option>
                  <option value="Boutique">Design Boutique ({currSym}{Math.round(190 * currRate)}/d)</option>
                  <option value="Collector">Luxury Collector ({currSym}{Math.round(450 * currRate)}/d)</option>
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={isBuilding}
                className="w-full py-3.5 bg-[#141414] text-[#F5F5F0] text-xs font-black uppercase tracking-[0.25em] hover:bg-[#D95D39] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isBuilding ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating Algorithmic Masterpiece...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Bespoke Itinerary</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};
