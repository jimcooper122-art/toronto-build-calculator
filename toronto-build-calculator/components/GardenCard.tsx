'use client';

import type { GardenResult } from '@/types';

function Row({ label, value, flag }: { label: string; value: string; flag?: boolean }) {
  return (
    <tr>
      <td className="text-[#555] border-b border-[#ede9e1]">{label}</td>
      <td
        className={`text-right font-mono font-medium border-b border-[#ede9e1] ${
          flag ? 'text-[#b91c1c]' : 'text-[#0f1117]'
        }`}
      >
        {value}
      </td>
    </tr>
  );
}

export default function GardenCard({
  result,
  hasLaneway,
  lotArea,
}: {
  result: GardenResult;
  hasLaneway: boolean;
  lotArea: number;
}) {
  const eligible = result.eligible;

  return (
    <div className="bg-white rounded-xl border border-[#d4cfc5] overflow-hidden shadow-sm">
      <div className="h-1" style={{ background: eligible ? 'var(--green)' : 'var(--red)' }} />

      <div className="px-6 py-5 border-b border-[#d4cfc5] flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#888] mb-1">BY-LAW 575-2022 · IN FORCE JUNE 2022</div>
          <h3 className="font-serif text-xl text-[#0f1117]">Garden Suite Bylaw</h3>
        </div>
        <span
          className={`mt-1 shrink-0 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${
            eligible ? 'badge-green' : 'badge-red'
          }`}
        >
          {eligible ? '✓ PERMITTED' : '✕ NOT PERMITTED'}
        </span>
      </div>

      <div className="px-6 py-5">
        {hasLaneway && (
          <div className="mb-4 rounded-lg px-4 py-3 bg-[#dbeafe] border border-[#bfdbfe] text-[#1e40af] text-sm">
            <strong>Laneway lot note:</strong> Garden and laneway suites are both potentially available on laneway lots — you can only build one, but you can choose which. Strategy D (page top) considers building both where policy permits.
          </div>
        )}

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
            <Row label="Min lot area" value="300 sqm" flag={lotArea < 300} />
            <Row label="Min lot frontage" value="6 m" />
            <Row
              label="Max GFA (16% of lot area)"
              value={`${result.maxGFAByArea.toFixed(1)} sqm`}
            />
            <Row label="Max GFA (flat cap)" value={`${result.maxGFAFlat} sqm`} />
            <Row
              label="Applied max GFA (lesser)"
              value={`${result.maxGFA.toFixed(1)} sqm`}
            />
            <Row label="Max height (to peak)" value={`${result.maxHeight} m`} />
            <Row label="Rear lot line setback (min)" value={`${result.rearSetback} m`} />
            <Row label="Side setbacks (min)" value={`${result.sideSetback} m per side`} />
            <Row
              label="Est. available depth"
              value={
                result.availableDepth > 0
                  ? `${result.availableDepth.toFixed(1)} m`
                  : 'Insufficient depth'
              }
              flag={result.availableDepth <= 0}
            />
            <Row label="Parking required" value="0 spaces" />
          </tbody>
        </table>

        <div className="mt-4 space-y-2">
          <p className="text-xs text-[#888] leading-relaxed">
            <strong>Max lot coverage:</strong> All structures combined must not exceed 40% of lot area. This tool cannot calculate existing coverage — consult a surveyor or professional.
          </p>
          <p className="text-xs text-[#888] leading-relaxed">
            <strong>Depth assumption:</strong> Available depth calculated assuming a 10 m main building depth. Actual depth will vary.
          </p>
          <p className="text-xs text-[#888] leading-relaxed">
            <strong>Requirement:</strong> Main dwelling must be a detached or semi-detached house. Confirm before proceeding.
          </p>
        </div>
      </div>
    </div>
  );
}
