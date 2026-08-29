import React, { useState } from 'react';
import { ViewTab, CurrencyCode, TripItinerary, DestinationCard } from './types';
import {
  INITIAL_ITINERARY_GOA,
  INITIAL_ITINERARY_KYOTO,
  SAMPLE_DESTINATIONS,
} from './data/travelData';
import { Header } from './components/Header';
import { HeroPlanner } from './components/HeroPlanner';
import { DestinationBento } from './components/DestinationBento';
import { BudgetCalculator } from './components/BudgetCalculator';
import { ItineraryView } from './components/ItineraryView';
import { MyTripsView } from './components/MyTripsView';
import { TravelStories } from './components/TravelStories';
import { TripBuilderModal } from './components/TripBuilderModal';
import { AIConciergeModal } from './components/AIConciergeModal';
import { Footer } from './components/Footer';
import { Sparkles } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<ViewTab>('explore');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeItinerary, setActiveItinerary] = useState<TripItinerary>(INITIAL_ITINERARY_GOA);
  const [savedTrips, setSavedTrips] = useState<TripItinerary[]>([
    INITIAL_ITINERARY_GOA,
    INITIAL_ITINERARY_KYOTO,
  ]);
  const [bookmarkedDestinations, setBookmarkedDestinations] = useState<DestinationCard[]>([
    SAMPLE_DESTINATIONS[0], // Amalfi
    SAMPLE_DESTINATIONS[3], // Iceland
  ]);
  const [isTripBuilderOpen, setIsTripBuilderOpen] = useState(false);
  const [isAIConciergeOpen, setIsAIConciergeOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // Generate a trip from the Hero input
  const handleGenerateTrip = ({
    destination,
    days,
    vibe,
    budgetTier,
  }: {
    destination: string;
    days: number;
    vibe: string;
    budgetTier: string;
  }) => {
    setIsGenerating(true);

    setTimeout(() => {
      // Find matching destination or pick sample
      const matched = SAMPLE_DESTINATIONS.find(
        (d) =>
          destination.toLowerCase().includes(d.name.toLowerCase()) ||
          destination.toLowerCase().includes(d.country.toLowerCase())
      ) || SAMPLE_DESTINATIONS[0];

      const newItinerary: TripItinerary = {
        id: 'trip-' + Date.now(),
        title: `${destination.split(',')[0]} Bespoke Edit`,
        subtitle: `A ${days}-Day Algorithmic Synthesis of ${vibe}`,
        destination: destination.split(',')[0].trim(),
        country: destination.includes(',') ? destination.split(',')[1].trim() : matched.country,
        durationDays: days,
        durationNights: Math.max(1, days - 1),
        heroImage: matched.image,
        tags: [vibe, budgetTier, 'Curated Plate'],
        totalEstimatedCost: Math.round(
          matched.estimatedDailyBudget *
            days *
            (budgetTier === 'Collector' ? 2.2 : budgetTier === 'Bohemian' ? 0.7 : 1.0)
        ),
        currency: 'USD',
        season: 'Winter MMXXIV',
        issueNumber: `№ 0${Math.floor(Math.random() * 40) + 60}`,
        curatorStatement: `Specially generated for travelers seeking ${vibe.toLowerCase()} in ${destination.split(',')[0]}. Balanced with private architectural tours, authentic culinary tables, and tranquil coastal or urban respites.`,
        weather: {
          temp: '24°C / 75°F',
          condition: 'Golden Light, Clear Evening Air',
          iconName: 'Sun',
        },
        packingList: [
          { id: 'pk-1', item: 'Linen apparel & evening layer', packed: true, category: 'Apparel' },
          { id: 'pk-2', item: '35mm Film or mirrorless camera', packed: false, category: 'Photography' },
          { id: 'pk-3', item: 'Leather slip-on loafers', packed: true, category: 'Footwear' },
          { id: 'pk-4', item: 'Traveler journal & pen', packed: false, category: 'Personal' },
        ],
        days: Array.from({ length: days }, (_, i) => ({
          dayNumber: i + 1,
          title:
            i === 0
              ? 'Arrival & Neighborhood Immersion'
              : i === days - 1
              ? 'Farewell Stroll & Curated Keepsakes'
              : `Deep Architectural & Culinary Exploration (Part ${i})`,
          date: `Day 0${i + 1}`,
          theme: i === 0 ? 'Settling In' : i === days - 1 ? 'Culmination' : 'Active Discovery',
          summary: `Curated experiences designed to minimize transit and maximize cultural presence.`,
          activities: [
            {
              id: `act-${i}-1`,
              time: '09:30',
              title: i === 0 ? 'Boutique Residence Check-In' : 'Historic District Photowalk',
              description: `Exploring key architectural landmarks of ${destination.split(',')[0]} in soft morning light.`,
              location: `${destination.split(',')[0]} Historic Quarter`,
              category: 'culture',
              cost: 40,
              completed: false,
            },
            {
              id: `act-${i}-2`,
              time: '13:00',
              title: 'Artisanal Tasting & Regional Specialties',
              description: 'Intimate table at a historic bistro celebrating local ingredients.',
              location: 'Curated Atelier Kitchen',
              category: 'dining',
              cost: 55,
              completed: false,
            },
            {
              id: `act-${i}-3`,
              time: '17:30',
              title: 'Golden Hour Promontory & Twilight Aperitif',
              description: 'Vantage point overlooking the horizon as evening shadows envelop the scenery.',
              location: 'Sunset Terrace',
              category: 'relaxation',
              cost: 30,
              completed: false,
            },
          ],
        })),
      };

      setIsGenerating(false);
      setActiveItinerary(newItinerary);
      // Auto-save
      setSavedTrips((prev) => [newItinerary, ...prev]);
      setCurrentTab('itinerary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1100);
  };

  // Bookmark / Unbookmark destination
  const handleToggleBookmark = (dest: DestinationCard) => {
    setBookmarkedDestinations((prev) => {
      const exists = prev.some((d) => d.id === dest.id);
      if (exists) {
        return prev.filter((d) => d.id !== dest.id);
      } else {
        return [...prev, dest];
      }
    });
  };

  // Select destination from Bento -> trigger bespoke plan
  const handleSelectDestination = (dest: DestinationCard) => {
    handleGenerateTrip({
      destination: `${dest.name}, ${dest.country}`,
      days: parseInt(dest.idealDays) || 5,
      vibe: dest.vibe[0] || 'Coastal Luxury',
      budgetTier: 'Boutique',
    });
  };

  // Apply budget calculator directly to active itinerary
  const handleApplyBudgetToTrip = (data: {
    destination: string;
    total: number;
    days: number;
    travelers: number;
    tier: string;
  }) => {
    setActiveItinerary((prev) => ({
      ...prev,
      totalEstimatedCost: data.total,
    }));
    setCurrentTab('itinerary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Save active itinerary to My Trips
  const handleSaveToMyTrips = (trip: TripItinerary) => {
    setSavedTrips((prev) => {
      const exists = prev.some((t) => t.id === trip.id);
      if (exists) {
        return prev.map((t) => (t.id === trip.id ? trip : t));
      }
      return [trip, ...prev];
    });
  };

  const isTripSaved = savedTrips.some((t) => t.id === activeItinerary.id);

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F0] text-[#141414]">
      {/* Top Header */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        currency={currency}
        onChangeCurrency={setCurrency}
        onOpenTripBuilder={() => setIsTripBuilderOpen(true)}
        onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
        savedTripsCount={savedTrips.length}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {currentTab === 'explore' && (
          <>
            <HeroPlanner
              currency={currency}
              onGenerateTrip={handleGenerateTrip}
              onViewItinerary={(itineraryId) => {
                const found = savedTrips.find((t) => t.id === itineraryId) || INITIAL_ITINERARY_GOA;
                setActiveItinerary(found);
                setCurrentTab('itinerary');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              isGenerating={isGenerating}
            />
            <DestinationBento
              currency={currency}
              onSelectDestination={handleSelectDestination}
              onBookmarkDestination={handleToggleBookmark}
              bookmarkedIds={bookmarkedDestinations.map((d) => d.id)}
            />
            <BudgetCalculator
              currency={currency}
              onApplyToTrip={handleApplyBudgetToTrip}
            />
            <TravelStories />
          </>
        )}

        {currentTab === 'destinations' && (
          <>
            <DestinationBento
              currency={currency}
              onSelectDestination={handleSelectDestination}
              onBookmarkDestination={handleToggleBookmark}
              bookmarkedIds={bookmarkedDestinations.map((d) => d.id)}
            />
            <BudgetCalculator
              currency={currency}
              onApplyToTrip={handleApplyBudgetToTrip}
            />
          </>
        )}

        {currentTab === 'itinerary' && (
          <ItineraryView
            itinerary={activeItinerary}
            currency={currency}
            onSaveToMyTrips={handleSaveToMyTrips}
            isSaved={isTripSaved}
            onUpdateItinerary={setActiveItinerary}
          />
        )}

        {currentTab === 'my-trips' && (
          <MyTripsView
            savedTrips={savedTrips}
            bookmarkedDestinations={bookmarkedDestinations}
            currency={currency}
            onOpenTrip={(trip) => {
              setActiveItinerary(trip);
              setCurrentTab('itinerary');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onDeleteTrip={(id) => {
              setSavedTrips((prev) => prev.filter((t) => t.id !== id));
            }}
            onOpenTripBuilder={() => setIsTripBuilderOpen(true)}
            onExploreDestination={handleSelectDestination}
            onRemoveBookmark={(id) => {
              setBookmarkedDestinations((prev) => prev.filter((d) => d.id !== id));
            }}
          />
        )}

        {currentTab === 'stories' && <TravelStories />}
      </main>

      {/* Floating Bottom AI Concierge Pill */}
      <button
        onClick={() => setIsAIConciergeOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-[#141414] text-[#F5F5F0] border border-[#F5F5F0]/30 px-4 py-3 shadow-2xl flex items-center gap-2.5 text-xs font-black uppercase tracking-[0.2em] hover:bg-[#D95D39] transition-all cursor-pointer group"
      >
        <Sparkles className="w-4 h-4 text-[#D95D39] group-hover:text-[#F5F5F0] transition-colors" />
        <span className="hidden sm:inline">AI Concierge Atelier</span>
        <span className="sm:hidden">Concierge</span>
      </button>

      {/* Modals */}
      <TripBuilderModal
        isOpen={isTripBuilderOpen}
        onClose={() => setIsTripBuilderOpen(false)}
        currency={currency}
        onTripCreated={(newTrip) => {
          setActiveItinerary(newTrip);
          setSavedTrips((prev) => [newTrip, ...prev]);
          setCurrentTab('itinerary');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <AIConciergeModal
        isOpen={isAIConciergeOpen}
        onClose={() => setIsAIConciergeOpen(false)}
        currentDestination={activeItinerary.destination}
      />

      {/* Editorial Footer */}
      <Footer
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenTripBuilder={() => setIsTripBuilderOpen(true)}
        onOpenAIConcierge={() => setIsAIConciergeOpen(true)}
      />
    </div>
  );
}
