import React from 'react';
import {
  Award,
  Building2,
  Compass,
  Droplets,
  Globe2,
  History,
  Landmark,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import type { AdminUnitInfo } from '../types/atlas';
import {
  AREA_RANK,
  GDP_RANK,
  POPULATION_RANK,
  formatArea,
  formatGdp,
} from '../data/atlasData';
import { MACRO_REGIONS } from '../data/countryConfig';

interface UnitDetailProps {
  unit: AdminUnitInfo;
  selectedCityId: string | null;
  onSelectCity: (cityId: string) => void;
  onOpenCompareWithUnit: (unitId: string) => void;
}

export const UnitDetail: React.FC<UnitDetailProps> = ({
  unit,
  selectedCityId,
  onSelectCity,
  onOpenCompareWithUnit,
}) => {
  const region = MACRO_REGIONS[unit.regionId];
  const activeCity =
    unit.cities.find((c) => c.id === selectedCityId) ?? unit.cities[0];

  return (
    <section
      id="detail-section"
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
    >
      {/* Top Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full border px-2.5 py-0.5 text-xs font-bold ${region.badgeClass}`}
            >
              {region.nameKo}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
              {unit.type}
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
              {unit.hydroSystem}
            </span>
            {unit.unescoCount > 0 && (
              <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-bold text-violet-800">
                유네스코 세계유산 {unit.unescoCount}건
              </span>
            )}
          </div>

          <div className="mt-2.5 flex flex-wrap items-baseline gap-3">
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {unit.nameKo}
            </h2>
            <span className="text-lg font-medium text-slate-500">
              {unit.nameLocal} · {unit.nameEn}
            </span>
          </div>
          <p className="mt-1 text-sm font-semibold text-indigo-700">
            {unit.nicknameKo}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">“{unit.slogan}”</p>
        </div>

        <button
          type="button"
          onClick={() => onOpenCompareWithUnit(unit.id)}
          className="shrink-0 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
        >
          다른 주와 비교하기 →
        </button>
      </div>

      {/* 4 Core Metric Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>인구 (2019 센서스 기준)</span>
            <span className="font-bold text-indigo-600">
              전국 {POPULATION_RANK[unit.id]}위
            </span>
          </div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {unit.populationText}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>면적</span>
            <span className="font-bold text-indigo-600">
              전국 {AREA_RANK[unit.id]}위
            </span>
          </div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {formatArea(unit.areaKm2)}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>1인당 GRDP (추정)</span>
            <span className="font-bold text-indigo-600">
              전국 {GDP_RANK[unit.id]}위
            </span>
          </div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {formatGdp(unit.gdpPerCapitaUsd)}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>하위 행정구역</span>
            <span className="font-bold text-slate-500">{unit.code}</span>
          </div>
          <div className="mt-1 text-xl font-extrabold text-slate-900">
            {unit.specialMetricValue}개 {unit.specialMetricLabel}
          </div>
        </div>
      </div>

      {/* Signature Highlight Story Banner */}
      <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 via-orange-50/50 to-white p-4">
        <div className="flex items-start gap-2.5">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
              핵심 하이라이트 · {unit.eraTag}
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">
              {unit.highlightStory}
            </p>
          </div>
        </div>
      </div>

      {/* City Quick-Selector Tabs + Spotlight */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <MapPin className="h-4 w-4 text-rose-600" />
            <span>주도 및 주요 거점 도시</span>
            {!unit.isCapitalLargest && (
              <span className="rounded bg-rose-100 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                주도({unit.capitalKo}) ≠ 최대도시({unit.largestCityKo})
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {unit.cities.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onSelectCity(c.id)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  activeCity?.id === c.id
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                {c.nameKo}
              </button>
            ))}
          </div>
        </div>

        {activeCity && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-base font-bold text-slate-900">
                  {activeCity.nameKo}
                </span>
                <span className="ml-2 text-xs text-slate-500">
                  {activeCity.nameEn}
                </span>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {activeCity.populationText}
              </span>
            </div>
            <p className="mt-1.5 text-sm text-slate-600">{activeCity.note}</p>
            {activeCity.landmarks && activeCity.landmarks.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {activeCity.landmarks.map((lm) => (
                  <span
                    key={lm}
                    className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700"
                  >
                    📍 {lm}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3-Column Detail Dashboard */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Column 1: Geography & Economy */}
        <div className="space-y-4 rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-bold text-slate-900">
            <Compass className="h-4 w-4 text-teal-600" />
            <span>지리 · 산업 특성</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {unit.characteristicsSummary}
          </p>
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Building2 className="h-3.5 w-3.5 text-slate-500" />
              <span>핵심 산업</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {unit.keyIndustries.map((ind) => (
                <span
                  key={ind}
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  {ind}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Droplets className="h-3.5 w-3.5 text-sky-500" />
              <span>대표 랜드마크 & 자연유산</span>
            </div>
            <ul className="space-y-1 text-xs text-slate-600">
              {unit.landmarks.map((lm) => (
                <li key={lm} className="flex items-start gap-1.5">
                  <span className="text-sky-600">•</span>
                  <span>{lm}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column 2: History & Timeline */}
        <div className="space-y-4 rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-bold text-slate-900">
            <History className="h-4 w-4 text-amber-600" />
            <span>역사적 위상과 연대기</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {unit.historicalRoleSummary}
          </p>
          <div className="space-y-3">
            {unit.historicalEvents.map((ev, i) => (
              <div
                key={i}
                className="relative border-l-2 border-amber-300 pl-3"
              >
                <div className="text-[11px] font-bold text-amber-700">
                  {ev.era}
                </div>
                <div className="text-xs font-bold text-slate-900">
                  {ev.title}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                  {ev.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Column 3: People, Culture & Korean Ties */}
        <div className="space-y-4 rounded-xl border border-slate-200 p-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-bold text-slate-900">
            <Users className="h-4 w-4 text-rose-600" />
            <span>인물 · 문화 · 한국과의 교류</span>
          </div>

          <div className="space-y-2.5">
            {unit.famousPeople.map((p, idx) => (
              <div
                key={idx}
                className="rounded-lg bg-slate-50 p-2.5 text-xs"
              >
                <div className="flex items-center justify-between font-bold text-slate-900">
                  <span>{p.name}</span>
                  <span className="text-[11px] font-normal text-slate-500">
                    {p.era}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-indigo-700">
                  {p.role} ({p.connectionType})
                </div>
                <p className="mt-1 text-slate-600">{p.description}</p>
              </div>
            ))}
          </div>

          <div>
            <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Award className="h-3.5 w-3.5 text-emerald-600" />
              <span>특산물 & 지역 문화</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {unit.specialtyAndCulture.map((sp) => (
                <span
                  key={sp}
                  className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800"
                >
                  {sp}
                </span>
              ))}
            </div>
          </div>

          {unit.koreanHistory && unit.koreanHistory.length > 0 && (
            <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3">
              <div className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-rose-800">
                <Globe2 className="h-3.5 w-3.5" />
                <span>한국과의 인연</span>
              </div>
              <div className="space-y-2">
                {unit.koreanHistory.map((kh, idx) => (
                  <div key={idx} className="text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{kh.title}</span>
                      <span className="text-[10px] text-rose-700">
                        {kh.year}
                      </span>
                    </div>
                    <p className="mt-0.5 leading-relaxed text-slate-600">
                      {kh.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {unit.nationalParksAndHeritage &&
            unit.nationalParksAndHeritage.length > 0 && (
              <div className="rounded-lg border border-violet-200 bg-violet-50/60 p-2.5 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-violet-900">
                  <Landmark className="h-3.5 w-3.5" />
                  <span>유네스코 · 국립공원 보호구역</span>
                </div>
                <ul className="mt-1 space-y-0.5 text-violet-800">
                  {unit.nationalParksAndHeritage.map((np) => (
                    <li key={np}>• {np}</li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      </div>
    </section>
  );
};
