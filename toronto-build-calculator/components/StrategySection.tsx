'use client';

import type { Strategy, CalculationResults } from '@/types';

function StrategyBadge({ strategy, isBest }: { strategy: Strategy; isBest?: boolean }) {
  if (!strategy.eligible) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded font-medium badge-red">
        <span>✕</span> Not Eligible
      </span>
    );
  }
  if (isBest) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded font-medium badge-green">
        <span>★</span> Best Option
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded font-medium badge-green">
      <span>✓</span> Eligible
    </span>
  );
}

export default function StrategySection({ results }: { results: CalculationResults }) {
  const { bestStrategy, strategies, summaryText } = results;

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Hero card */}
      <div
        className="rounded-xl overflow-hidden border"
        style={{ borderColor: bestStrategy ? 'var(--green)' : 'var(--rule)', borderWidth: bestStrategy ? 2 : 1 }}
      >
        {/* Top accent bar */}
        <div
          className="h-1.5"
          style={{ background: bestStrategy ? 'var(--green)' : 'var(--rule)' }}
        />

        <div className="p-6" style={{ background: bestStrategy ? 'var(--green-light)' : 'var(--paper)' }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-mono font-medium uppercase tracking-widest mb-1"
                style={{ color: bestStrategy ? 'var(--green)' : '#888' }}>
                Maximum Density Recommendation
              </p>
              <h2 className="font-serif text-2xl md:text-3xl text-[#0f1117] leading-tight">
                {bestStrategy ? `Best Strategy: ${bestStrategy.name}` : 'No As-of-Right Strategy Available'}
              </h2>
            </div>
            {bestStrategy && (
              <div className="shrink-0 text-right">
                <div className="font-serif text-4xl text-[#0f1117]">{bestStrategy.units}</div>
                <div className="text-xs text-[#555]">max units</div>
              </div>
            )}
          </div>

          {bestStrategy && (
            <div className="mt-4 flex flex-wrap gap-3">
              <div className="rounded-lg px-4 py-2 bg-white border border-[#a7d3bb]">
                <div className="text-xs text-[#666]">Est. Total Floor Area</div>
                <div className="font-mono font-medium text-[#0f1117]">
                  {Math.round(bestStrategy.gfa).toLocaleString()} sqm
                </div>
              </div>
              <div className="rounded-lg px-4 py-2 bg-white border border-[#a7d3bb]">
                <div className="text-xs text-[#666]">Maximum Units</div>
                <div className="font-mono font-medium text-[#0f1117]">
                  {bestStrategy.units} units
                </div>
              </div>
              <div className="rounded-lg px-4 py-2 bg-white border border-[#a7d3bb]">
                <div className="text-xs text-[#666]">Approval Required</div>
                <div className="font-mono font-medium text-[#1a6b3c]">As-of-right</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Comparison table */}
      <div className="bg-white rounded-xl border border-[#d4cfc5] overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-[#d4cfc5]">
          <h3 className="font-serif text-lg text-[#0f1117]">Strategy Comparison</h3>
          <p className="text-xs text-[#888] mt-0.5">All strategies ranked by unit count and floor area</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full data-table">
            <thead>
              <tr style={{ background: 'var(--paper)' }}>
                <th className="text-left text-xs font-medium text-[#666] border-b border-[#d4cfc5]">Strategy</th>
                <th className="text-right text-xs font-medium text-[#666] border-b border-[#d4cfc5]">Units</th>
                <th className="text-right text-xs font-medium text-[#666] border-b border-[#d4cfc5]">Est. Total GFA</th>
                <th className="text-right text-xs font-medium text-[#666] border-b border-[#d4cfc5]">Status</th>
              </tr>
            </thead>
            <tbody>
              {strategies.map((s) => (
                <tr
                  key={s.id}
                  className={s.eligible ? '' : 'opacity-50'}
                >
                  <td
                    className={`border-b border-[#ede9e1] ${!s.eligible ? 'line-through text-[#999]' : ''}`}
                  >
                    <div className={`text-sm font-medium ${s.eligible ? 'text-[#0f1117]' : 'text-[#999]'}`}>
                      {s.name}
                    </div>
                    {!s.eligible && s.ineligibleReason && (
                      <div className="text-xs text-[#aaa] mt-0.5 no-underline" style={{ textDecoration: 'none' }}>
                        {s.ineligibleReason}
                      </div>
                    )}
                    {s.note && s.eligible && (
                      <div className="text-xs text-[#888] mt-0.5 italic">{s.note}</div>
                    )}
                  </td>
                  <td className="text-right font-mono text-sm border-b border-[#ede9e1] text-[#0f1117]">
                    {s.eligible ? s.units : '—'}
                  </td>
                  <td className="text-right font-mono text-sm border-b border-[#ede9e1] text-[#0f1117]">
                    {s.eligible ? `${Math.round(s.gfa).toLocaleString()} sqm` : '—'}
                  </td>
                  <td className="text-right border-b border-[#ede9e1]">
                    <StrategyBadge strategy={s} isBest={s.isBest} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary paragraph */}
      <div
        className="rounded-xl px-6 py-5 border"
        style={{
          background: 'var(--paper)',
          borderColor: 'var(--rule)',
        }}
      >
        <div className="flex gap-3">
          <div
            className="w-1 rounded-full shrink-0 mt-1"
            style={{ background: bestStrategy ? 'var(--green)' : 'var(--rule)', minHeight: 40 }}
          />
          <p className="text-sm text-[#333] leading-relaxed">{summaryText}</p>
        </div>
      </div>
    </div>
  );
}
