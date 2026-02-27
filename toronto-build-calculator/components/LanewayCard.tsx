'use client';

import type { LanewayResult } from '@/types';

function Row({ label, value, flag }: { label: string; value: string; flag?: boolean }) {
  return (
    <tr>
      <td className="text-[#555] border-b border-[#ede9e1]">{label}</td>
      <td className={`text-right font-mono font-medium border-b border-[#ede9e1] ${flag ? 'text-[#b91c1c]' : 'text-[#0f1117]'}`}>
        {value}
      </td>
    </tr>
  );
}

export default function LanewayCard({
  result,
  hasLaneway,
  lotDepth,
}: {
  result: LanewayResult;
  hasLaneway: boolean;
  lotDepth: number;
}) {
  const showReview = !hasLaneway;
  const eligible = result.eligible;

  return (
    <div className="bg-white rounded-xl border border-[#d4cfc5] overflow-hidden shadow-sm">
      <div
        className="h-1"
        style={{ background: showReview ? 'var(--amber)' : eligible ? 'var(--green)' : 'var(--red)' }}
      />

      <div className="px-6 py-5 border-b border-[#d4cfc5] flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#888] mb-1">BY-LAW 810-2018 (AS AMENDED)</div>
          <h3 className="font-serif text-xl text-[#0f1117]">Laneway Suite Bylaw</h3>
        </div>
        <span
          className={`mt-1 shrink-0 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${
            showReview ? 'badge-amber' : eligible ? 'badge-green' : 'badge-red'
          }`}
        >
          {showReview ? '⚠ REQUIRES REVIEW' : eligible ? '✓ PERMITTED' : '✕ NOT PERMITTED'}
        </span>
      </div>

      <div className="px-6 py-5">
        {showReview ? (
          <div className="rounded-lg px-4 py-4 badge-amber text-sm">
            <strong>Laneway not confirmed.</strong> You indicated this lot does not abut a public laneway. Toggle
            &ldquo;Has laneway&rdquo; on if it does — laneway access is required for this bylaw to apply.
          </div>
        ) : (
          <>
            {!eligible && (
              <div className="mb-4 rounded-lg px-4 py-3 badge-red text-sm">
                <strong>Eligibility issues:</strong>
                <ul className="mt-1 list-disc list-inside space-y-0.5">
                  {result.ineligibleReasons.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}

            <table className="w-full data-table">
              <tbody>
                <Row label="Eligible" value={eligible ? 'Yes' : 'No'} flag={!eligible} />
                <Row
                  label="Est. max GFA"
                  value={`${result.maxGFA.toFixed(1)} sqm (lesser of 60 sqm or rear yard area)`}
                />
                <Row label="Est. rear yard area" value={`${result.rearYardEstimate.toFixed(1)} sqm`} />
                <Row label="Max height (rear wall)" value={`${result.maxHeightRearWall} m`} />
                <Row label="Max height (peak / flat roof)" value={`${result.maxHeightPeak} m / ${result.maxHeightRearWall} m`} />
                <Row label="Laneway setback (min)" value={`${result.lanewaySetback} m`} />
                <Row label="Side setbacks (min)" value={`${result.sideSetback} m per side`} />
                <Row
                  label="Est. available depth"
                  value={result.availableDepth > 0 ? `${result.availableDepth.toFixed(1)} m` : 'Insufficient depth'}
                  flag={result.availableDepth <= 0}
                />
                <Row label="Lot depth minimum" value="16 m" flag={lotDepth < 16} />
              </tbody>
            </table>

            <div className="mt-4 space-y-2">
              <p className="text-xs text-[#888] leading-relaxed">
                <strong>GFA note:</strong> Exact GFA limit depends on your actual rear yard area. This is an estimate using ~35% of lot depth as rear yard.
              </p>
              <p className="text-xs text-[#888] leading-relaxed">
                <strong>Depth assumption:</strong> Available depth calculated assuming a 10 m main building depth from front setback.
                Actual available depth will vary.
              </p>
              <p className="text-xs text-[#888] leading-relaxed">
                <strong>Requirement:</strong> A main dwelling must already exist on the lot.
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
