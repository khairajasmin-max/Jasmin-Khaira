import React, { useState } from 'react';
import { DestinationCard, CurrencyCode } from '../types';
import { SAMPLE_DESTINATIONS, CURRENCY_RATES } from '../data/travelData';
import { MapPin, Star, ArrowUpRight, Compass, Filter, Bookmark, Check } from 'lucide-react';

interface DestinationBentoProps {
  currency: CurrencyCode;
  onSelectDestination: (dest: DestinationCard) => void;
  onBookmarkDestination?: (dest: DestinationCard) => void;
  bookmarkedIds?: string[];
}

type RegionFilter = 'All' | 'Europe' | 'Asia-Pacific' | 'Nordic' | 'Tropical';

export const DestinationBento: React.FC<DestinationBentoProps> = ({
  currency,
  onSelectDestination,
  onBookmarkDestination,
  bookmarkedIds = [],
}) => {
  const [selectedRegion, setSelectedRegion] = useState<RegionFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const currRate = CURRENCY_RATES[currency].rate;
  const currSym = CURRENCY_RATES[currency].symbol;

  const filteredDestinations = SAMPLE_DESTINATIONS.filter((dest) => {
    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
    const matchesQuery =
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesQuery;
  });

  return (
    <section className="py-12 md:py-20 px-4 md:px-8 border-b border-[#141414] bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#141414] pb-6 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-4 h-4 text-[#D95D39]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#141414]/60">
                CURATED ARCHIVE // GLOBAL INDEX
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif-editorial font-bold tracking-tight text-[#141414]">
              Where Will You <span className="italic font-normal">Wander Next?</span>
            </h2>
          </div>

          {/* Region Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Europe', 'Asia-Pacific', 'Nordic', 'Tropical'] as RegionFilter[]).map((region) => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] font-bold border border-[#141414] transition-all cursor-pointer ${
                  selectedRegion === region
                    ? 'bg-[#141414] text-[#F5F5F0]'
                    : 'bg-[#F5F5F0] text-[#141414] hover:bg-[#141414]/10'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((dest, idx) => {
            const isBookmarked = bookmarkedIds.includes(dest.id);
            const isLarge = idx === 0 || idx === 3;

            return (
              <div
                key={dest.id}
                className={`group relative flex flex-col justify-between border border-[#141414] bg-[#F5F5F0] transition-all duration-300 ${
                  isLarge ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                {/* Visual Image Container */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden border-b border-[#141414] bg-[#141414]/10">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-black/20"></div>

                  {/* Badges on Top */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-[#F5F5F0] text-[#141414] border border-[#141414] text-[9px] font-black uppercase tracking-[0.2em]">
                      {dest.region}
                    </span>
                    {onBookmarkDestination && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onBookmarkDestination(dest);
                        }}
                        className={`p-1.5 border border-[#141414] transition-colors cursor-pointer ${
                          isBookmarked
                            ? 'bg-[#D95D39] text-[#F5F5F0]'
                            : 'bg-[#F5F5F0] text-[#141414] hover:bg-[#D95D39] hover:text-[#F5F5F0]'
                        }`}
                        title="Save to Wishlist"
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                    )}
                  </div>

                  {/* Floating Title on image bottom */}
                  <div className="absolute bottom-4 left-4 right-4 text-[#F5F5F0]">
                    <div className="flex items-center gap-1.5 text-xs text-[#F5F5F0]/80 mb-1">
                      <MapPin className="w-3 h-3 text-[#D95D39]" />
                      <span className="font-semibold">{dest.country}</span>
                      <span>•</span>
                      <div className="flex items-center gap-0.5 text-amber-300 font-bold">
                        <Star className="w-3 h-3 fill-current" />
                        <span>{dest.rating.toFixed(2)}</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-serif-editorial font-bold tracking-tight">
                      {dest.name}
                    </h3>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-sm font-serif-editorial italic font-medium text-[#141414]">
                      "{dest.tagline}"
                    </p>
                    <p className="text-xs text-[#141414]/70 leading-relaxed font-light line-clamp-2">
                      {dest.description}
                    </p>
                  </div>

                  {/* Vibe Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {dest.vibe.map((v) => (
                      <span
                        key={v}
                        className="px-2 py-0.5 border border-[#141414]/20 text-[9px] uppercase tracking-wider font-semibold text-[#141414]/80"
                      >
                        {v}
                      </span>
                    ))}
                  </div>

                  {/* Metric Footer & CTA */}
                  <div className="pt-4 border-t border-[#141414]/20 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase tracking-widest text-[#141414]/50 font-bold block">
                        Estimated / Day
                      </span>
                      <span className="text-sm font-black text-[#141414]">
                        {currSym}{Math.round(dest.estimatedDailyBudget * currRate)}
                        <span className="text-[10px] font-normal text-[#141414]/60"> / person</span>
                      </span>
                    </div>

                    <button
                      onClick={() => onSelectDestination(dest)}
                      className="flex items-center gap-1.5 px-3.5 py-2 bg-[#141414] text-[#F5F5F0] text-[10px] font-black uppercase tracking-widest hover:bg-[#D95D39] transition-colors cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
