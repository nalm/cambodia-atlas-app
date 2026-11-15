import React, { useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Layers,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import type { AdminUnitInfo, Lens, MacroRegionId } from '../types/atlas';
import { REGION_CENTROIDS, REGION_PATHS, projectCoord } from '../data/cambodiaMapPaths';
import { ADMIN_UNITS, UNIT_BY_ID } from '../data/atlasData';
import {
  ECONOMIC_CORRIDORS,
  LENSES,
  MACRO_REGIONS,
  MEKONG_MAIN_IDS,
  TONLE_SAP_RING_IDS,
} from '../data/countryConfig';

interface CountryMapProps {
  selectedUnitId: string | null;
  selectedCityId: string | null;
  activeRegionFilter: MacroRegionId | 'all';
  activeLens: Lens;
  onSelectUnit: (unitId: string) => void;
  onSelectCity: (unitId: string, cityId: string) => void;
}

// Approximate Tonle Sap Lake polygon (lng, lat)
const TONLE_SAP_LAKE_COORDS: [number, number][] = [
  [103.68, 13.18],
  [103.92, 13.22],
  [104.22, 13.02],
  [104.48, 12.74],
  [104.58, 12.48],
  [104.45, 12.39],
  [104.25, 12.56],
  [103.96, 12.84],
  [103.72, 13.04],
];

// Mekong + Tonle Sap River + Bassac River paths (lng, lat)
const MEKONG_RIVER_COORDS: [number, number][] = [
  [105.95, 13.92],
  [105.97, 13.53],
  [106.02, 12.49],
  [105.46, 11.99],
  [105.12, 11.78],
  [104.93, 11.57],
  [105.15, 11.35],
  [105.28, 11.12],
  [105.2, 10.91],
];

const TONLE_SAP_RIVER_COORDS: [number, number][] = [
  [104.52, 12.43],
  [104.67, 12.25],
  [104.82, 11.88],
  [104.93, 11.57],
];

const BASSAC_RIVER_COORDS: [number, number][] = [
  [104.93, 11.57],
  [104.96, 11.42],
  [105.05, 11.12],
  [105.08, 10.93],
];

// Callouts for tiny provinces (Phnom Penh & Kep)
const TINY_UNIT_CALLOUTS: Record<string, { labelPos: [number, number]; short: string }> = {
  kh_12: { labelPos: [615, 428], short: '프놈펜(특별시)' },
  kh_23: { labelPos: [472, 546], short: '케프' },
};

function toSvgPolyline(coords: [number, number][]): string {
  return coords
    .map((c) => {
      const [x, y] = projectCoord(c);
      return `${x},${y}`;
    })
    .join(' ');
}

function toSvgPolygon(coords: [number, number][]): string {
  return (
    coords
      .map((c, idx) => {
        const [x, y] = projectCoord(c);
        return `${idx === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ') + 'Z'
  );
}

export const CountryMap: React.FC<CountryMapProps> = ({
  selectedUnitId,
  selectedCityId,
  activeRegionFilter,
  activeLens,
  onSelectUnit,
  onSelectCity,
}) => {
  const [hoveredUnitId, setHoveredUnitId] = useState<string | null>(null);
  const [showAllCities, setShowAllCities] = useState<boolean>(false);
  const [hudCollapsed, setHudCollapsed] = useState<boolean>(false);

  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragRef = useRef<{ dragging: boolean; startX: number; startY: number; origX: number; origY: number }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const activeLensMeta = useMemo(
    () => LENSES.find((l) => l.id === activeLens) ?? LENSES[0],
    [activeLens]
  );

  const hoveredUnit: AdminUnitInfo | null = hoveredUnitId ? UNIT_BY_ID[hoveredUnitId] ?? null : null;

  const tonleSapPath = useMemo(() => toSvgPolygon(TONLE_SAP_LAKE_COORDS), []);
  const mekongLine = useMemo(() => toSvgPolyline(MEKONG_RIVER_COORDS), []);
  const tonleSapRiverLine = useMemo(() => toSvgPolyline(TONLE_SAP_RIVER_COORDS), []);
  const bassacLine = useMemo(() => toSvgPolyline(BASSAC_RIVER_COORDS), []);

  function getUnitFill(unit: AdminUnitInfo, isSelected: boolean, isHovered: boolean): string {
    const regionColor = MACRO_REGIONS[unit.regionId].color;

    if (activeRegionFilter !== 'all' && unit.regionId !== activeRegionFilter) {
      return '#e2e8f0';
    }

    if (activeLens === 'angkor') {
      if (['kh_17', 'kh_13', 'kh_6', 'kh_21'].includes(unit.id)) return isSelected ? '#b45309' : '#f59e0b';
      if (['kh_4', 'kh_5', 'kh_12', 'kh_1'].includes(unit.id)) return isSelected ? '#0369a1' : '#38bdf8';
      return isHovered ? '#cbd5e1' : '#e2e8f0';
    }

    if (activeLens === 'hydrology') {
      if (TONLE_SAP_RING_IDS.includes(unit.id)) return isSelected ? '#0284c7' : '#38bdf8';
      if (MEKONG_MAIN_IDS.includes(unit.id)) return isSelected ? '#1d4ed8' : '#60a5fa';
      if (unit.hydroSystem === '시암만 해안') return isSelected ? '#0d9488' : '#5eead4';
      return isSelected ? '#6d28d9' : '#c4b5fd';
    }

    if (activeLens === 'corridors') {
      const inCorridor = unit.corridors.length > 0;
      if (!inCorridor) return isHovered ? '#cbd5e1' : '#e2e8f0';
      if (unit.id === 'kh_12') return '#0f172a';
      return isSelected ? '#047857' : '#34d399';
    }

    if (activeLens === 'heritage') {
      if (unit.unescoCount >= 2) return '#6d28d9';
      if (unit.unescoCount === 1) return '#8b5cf6';
      if ((unit.nationalParksAndHeritage?.length ?? 0) > 0) return '#10b981';
      return isHovered ? '#cbd5e1' : '#e2e8f0';
    }

    if (activeLens === 'korea') {
      const hasKorea = (unit.koreanHistory?.length ?? 0) > 0;
      if (['kh_12', 'kh_17', 'kh_13'].includes(unit.id)) return isSelected ? '#be123c' : '#f43f5e';
      if (hasKorea) return isSelected ? '#e11d48' : '#fda4af';
      return isHovered ? '#cbd5e1' : '#e2e8f0';
    }

    // Default 'none' lens: soft region tint, vivid when selected/hovered
    if (isSelected) return regionColor;
    if (isHovered) return `${regionColor}cc`;
    return `${regionColor}55`;
  }

  function handleWheel(e: React.WheelEvent<SVGSVGElement>) {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom((z) => Math.min(3.5, Math.max(1, Number((z + delta).toFixed(2)))));
  }

  function handlePointerDown(e: React.PointerEvent<SVGSVGElement>) {
    if (zoom <= 1) return;
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  }

  function handlePointerMove(e: React.PointerEvent<SVGSVGElement>) {
    if (!dragRef.current.dragging) return;
    const dx = (e.clientX - dragRef.current.startX) / zoom;
    const dy = (e.clientY - dragRef.current.startY) / zoom;
    setPan({
      x: Math.max(-320, Math.min(320, dragRef.current.origX + dx)),
      y: Math.max(-220, Math.min(220, dragRef.current.origY + dy)),
    });
  }

  function handlePointerUp() {
    dragRef.current.dragging = false;
  }

  function resetView() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  const visibleCities = useMemo(() => {
    const items: { unit: AdminUnitInfo; city: AdminUnitInfo['cities'][number] }[] = [];
    for (const u of ADMIN_UNITS) {
      if (activeRegionFilter !== 'all' && u.regionId !== activeRegionFilter) continue;
      for (const c of u.cities) {
        if (showAllCities || c.role === 'capital_largest' || c.role === 'capital' || u.id === selectedUnitId) {
          items.push({ unit: u, city: c });
        }
      }
    }
    return items;
  }, [activeRegionFilter, showAllCities, selectedUnitId]);

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50/70 via-white to-slate-50 shadow-sm">
      {/* Top-Left Collapsible HUD */}
      <div className="absolute left-3 top-3 z-20 max-w-[270px] rounded-xl border border-slate-200/90 bg-white/95 p-3 shadow-md backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
            <Layers className="h-3.5 w-3.5 text-indigo-600" />
            <span>{activeLensMeta.label}</span>
          </div>
          <button
            type="button"
            onClick={() => setHudCollapsed((v) => !v)}
            className="rounded p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="지도 설명 접기/펼치기"
          >
            {hudCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </button>
        </div>
        {!hudCollapsed && (
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
            {activeLensMeta.description}
          </p>
        )}
      </div>

      {/* Top-Center Hover Tooltip */}
      {hoveredUnit && (
        <div className="pointer-events-none absolute left-1/2 top-3 z-20 -translate-x-1/2 rounded-xl border border-slate-200 bg-slate-900/95 px-3.5 py-2 text-white shadow-lg backdrop-blur">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: MACRO_REGIONS[hoveredUnit.regionId].color }}
            />
            <span className="text-sm font-bold">{hoveredUnit.nameKo}</span>
            <span className="text-xs text-slate-300">{hoveredUnit.nameLocal}</span>
          </div>
          <div className="mt-0.5 flex items-center gap-3 text-[11px] text-slate-300">
            <span>주도: {hoveredUnit.capitalKo}</span>
            <span>인구: {hoveredUnit.populationText}</span>
            <span>면적: {hoveredUnit.areaKm2.toLocaleString('ko-KR')} km²</span>
          </div>
        </div>
      )}

      {/* Top-Right Controls */}
      <div className="absolute right-3 top-3 z-20 flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setShowAllCities((v) => !v)}
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold shadow-sm transition ${
            showAllCities
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-slate-200 bg-white/95 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{showAllCities ? '전체 주요 도시' : '주도만 표시'}</span>
        </button>

        <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white/95 p-1 shadow-sm">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(3.5, Number((z + 0.35).toFixed(2))))}
            className="rounded p-1 text-slate-600 hover:bg-slate-100"
            title="확대"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[38px] text-center text-[11px] font-semibold text-slate-600">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
            className="rounded p-1 text-slate-600 hover:bg-slate-100"
            title="축소"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          {zoom > 1 && (
            <button
              type="button"
              onClick={resetView}
              className="rounded p-1 text-slate-500 hover:bg-slate-100"
              title="원래대로"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <svg
        viewBox="0 0 1000 620"
        className={`h-[430px] w-full select-none sm:h-[520px] lg:h-[560px] ${
          zoom > 1 ? 'cursor-grab active:cursor-grabbing' : 'cursor-default'
        }`}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <defs>
          <radialGradient id="cambodia-bg" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#eef2f6" />
          </radialGradient>
        </defs>

        <rect width="1000" height="620" fill="url(#cambodia-bg)" />

        {/* Surrounding country context labels */}
        <g className="pointer-events-none select-none fill-slate-400/80 text-[12px] font-semibold tracking-widest">
          <text x="150" y="95">태국 (THAILAND)</text>
          <text x="640" y="58">라오스 (LAOS)</text>
          <text x="835" y="455">베트남 (VIETNAM)</text>
          <text x="165" y="545" className="fill-sky-600/60">시암만 (GULF OF THAILAND)</text>
        </g>

        <g
          transform={`translate(500 310) scale(${zoom}) translate(${-500 + pan.x} ${-310 + pan.y})`}
        >
          {/* 25 Administrative Units */}
          {ADMIN_UNITS.map((unit) => {
            const pathD = REGION_PATHS[unit.id];
            if (!pathD) return null;
            const isSelected = unit.id === selectedUnitId;
            const isHovered = unit.id === hoveredUnitId;
            const dimmed = activeRegionFilter !== 'all' && unit.regionId !== activeRegionFilter;

            return (
              <path
                key={unit.id}
                d={pathD}
                fill={getUnitFill(unit, isSelected, isHovered)}
                stroke={isSelected ? '#0f172a' : isHovered ? '#334155' : '#ffffff'}
                strokeWidth={isSelected ? 2.2 / zoom : isHovered ? 1.6 / zoom : 1.1 / zoom}
                opacity={dimmed ? 0.35 : 1}
                className="cursor-pointer transition-colors duration-150"
                onMouseEnter={() => setHoveredUnitId(unit.id)}
                onMouseLeave={() => setHoveredUnitId(null)}
                onClick={() => onSelectUnit(unit.id)}
              />
            );
          })}

          {/* Tonle Sap Lake & Mekong River System Overlay */}
          <g className="pointer-events-none">
            <path
              d={tonleSapPath}
              fill={activeLens === 'hydrology' ? '#0284c7' : '#38bdf8'}
              fillOpacity={activeLens === 'hydrology' ? 0.85 : 0.6}
              stroke="#0369a1"
              strokeWidth={1.2 / zoom}
            />
            <polyline
              points={mekongLine}
              fill="none"
              stroke={activeLens === 'hydrology' ? '#1d4ed8' : '#0284c7'}
              strokeWidth={activeLens === 'hydrology' ? 3.2 / zoom : 2 / zoom}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={activeLens === 'hydrology' ? 0.95 : 0.7}
            />
            <polyline
              points={tonleSapRiverLine}
              fill="none"
              stroke={activeLens === 'hydrology' ? '#0ea5e9' : '#38bdf8'}
              strokeWidth={activeLens === 'hydrology' ? 2.5 / zoom : 1.6 / zoom}
              strokeDasharray={activeLens === 'hydrology' ? '5 3' : undefined}
              strokeLinecap="round"
            />
            <polyline
              points={bassacLine}
              fill="none"
              stroke={activeLens === 'hydrology' ? '#1d4ed8' : '#0284c7'}
              strokeWidth={activeLens === 'hydrology' ? 2.4 / zoom : 1.5 / zoom}
              strokeLinecap="round"
            />
            <text
              x={projectCoord([104.05, 12.88])[0]}
              y={projectCoord([104.05, 12.88])[1]}
              textAnchor="middle"
              className="fill-sky-950/90 text-[10px] font-bold"
            >
              톤레삽 호수
            </text>
          </g>

          {/* Economic Corridors Overlay */}
          {activeLens === 'corridors' && (
            <g className="pointer-events-none">
              {ECONOMIC_CORRIDORS.map((corridor) => (
                <polyline
                  key={corridor.id}
                  points={toSvgPolyline(corridor.coords)}
                  fill="none"
                  stroke={corridor.color}
                  strokeWidth={3.5 / zoom}
                  strokeDasharray="7 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>
          )}

          {/* Unit Labels */}
          {ADMIN_UNITS.map((unit) => {
            const centroid = REGION_CENTROIDS[unit.id];
            if (!centroid) return null;
            if (activeRegionFilter !== 'all' && unit.regionId !== activeRegionFilter) return null;

            const callout = TINY_UNIT_CALLOUTS[unit.id];
            const isSelected = unit.id === selectedUnitId;

            if (callout) {
              return (
                <g
                  key={`label-${unit.id}`}
                  className="cursor-pointer"
                  onClick={() => onSelectUnit(unit.id)}
                >
                  <line
                    x1={centroid[0]}
                    y1={centroid[1]}
                    x2={callout.labelPos[0]}
                    y2={callout.labelPos[1]}
                    stroke="#0f172a"
                    strokeWidth={1 / zoom}
                    strokeDasharray="2 2"
                  />
                  <rect
                    x={callout.labelPos[0] - 34}
                    y={callout.labelPos[1] - 9}
                    width={68}
                    height={18}
                    rx={5}
                    fill={isSelected ? '#0f172a' : '#ffffff'}
                    stroke={isSelected ? '#0f172a' : '#94a3b8'}
                    strokeWidth={1}
                  />
                  <text
                    x={callout.labelPos[0]}
                    y={callout.labelPos[1] + 3.5}
                    textAnchor="middle"
                    className={`text-[9.5px] font-bold ${
                      isSelected ? 'fill-white' : 'fill-slate-800'
                    }`}
                  >
                    {callout.short}
                  </text>
                </g>
              );
            }

            return (
              <text
                key={`label-${unit.id}`}
                x={centroid[0]}
                y={centroid[1] - 4}
                textAnchor="middle"
                className={`pointer-events-none select-none font-bold ${
                  isSelected ? 'fill-white text-[10.5px]' : 'fill-slate-800/90 text-[9.5px]'
                }`}
                style={{
                  paintOrder: 'stroke',
                  stroke: isSelected ? '#0f172a' : '#ffffff',
                  strokeWidth: isSelected ? '2.5px' : '2.2px',
                }}
              >
                {unit.shortNameKo}
              </text>
            );
          })}

          {/* City Markers */}
          {visibleCities.map(({ unit, city }) => {
            const [cx, cy] = projectCoord(city.coord);
            const isSelectedCity = city.id === selectedCityId;
            const isCapital = city.role === 'capital_largest' || city.role === 'capital';

            return (
              <g
                key={city.id}
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectCity(unit.id, city.id);
                }}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={(isSelectedCity ? 5.5 : isCapital ? 3.8 : 2.8) / zoom}
                  fill={
                    isSelectedCity
                      ? '#e11d48'
                      : unit.id === 'kh_12' && isCapital
                        ? '#f59e0b'
                        : isCapital
                          ? '#0f172a'
                          : '#475569'
                  }
                  stroke="#ffffff"
                  strokeWidth={1.3 / zoom}
                />
                {(isSelectedCity || showAllCities) && (
                  <text
                    x={cx + 6 / zoom}
                    y={cy + 3 / zoom}
                    className="pointer-events-none fill-slate-900 text-[9px] font-semibold"
                    style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: '2px' }}
                  >
                    {city.nameKo.split('(')[0]}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Bottom Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white/90 px-4 py-2.5 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-3">
          {activeLens === 'none' &&
            Object.values(MACRO_REGIONS).map((reg) => (
              <div key={reg.id} className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: reg.color }} />
                <span className="font-medium text-slate-700">{reg.nameKo}</span>
              </div>
            ))}
          {activeLens === 'angkor' && (
            <>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-amber-500" />
                푸난·첸라·앙코르 본산 (타케오·캄퐁톰·시엠레아프·프레아비헤아르)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-sky-400" />
                포스트 앙코르·근현대 수도 (러벡·우동·프놈펜)
              </span>
            </>
          )}
          {activeLens === 'hydrology' && (
            <>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-sky-400" />
                톤레삽 호수 수계 (6개 주)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-blue-400" />
                메콩강 본류 연안
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-teal-300" />
                시암만 해안
              </span>
            </>
          )}
          {activeLens === 'corridors' &&
            ECONOMIC_CORRIDORS.map((c) => (
              <span key={c.id} className="flex items-center gap-1.5">
                <span className="h-1.5 w-4 rounded-full" style={{ backgroundColor: c.color }} />
                {c.nameKo}
              </span>
            ))}
          {activeLens === 'heritage' && (
            <>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-violet-700" />
                유네스코 세계문화유산 2곳 (프레아비헤아르)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-violet-500" />
                유네스코 세계문화유산 1곳 (시엠레아프·캄퐁톰)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-emerald-500" />
                국립공원·람사르 습지 등 생태보호구
              </span>
            </>
          )}
          {activeLens === 'korea' && (
            <>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-rose-500" />
                핵심 한-캄 문화유산 복원·교민 거점 (프놈펜·시엠레아프·프레아비헤아르)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-sm bg-rose-300" />
                인프라·NGO·EPS 교류 주
              </span>
            </>
          )}
        </div>
        <span className="text-[11px] text-slate-400">
          Ctrl + 스크롤로 확대 · 주 클릭 시 상세 정보 열림
        </span>
      </div>
    </div>
  );
};
