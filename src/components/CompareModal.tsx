import React from 'react';
import { ArrowLeftRight, X } from 'lucide-react';
import {
  ADMIN_UNITS,
  AREA_RANK,
  COMPARE_PRESETS,
  GDP_RANK,
  POPULATION_RANK,
  UNIT_BY_ID,
  formatArea,
  formatGdp,
} from '../data/atlasData';
import { MACRO_REGIONS } from '../data/countryConfig';

interface CompareModalProps {
  isOpen: boolean;
  compareIds: string[];
  onChangeCompareIds: (ids: string[]) => void;
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  isOpen,
  compareIds,
  onChangeCompareIds,
  onClose,
}) => {
  if (!isOpen) return null;

  const selectedUnits = compareIds
    .map((id) => UNIT_BY_ID[id])
    .filter(Boolean);

  function handleSlotChange(slotIdx: number, newId: string) {
    const next = [...compareIds];
    next[slotIdx] = newId;
    onChangeCompareIds(next);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ArrowLeftRight className="h-5 w-5 text-teal-400" />
            <div>
              <h2 className="text-base font-bold">주·특별시 3곳 비교하기</h2>
              <p className="text-xs text-slate-300">
                인구·면적·1인당 GRDP·수계·핵심 산업을 나란히 비교합니다
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <span className="text-xs font-bold text-slate-500">추천 프리셋:</span>
          {COMPARE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChangeCompareIds(preset.unitIds)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
              title={preset.description}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Comparison Grid */}
        <div className="custom-scrollbar overflow-y-auto p-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {[0, 1, 2].map((slotIdx) => {
              const u = selectedUnits[slotIdx] ?? ADMIN_UNITS[slotIdx];
              const reg = MACRO_REGIONS[u.regionId];

              return (
                <div
                  key={slotIdx}
                  className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <select
                    value={u.id}
                    onChange={(e) => handleSlotChange(slotIdx, e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-bold text-slate-900 focus:border-indigo-500 focus:outline-none"
                  >
                    {ADMIN_UNITS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.nameKo} ({opt.nameEn})
                      </option>
                    ))}
                  </select>

                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-bold ${reg.badgeClass}`}
                    >
                      {reg.nameKo}
                    </span>
                    <span className="text-xs text-slate-500">{u.nameLocal}</span>
                  </div>

                  <div className="space-y-2 rounded-lg bg-white p-3 text-xs ring-1 ring-slate-200">
                    <div className="flex justify-between">
                      <span className="text-slate-500">주도</span>
                      <span className="font-bold text-slate-900">
                        {u.capitalKo} ({u.capitalPopText})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">인구</span>
                      <span className="font-bold text-slate-900">
                        {u.populationText} ({POPULATION_RANK[u.id]}위)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">면적</span>
                      <span className="font-bold text-slate-900">
                        {formatArea(u.areaKm2)} ({AREA_RANK[u.id]}위)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">1인당 GRDP</span>
                      <span className="font-bold text-indigo-700">
                        {formatGdp(u.gdpPerCapitaUsd)} ({GDP_RANK[u.id]}위)
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">수계</span>
                      <span className="font-semibold text-sky-700">
                        {u.hydroSystem}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">유네스코 유산</span>
                      <span className="font-semibold text-violet-700">
                        {u.unescoCount}건
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 text-[11px] font-bold text-slate-500">
                      핵심 산업
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {u.keyIndustries.map((ind) => (
                        <span
                          key={ind}
                          className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 ring-1 ring-slate-200"
                        >
                          {ind}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600">
                    {u.highlightStory}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
