import React, { useState } from 'react';
import { TravelStory } from '../types';
import { TRAVEL_STORIES } from '../data/travelData';
import { BookOpen, Clock, User, ArrowRight, X } from 'lucide-react';

export const TravelStories: React.FC = () => {
  const [selectedStory, setSelectedStory] = useState<TravelStory | null>(null);

  return (
    <section className="py-12 md:py-20 px-4 md:px-8 border-b border-[#141414] bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#141414] pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-[#D95D39]" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#141414]/60">
                LITERARY ATELIER // ESSAYS & CRITICISM
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif-editorial font-bold tracking-tight text-[#141414]">
              Travel Stories & <span className="italic font-normal">Dispatches</span>
            </h2>
          </div>
          <p className="text-xs text-[#141414]/70 max-w-md font-light leading-relaxed">
            In-depth reflections by resident architects, philosophers, and travelers exploring the sacred geometry of the globe.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TRAVEL_STORIES.map((story) => (
            <article
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="group cursor-pointer border border-[#141414] bg-white flex flex-col justify-between transition-all hover:-translate-y-1"
            >
              <div className="relative h-60 w-full overflow-hidden border-b border-[#141414]">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#141414] text-[#F5F5F0] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.2em]">
                  {story.issueNo}
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-[#141414]/60">
                    <span>{story.destination}</span>
                    <span>•</span>
                    <span>{story.readTime}</span>
                  </div>

                  <h3 className="text-xl font-serif-editorial font-bold leading-snug group-hover:text-[#D95D39] transition-colors">
                    {story.title}
                  </h3>

                  <p className="text-xs text-[#141414]/70 line-clamp-3 font-light leading-relaxed">
                    {story.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#141414]/20 flex items-center justify-between">
                  <div className="text-[10px]">
                    <span className="font-bold text-[#141414] block">{story.author}</span>
                    <span className="text-[#141414]/50">{story.role}</span>
                  </div>

                  <span className="text-xs font-black uppercase tracking-wider text-[#141414] group-hover:text-[#D95D39] flex items-center gap-1">
                    Read Essay <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full Essay Modal */}
        {selectedStory && (
          <div className="fixed inset-0 z-50 bg-[#141414]/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#F5F5F0] border-2 border-[#141414] max-w-2xl w-full max-h-[90vh] overflow-y-auto relative p-6 sm:p-10 shadow-2xl">
              
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-6 right-6 p-2 bg-[#141414] text-[#F5F5F0] hover:bg-[#D95D39] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-[#141414] text-[#F5F5F0] text-[9px] font-black uppercase tracking-widest">
                    {selectedStory.issueNo}
                  </span>
                  <span className="text-xs text-[#141414]/60 uppercase font-bold tracking-wider">
                    {selectedStory.destination} • {selectedStory.date}
                  </span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif-editorial font-bold leading-tight">
                  {selectedStory.title}
                </h2>

                <div className="flex items-center gap-3 py-3 border-y border-[#141414]">
                  <div>
                    <p className="text-xs font-bold text-[#141414]">{selectedStory.author}</p>
                    <p className="text-[10px] text-[#141414]/60">{selectedStory.role}</p>
                  </div>
                  <span className="ml-auto text-xs font-mono text-[#141414]/50">{selectedStory.readTime}</span>
                </div>

                <div className="h-64 overflow-hidden border border-[#141414]">
                  <img
                    src={selectedStory.image}
                    alt={selectedStory.title}
                    className="w-full h-full object-cover filter contrast-105"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="prose text-sm text-[#141414] leading-relaxed font-light space-y-4">
                  <p className="text-base font-serif-editorial italic font-medium leading-relaxed border-l-2 border-[#D95D39] pl-4">
                    "{selectedStory.excerpt}"
                  </p>
                  <p>{selectedStory.content}</p>
                  <p>
                    The rhythm of deliberate travel requires surrender to silence. As we curate future itineraries, we invite our travelers not to collect passport stamps, but to dwell within the sacred negative space of each landscape.
                  </p>
                </div>

                <div className="pt-6 border-t border-[#141414] flex justify-end">
                  <button
                    onClick={() => setSelectedStory(null)}
                    className="px-6 py-2.5 bg-[#141414] text-[#F5F5F0] text-xs font-black uppercase tracking-widest hover:bg-[#D95D39] cursor-pointer"
                  >
                    Close Essay
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
