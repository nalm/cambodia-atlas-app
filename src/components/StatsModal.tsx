import React, { useMemo, useState } from 'react';
import { ArrowUpDown, BarChart3, X } from 'lucide-react';
import {
  ADMIN_UNITS,
  TOTAL_AREA_KM2,
  TOTAL_POPULATION_MAN,
  UNITS_BY_REGION,
  formatArea,
  formatGdp,
} from '../data/atlasData';
import { MACRO_REGIONS, MACRO_REGION_ORDER } from '../data/countryConfig';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUnit: (unitId: string) => void;
}

type SortKey = 'population' | 'area' | 'gdp' | 'districts';

export const StatsModal: React.FC<StatsModalProps> = ({
  isOpen,
  onClose,
  onSelectUnit,
}) => {
  const [sortKey, setSortKey] = useState<SortKey>('population');
  const [sortDesc, setSortDesc] = useState<boolean>(true);

  const sortedUnits = useMemo(() => {
    const copy = [...ADMIN_UNITS];
    copy.sort((a, b) => {
      const valA =
        sortKey === 'population'
          ? a.populationMan
          : sortKey === 'area'
            ? a.areaKm2
            : sortKey === 'gdp'
              ? a.gdpPerCapitaUsd
              : a.specialMetricValue;
      const valB =
        sortKey === 'population'
          ? b.populationMan
          : sortKey === 'area'
            ? b.areaKm2
            : sortKey === 'gdp'
              ? b.gdpPerCapitaUsd
              : b.specialMetricValue;
      return sortDesc ? valB - valA : valA - valB;
    });
    return copy;
  }, [sortKey, sortDesc]);

  if (!isOpen) return null;

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDesc((v) => !v);
    } else {
      setSortKey(key);
      setSortDesc(true);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BarChart3 className="h-5 w-5 text-indigo-400" />
            <div>
              <h2 className="text-base font-bold">
                캄보디아 25개 주·특별시 전체 통계
              </h2>
              <p className="text-xs text-slate-300">
                총 인구 약 {Math.round(TOTAL_POPULATION_MAN).toLocaleString('ko-KR')}만 명 · 육지 면적{' '}
                {TOTAL_AREA_KM2.toLocaleString('ko-KR')} km²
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

        {/* Body */}
        <div className="custom-scrollbar space-y-5 overflow-y-auto p-5">
          {/* 4 Macro-Region Summary */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MACRO_REGION_ORDER.map((regId) => {
              const reg = MACRO_REGIONS[regId];
              const units = UNITS_BY_REGION[regId];
              const popSum = units.reduce((acc, u) => acc + u.populationMan, 0);
              const areaSum = units.reduce((acc, u) => acc + u.areaKm2, 0);
              return (
                <div
                  key={regId}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: reg.color }}
                    />
                    <span className="text-xs font-bold text-slate-900">
                      {reg.nameKo}
                    </span>
                  </div>
                  <div className="mt-2 text-xs text-slate-600">
                    <div>
                      행정구역: <strong>{units.length}개</strong>
                    </div>
                    <div>
                      인구 합계: <strong>약 {Math.round(popSum).toLocaleString('ko-KR')}만 명</strong>
                    </div>
                    <div>
                      면적 합계: <strong>{areaSum.toLocaleString('ko-KR')} km²</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Sortable Table */}
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="px-3 py-2.5 font-bold">#</th>
                  <th className="px-3 py-2.5 font-bold">주·특별시</th>
                  <th className="px-3 py-2.5 font-bold">권역</th>
                  <th className="px-3 py-2.5 font-bold">주도</th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => toggleSort('population')}
                      className="inline-flex items-center gap-1 hover:text-indigo-700"
                    >
                      인구 <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => toggleSort('area')}
                      className="inline-flex items-center gap-1 hover:text-indigo-700"
                    >
                      면적 <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => toggleSort('gdp')}
                      className="inline-flex items-center gap-1 hover:text-indigo-700"
                    >
                      1인당 GRDP <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-3 py-2.5 font-bold">
                    <button
                      type="button"
                      onClick={() => toggleSort('districts')}
                      className="inline-flex items-center gap-1 hover:text-indigo-700"
                    >
                      시·군·구 <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sortedUnits.map((u, idx) => {
                  const reg = MACRO_REGIONS[u.regionId];
                  return (
                    <tr
                      key={u.id}
                      onClick={() => {
                        onSelectUnit(u.id);
                        onClose();
                      }}
                      className="cursor-pointer transition hover:bg-indigo-50/60"
                    >
                      <td className="px-3 py-2 font-semibold text-slate-400">
                        {idx + 1}
                      </td>
                      <td className="px-3 py-2">
                        <div className="font-bold text-slate-900">
                          {u.nameKo}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {u.nameEn}
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span
                          className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${reg.badgeClass}`}
                        >
                          {reg.nameKo.split(' · ')[0]}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-700">
                        {u.capitalKo}
                      </td>
                      <td className="px-3 py-2 font-bold text-slate-900">
                        {u.populationText}
                      </td>
                      <td className="px-3 py-2 text-slate-700">
                        {formatArea(u.areaKm2)}
                      </td>
                      <td className="px-3 py-2 font-semibold text-indigo-700">
                        {formatGdp(u.gdpPerCapitaUsd)}
                      </td>
                      <td className="px-3 py-2 text-slate-600">
                        {u.specialMetricValue}개
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
