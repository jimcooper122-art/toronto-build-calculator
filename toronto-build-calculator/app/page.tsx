'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { LotInputs, CalculationResults } from '@/types';
import { calculate } from '@/lib/calculations';
import { logCalculation } from '@/lib/supabase';
import InputForm from '@/components/InputForm';
import StrategySection from '@/components/StrategySection';
import MultiplexCard from '@/components/MultiplexCard';
import LanewayCard from '@/components/LanewayCard';
import GardenCard from '@/components/GardenCard';

const DEFAULT_INPUTS: LotInputs = {
  lotFrontage: 0,
  lotDepth: 0,
  frontSetback: 0,
  hasLaneway: false,
  isCorner: false,
};

function hasValidInputs(inputs: LotInputs): boolean {
  return inputs.lotFrontage > 0 && inputs.lotDepth > 0;
}

export default function HomePage() {
  const [inputs, setInputs] = useState<LotInputs>(DEFAULT_INPUTS);
  const [results, setResults] = useState<CalculationResults | null>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  const handleChange = useCallback((newInputs: LotInputs) => {
    setInputs(newInputs);

    if (hasValidInputs(newInputs)) {
      const res = calculate(newInputs);
      setResults(res);

      // Debounced Supabase logging
      clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        logCalculation({
          lot_frontage: newInputs.lotFrontage,
          lot_depth: newInputs.lotDepth,
          front_setback: newInputs.frontSetback,
          has_laneway: newInputs.hasLaneway,
          is_corner: newInputs.isCorner,
        });
      }, 2000);
    } else {
      setResults(null);
    }
  }, []);

  useEffect(() => {
    return () => clearTimeout(debounceRef.current);
  }, []);

  const lotArea = inputs.lotFrontage * inputs.lotDepth;

  return (
    <div className="min-h-screen grid-bg">
      {/* Header */}
      <header className="border-b border-[#d4cfc5] bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded flex items-center justify-center text-white text-xs font-mono font-bold shrink-0"
              style={{ background: 'var(--ink)' }}
            >
              TBC
            </div>
            <div>
              <h1 className="font-serif text-lg text-[#0f1117] leading-none">Toronto Build Calculator</h1>
              <p className="text-xs text-[#888] mt-0.5">As-of-right development potential under City bylaws</p>
            </div>
          </div>
          <a
            href="https://www.toronto.ca/city-government/data-research-maps/maps/map-toronto-zoning-bylaw/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border transition-colors"
            style={{ borderColor: 'var(--rule)', color: 'var(--accent)' }}
          >
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
            </svg>
            Check Zoning
          </a>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="lg:grid lg:grid-cols-[360px_1fr] lg:gap-8 space-y-6 lg:space-y-0">
          {/* LEFT — Input form */}
          <div className="lg:sticky lg:top-[73px] lg:self-start">
            <InputForm inputs={inputs} onChange={handleChange} lotArea={lotArea} />

            {/* Bylaw list quick reference */}
            <div className="mt-4 rounded-xl border border-[#d4cfc5] bg-white p-4 text-xs text-[#666] space-y-1.5 shadow-sm">
              <p className="font-medium text-[#333] mb-2">Bylaws Evaluated</p>
              <div className="flex gap-2">
                <span className="font-mono">1082-2023</span>
                <span>Multiplex (up to 4 units)</span>
              </div>
              <div className="flex gap-2">
                <span className="font-mono">810-2018</span>
                <span>Laneway Suites</span>
              </div>
              <div className="flex gap-2">
                <span className="font-mono">575-2022</span>
                <span>Garden Suites</span>
              </div>
            </div>
          </div>

          {/* RIGHT — Results */}
          <div className="space-y-8">
            {!results ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                  style={{ background: 'var(--paper-dark)', border: '1px solid var(--rule)' }}
                >
                  <svg className="w-7 h-7 text-[#aaa]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <p className="font-serif text-lg text-[#888]">Enter lot dimensions to see results</p>
                <p className="text-sm text-[#aaa] mt-1">Results update live as you type</p>
              </div>
            ) : (
              <>
                {/* SECTION 1 — Strategy recommendation */}
                <section>
                  <StrategySection results={results} />
                </section>

                {/* SECTION 2 — Bylaw detail cards */}
                <section>
                  <div className="flex items-center gap-3 mb-4">
                    <h2 className="font-serif text-xl text-[#0f1117]">Bylaw Details</h2>
                    <div className="flex-1 border-t border-[#d4cfc5]" />
                    <span className="text-xs text-[#888]">feeds into strategy above</span>
                  </div>
                  <div className="space-y-4">
                    <MultiplexCard result={results.multiplex} lotArea={results.lotArea} />
                    <LanewayCard
                      result={results.laneway}
                      hasLaneway={inputs.hasLaneway}
                      lotDepth={inputs.lotDepth}
                    />
                    <GardenCard
                      result={results.garden}
                      hasLaneway={inputs.hasLaneway}
                      lotArea={results.lotArea}
                    />
                  </div>
                </section>
              </>
            )}

            {/* Disclaimer — always visible when results exist */}
            {results && (
              <div
                className="rounded-xl px-5 py-4 text-xs text-[#666] leading-relaxed border animate-fade-in"
                style={{ background: 'var(--paper)', borderColor: 'var(--rule)' }}
              >
                <p className="font-medium text-[#444] mb-1">⚠ Disclaimer</p>
                <p>
                  This tool provides estimates based on as-of-right zoning rules only. It does not account for
                  site-specific constraints, easements, heritage overlays, Ontario Building Code requirements, or
                  required inspections. Always consult the City of Toronto and a licensed professional before
                  proceeding.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
