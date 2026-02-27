'use client';

import type { MultiplexResult } from '@/types';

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

export default function MultiplexCard({ result, lotArea }: { result: MultiplexResult; lotArea: number }) {
  const eligible = result.eligible;

  return (
    <div className="bg-white rounded-xl border border-[#d4cfc5] overflow-hidden shadow-sm">
      {/* Header stripe */}
      <div className="h-1" style={{ background: eligible ? 'var(--green)' : 'var(--red)' }} />

      <div className="px-6 py-5 border-b border-[#d4cfc5] flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-[#888] mb-1">BY-LAW 1082-2023 · IN FORCE SEPT 18, 2023</div>
          <h3 className="font-serif text-xl text-[#0f1117]">Multiplex Bylaw</h3>
        </div>
        <span className={`mt-1 shrink-0 inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${eligible ? 'badge-green' : 'badge-red'}`}>
          {eligible ? '✓ PERMITTED' : '✕ NOT PERMITTED'}
        </span>
      </div>

      <div className="px-6 py-5">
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
            <Row label="Max units (as-of-right)" value={`${result.maxUnits} units`} />
            <Row label="Min lot area for 4 units" value="200 sqm" flag={lotArea < 200} />
            <Row label="Min frontage for 4 units" value="6 m" />
            <Row label="Max height" value="14 m / 4 storeys" />
            <Row label="Front setback (applied)" value={`${result.frontSetback.toFixed(1)} m`} />
            <Row label="Interior side setback" value={`${result.interiorSideSetback} m per side`} />
            <Row
              label="Exterior side setback"
              value={result.exteriorSideSetback === 2.7 ? '2.7 m (corner lot)' : '0.9 m (not a corner)'}
            />
            <Row label="Rear setback" value={`${result.rearSetback} m`} />
            <Row
              label="Buildable depth (est.)"
              value={result.buildableDepth > 0 ? `${result.buildableDepth.toFixed(1)} m` : 'N/A'}
              flag={result.buildableDepth <= 0}
            />
            <Row label="Max lot coverage" value={`45% → ${result.maxLotCoverageSqm.toFixed(1)} sqm`} />
            <Row label="Max GFA (est., 4 storeys)" value={`${result.maxGFA.toLocaleString()} sqm`} />
            <Row label="Parking required" value="0 spaces" />
          </tbody>
        </table>

        <p className="mt-4 text-xs text-[#888] leading-relaxed">
          <strong>Note:</strong> Applies to lots in residential zones R, RD, RS, RT, RM.{' '}
          <a
            href="https://www.toronto.ca/city-government/data-research-maps/maps/map-toronto-zoning-bylaw/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: 'var(--accent)' }}
          >
            Confirm your zone at toronto.ca/maps.
          </a>{' '}
          GFA estimate is illustrative and assumes full 4-storey build on 45% coverage footprint.
        </p>
      </div>
    </div>
  );
}
