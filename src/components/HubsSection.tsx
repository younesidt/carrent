import { Plane } from 'lucide-react';
import { AIRPORT_HUBS } from '../data/fleet';

export function HubsSection() {
  return (
    <section id="hubs" className="bg-white py-14 sm:py-16 lg:py-20 border-t border-[#F0F0EE]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="space-y-2.5">
          <h2 className="text-[24px] sm:text-[29px] font-bold tracking-[-0.025em] leading-[1.18] text-[#141414] [text-wrap:balance]">
            Moroccan airport &amp; city hubs
          </h2>
          <p className="text-[14px] sm:text-[15px] text-[#52524E] leading-[1.55]">
            24/7 digital key pickup and drop-off at major international airports across the Kingdom.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AIRPORT_HUBS.map((hub) => (
            <article
              key={hub.id}
              className="relative overflow-hidden text-left rounded-[16px] border border-[#E5E5E2] bg-gradient-to-b from-white via-[#FCFCFB] to-[#F4F4F1] p-5 sm:p-6 shadow-[0_4px_16px_rgba(20,20,20,0.04),inset_0_1px_0_rgba(255,255,255,0.9)] flex flex-col justify-between select-none"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center justify-center min-w-[46px] h-8 px-2.5 rounded-[8px] bg-[#141414] text-white font-mono text-[12px] font-semibold tracking-[0.08em] shadow-[0_3px_8px_rgba(20,20,20,0.14)]">
                    {hub.shortCode}
                  </span>
                  <span className="w-8 h-8 rounded-[8px] border border-[#E8E8E5] bg-white/80 text-[#6B6B68] flex items-center justify-center">
                    <Plane className="w-4 h-4 stroke-[1.7]" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 text-[18px] font-bold tracking-[-0.02em] text-[#141414]">
                  {hub.name}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#52524E]">
                  {hub.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#E6E6E3] flex items-baseline justify-between gap-2">
                <span className="text-[11.5px] font-medium uppercase tracking-[0.06em] text-[#6B6B68]">
                  24/7 Express
                </span>
                <span className="font-mono tabular-nums text-[13px] font-semibold text-[#141414]">
                  {hub.carsReady} cars ready
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
