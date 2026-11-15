import React from 'react';
import { BookOpen, Compass, HelpCircle, Route } from 'lucide-react';
import type { Lens, MacroRegionId } from '../types/atlas';
import {
  CAMBODIA_TRIVIA_CARDS,
  ECONOMIC_CORRIDORS,
  HISTORICAL_ERAS,
  LENSES,
  MACRO_REGIONS,
  MACRO_REGION_ORDER,
} from '../data/countryConfig';
import { UNITS_BY_REGION } from '../data/atlasData';

interface OverviewPanelProps {
  activeLens: Lens;
  activeRegionFilter: MacroRegionId | 'all';
  onSelectRegionFilter: (region: MacroRegionId | 'all') => void;
  onSelectUnit: (unitId: string) => void;
}

export const OverviewPanel: React.FC<OverviewPanelProps> = ({
  activeLens,
  activeRegionFilter,
  onSelectRegionFilter,
  onSelectUnit,
}) => {
  const lensMeta = LENSES.find((l) => l.id === activeLens) ?? LENSES[0];

  return (
    <section className="space-y-6">
      {/* Active Lens Contextual Guide */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Compass className="h-4 w-4 text-indigo-600" />
          <span>현재 테마 렌즈 가이드: {lensMeta.label}</span>
        </div>
        <p className="mt-1.5 text-sm text-slate-600">{lensMeta.description}</p>

        {activeLens === 'angkor' && (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
            {HISTORICAL_ERAS.map((era) => (
              <div
                key={era.id}
                className="rounded-xl border border-amber-200 bg-amber-50/50 p-3"
              >
                <div className="text-[11px] font-bold text-amber-800">
                  {era.period}
                </div>
                <div className="mt-0.5 text-sm font-bold text-slate-900">
                  {era.nameKo}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {era.summary}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeLens === 'corridors' && (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {ECONOMIC_CORRIDORS.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
              >
                <div className="flex items-center gap-2">
                  <Route className="h-4 w-4" style={{ color: c.color }} />
                  <span className="text-sm font-bold text-slate-900">
                    {c.nameKo}
                  </span>
                </div>
                <div className="mt-1 text-xs font-semibold text-indigo-700">
                  {c.routeLabel}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {c.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 4 Macro-Region Cards */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-bold text-slate-900">
            <BookOpen className="h-4 w-4 text-indigo-600" />
            <span>캄보디아 4대 지리 권역 한눈에 보기</span>
          </div>
          {activeRegionFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectRegionFilter('all')}
              className="text-xs font-semibold text-indigo-600 hover:underline"
            >
              전체 권역 보기
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {MACRO_REGION_ORDER.map((regId) => {
            const reg = MACRO_REGIONS[regId];
            const units = UNITS_BY_REGION[regId];
            const isActive = activeRegionFilter === regId;

            return (
              <div
                key={regId}
                className={`rounded-2xl border p-4 transition ${
                  isActive
                    ? 'border-indigo-500 bg-indigo-50/30 ring-2 ring-indigo-200'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: reg.color }}
                      />
                      <h3 className="text-base font-bold text-slate-900">
                        {reg.nameKo}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">
                      {reg.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onSelectRegionFilter(isActive ? 'all' : regId)
                    }
                    className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-bold ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {units.length}개 주 {isActive ? '필터 해제' : '필터'}
                  </button>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {reg.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {units.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => onSelectUnit(u.id)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      {u.shortNameKo}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cambodia Trivia / Confusing Names */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
          <HelpCircle className="h-4 w-4 text-amber-600" />
          <span>알아두면 헷갈리지 않는 캄보디아 지리·역사 상식</span>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {CAMBODIA_TRIVIA_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
            >
              <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
                {card.badge}
              </span>
              <h4 className="mt-1.5 text-sm font-bold text-slate-900">
                {card.title}
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {card.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
