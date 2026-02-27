'use client';

import type { LotInputs } from '@/types';

interface Props {
  inputs: LotInputs;
  onChange: (inputs: LotInputs) => void;
  lotArea: number;
}

function Toggle({
  value,
  onChange,
  label,
  id,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  label: string;
  id: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <label htmlFor={id} className="text-sm font-medium text-[#0f1117] cursor-pointer flex-1">
        {label}
      </label>
      <button
        id={id}
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className="toggle-track shrink-0"
        style={{ background: value ? 'var(--green)' : 'var(--rule)' }}
      >
        <div
          className="toggle-thumb"
          style={{ transform: value ? 'translateX(22px)' : 'translateX(0)' }}
        />
      </button>
      <span
        className="text-xs font-mono w-8 shrink-0"
        style={{ color: value ? 'var(--green)' : '#888' }}
      >
        {value ? 'YES' : 'NO'}
      </span>
    </div>
  );
}

function NumberInput({
  label,
  id,
  value,
  onChange,
  placeholder,
  unit = 'm',
  note,
}: {
  label: string;
  id: string;
  value: number;
  onChange: (v: number) => void;
  placeholder?: string;
  unit?: string;
  note?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-[#0f1117] mb-1">
        {label}
      </label>
      {note && <p className="text-xs text-[#666] mb-1.5">{note}</p>}
      <div className="relative">
        <input
          id={id}
          type="number"
          min={0}
          step={0.1}
          value={value || ''}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          placeholder={placeholder}
          className="w-full border border-[#d4cfc5] bg-white rounded px-3 py-2 pr-10 text-sm font-mono focus:outline-none focus:border-[#c8470a] focus:ring-1 focus:ring-[#c8470a] transition-colors"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#888] font-mono">
          {unit}
        </span>
      </div>
    </div>
  );
}

export default function InputForm({ inputs, onChange, lotArea }: Props) {
  const set = (field: keyof LotInputs) => (value: number | boolean) =>
    onChange({ ...inputs, [field]: value });

  return (
    <div className="bg-white border border-[#d4cfc5] rounded-xl p-6 shadow-sm">
      {/* Header */}
      <div className="border-b border-[#d4cfc5] pb-4 mb-6">
        <h2 className="font-serif text-xl text-[#0f1117]">Lot Details</h2>
        <p className="text-xs text-[#888] mt-1">
          Enter your lot measurements to calculate what you can build.
        </p>
      </div>

      <div className="space-y-5">
        <NumberInput
          label="Lot Frontage"
          id="lot-frontage"
          value={inputs.lotFrontage}
          onChange={set('lotFrontage') as (v: number) => void}
          placeholder="e.g. 7.5"
          note="Width of your lot at the street"
        />

        <NumberInput
          label="Lot Depth"
          id="lot-depth"
          value={inputs.lotDepth}
          onChange={set('lotDepth') as (v: number) => void}
          placeholder="e.g. 38.0"
          note="Distance from front to rear lot line"
        />

        <NumberInput
          label="Front Setback (existing)"
          id="front-setback"
          value={inputs.frontSetback}
          onChange={set('frontSetback') as (v: number) => void}
          placeholder="e.g. 4.5"
          note="Distance from front lot line to existing house"
        />

        {/* Lot area display */}
        {inputs.lotFrontage > 0 && inputs.lotDepth > 0 && (
          <div
            className="rounded-lg px-4 py-3 flex items-center justify-between animate-fade-in"
            style={{ background: 'var(--paper)', border: '1px solid var(--rule)' }}
          >
            <span className="text-xs font-medium text-[#666]">Calculated Lot Area</span>
            <span className="font-mono text-sm font-medium text-[#0f1117]">
              {lotArea.toFixed(1)} sqm
            </span>
          </div>
        )}

        {/* Toggles */}
        <div
          className="rounded-lg px-4 py-4 space-y-4"
          style={{ background: 'var(--paper)', border: '1px solid var(--rule)' }}
        >
          <Toggle
            id="has-laneway"
            label="Does the lot abut a public laneway?"
            value={inputs.hasLaneway}
            onChange={set('hasLaneway') as (v: boolean) => void}
          />
          <div className="border-t border-[#d4cfc5]" />
          <Toggle
            id="is-corner"
            label="Is this a corner lot?"
            value={inputs.isCorner}
            onChange={set('isCorner') as (v: boolean) => void}
          />
        </div>
      </div>

      {/* Zone check link */}
      <div className="mt-6 pt-5 border-t border-[#d4cfc5]">
        <a
          href="https://www.toronto.ca/city-government/data-research-maps/maps/map-toronto-zoning-bylaw/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm font-medium transition-colors group"
          style={{ color: 'var(--accent)' }}
        >
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          <span className="group-hover:underline">Check your zoning at toronto.ca/maps</span>
          <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
        <p className="text-xs text-[#999] mt-1.5">
          This tool assumes eligible residential zones (R, RD, RS, RT, RM).
        </p>
      </div>
    </div>
  );
}
