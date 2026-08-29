import React from 'react';
import { TripItinerary, DestinationCard, CurrencyCode } from '../types';
import { CURRENCY_RATES } from '../data/travelData';
import { Calendar, MapPin, Plus, Trash2, ArrowUpRight, Clock, Bookmark, Layers, CheckCircle2 } from 'lucide-react';

interface MyTripsViewProps {
  savedTrips: TripItinerary[];
  bookmarkedDestinations: DestinationCard[];
  currency: CurrencyCode;
  onOpenTrip: (trip: TripItinerary) => void;
  onDeleteTrip: (tripId: string) => void;
  onOpenTripBuilder: () => void;
  onExploreDestination: (dest: DestinationCard) => void;
  onRemoveBookmark: (destId: string) => void;
}

export const MyTripsView: React.FC<MyTripsViewProps> = ({
  savedTrips,
  bookmarkedDestinations,
  currency,
  onOpenTrip,
  onDeleteTrip,
  onOpenTripBuilder,
  onExploreDestination,
  onRemoveBookmark,
}) => {
  const currRate = CURRENCY_RATES[currency].rate;
  const currSym = CURRENCY_RATES[currency].symbol;

  return (
    <div className="py-10 md:py-16 px-4 md:px-8 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#141414] pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 text-[#D95D39]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#141414]/60">
                PERSONAL EXPEDITION ATELIER
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-serif-editorial font-bold tracking-tight text-[#141414]">
              My Curated <span className="italic font-normal">Trips</span>
            </h1>
          </div>

          <button
            onClick={onOpenTripBuilder}
            className="flex items-center gap-2 px-5 py-3 bg-[#141414] text-[#F5F5F0] text-xs uppercase font-black tracking-[0.2em] hover:bg-[#D95D39] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Architect New Expedition</span>
          </button>
        </div>

        {/* Section 1: Upcoming & Active Expeditions */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#141414] pb-2">
            <h2 className="text-xl font-serif-editorial font-bold italic text-[#141414]">
              Curated Itineraries ({savedTrips.length})
            </h2>
            <span className="text-[10px] uppercase tracking-widest text-[#141414]/50 font-bold">
              Ready for Departure
            </span>
          </div>

          {savedTrips.length === 0 ? (
            <div className="border border-[#141414] p-10 text-center bg-white space-y-4">
              <p className="text-lg font-serif-editorial italic text-[#141414]">
                Your travel archive is currently quiet.
              </p>
              <p className="text-xs text-[#141414]/60 max-w-sm mx-auto font-light">
                Use our AI Journey Architect to synthesize your first bespoke itinerary or explore our curated global destinations.
              </p>
              <button
                onClick={onOpenTripBuilder}
                className="px-5 py-2.5 bg-[#141414] text-[#F5F5F0] text-xs uppercase font-bold tracking-widest hover:bg-[#D95D39] transition-colors cursor-pointer"
              >
                Plan Itinerary Now
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {savedTrips.map((trip) => (
                <div
                  key={trip.id}
                  className="group relative border border-[#141414] bg-white transition-all flex flex-col justify-between"
                >
                  {/* Visual Header */}
                  <div className="relative h-56 w-full overflow-hidden border-b border-[#141414]">
                    <img
                      src={trip.heroImage}
                      alt={trip.title}
                      className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-transparent"></div>

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-2.5 py-1 bg-[#F5F5F0] border border-[#141414] text-[9px] font-bold uppercase tracking-[0.2em]">
                        {trip.issueNumber || 'EDITION'}
                      </span>
                      <button
                        onClick={() => onDeleteTrip(trip.id)}
                        className="p-1.5 bg-[#F5F5F0] hover:bg-rose-600 hover:text-white border border-[#141414] transition-colors cursor-pointer"
                        title="Remove from saved"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-[#F5F5F0]">
                      <div className="flex items-center gap-1.5 text-xs text-[#F5F5F0]/80 mb-0.5">
                        <MapPin className="w-3 h-3 text-[#D95D39]" />
                        <span>{trip.destination}, {trip.country}</span>
                      </div>
                      <h3 className="text-2xl font-serif-editorial font-bold">
                        {trip.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-[#141414]/80 line-clamp-2 font-light">
                      {trip.curatorStatement}
                    </p>

                    <div className="grid grid-cols-2 border border-[#141414]/20 p-3 bg-[#F5F5F0] text-xs">
                      <div>
                        <span className="text-[9px] uppercase font-bold text-[#141414]/50 block">Duration</span>
                        <span className="font-bold text-[#141414]">{trip.durationDays} Days / {trip.days.length * 3} Activities</span>
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-bold text-[#141414]/50 block">Estimated Cost</span>
                        <span className="font-bold text-[#D95D39]">{currSym}{Math.round(trip.totalEstimatedCost * currRate).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-[#141414]/20">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#141414]/60">
                        {trip.packingList.filter(p => p.packed).length} / {trip.packingList.length} Packed
                      </span>

                      <button
                        onClick={() => onOpenTrip(trip)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-[#141414] text-[#F5F5F0] text-[10px] font-black uppercase tracking-widest hover:bg-[#D95D39] transition-colors cursor-pointer"
                      >
                        <span>Open Itinerary</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Section 2: Saved Destinations / Wishlist */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-[#141414] pb-2">
            <h2 className="text-xl font-serif-editorial font-bold italic text-[#141414]">
              Saved Destinations Wishlist ({bookmarkedDestinations.length})
            </h2>
            <span className="text-[10px] uppercase tracking-widest text-[#141414]/50 font-bold">
              Inspiration Archive
            </span>
          </div>

          {bookmarkedDestinations.length === 0 ? (
            <p className="text-xs text-[#141414]/50 font-light italic">
              No saved destinations in your wishlist yet. Bookmark destinations in the Discover catalog to curate them later.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarkedDestinations.map((dest) => (
                <div
                  key={dest.id}
                  className="border border-[#141414] bg-white p-4 flex gap-4 items-center justify-between group"
                >
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-16 h-16 object-cover border border-[#141414]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-serif-editorial font-bold truncate text-[#141414]">
                      {dest.name}
                    </h4>
                    <p className="text-[10px] text-[#141414]/60 truncate">{dest.country} • {dest.idealDays}</p>
                    <p className="text-xs font-bold text-[#D95D39] mt-0.5">
                      ~{currSym}{Math.round(dest.estimatedDailyBudget * currRate)} / day
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => onExploreDestination(dest)}
                      className="p-1.5 bg-[#141414] text-[#F5F5F0] hover:bg-[#D95D39] transition-colors cursor-pointer"
                      title="Explore"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onRemoveBookmark(dest.id)}
                      className="p-1.5 border border-[#141414]/30 hover:border-rose-600 hover:text-rose-600 transition-colors cursor-pointer text-xs"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
