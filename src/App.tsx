import { useMemo, useState } from 'react';
import {
  ArrowLeftRight,
  BarChart3,
  Crown,
  Globe,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { Lens, MacroRegionId } from './types/atlas';
import { ADMIN_UNITS, UNIT_BY_ID } from './data/atlasData';
import {
  LENSES,
  MACRO_REGIONS,
  MACRO_REGION_ORDER,
} from './data/countryConfig';
import { CountryMap } from './components/CountryMap';
import { UnitDetail } from './components/UnitDetail';
import { OverviewPanel } from './components/OverviewPanel';
import { HierarchyModal } from './components/HierarchyModal';
import { CompareModal } from './components/CompareModal';
import { StatsModal } from './components/StatsModal';

export function App() {
  const [selectedUnitId, setSelectedUnitId] = useState<string>('kh_12');
  const [selectedCityId, setSelectedCityId] = useState<string | null>(
    'phnom_penh_center'
  );
  const [activeRegionFilter, setActiveRegionFilter] = useState<
    MacroRegionId | 'all'
  >('all');
  const [activeLens, setActiveLens] = useState<Lens>('none');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchOpen, setSearchOpen] = useState<boolean>(false);

  const [hierarchyOpen, setHierarchyOpen] = useState<boolean>(false);
  const [compareOpen, setCompareOpen] = useState<boolean>(false);
  const [statsOpen, setStatsOpen] = useState<boolean>(false);
  const [compareIds, setCompareIds] = useState<string[]>([
    'kh_12',
    'kh_17',
    'kh_18',
  ]);

  const selectedUnit = UNIT_BY_ID[selectedUnitId] ?? ADMIN_UNITS[0];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ADMIN_UNITS.filter(
      (u) =>
        u.nameKo.toLowerCase().includes(q) ||
        u.nameEn.toLowerCase().includes(q) ||
        u.capitalKo.toLowerCase().includes(q) ||
        u.nicknameKo.toLowerCase().includes(q) ||
        u.cities.some(
          (c) =>
            c.nameKo.toLowerCase().includes(q) ||
            c.nameEn.toLowerCase().includes(q)
        ) ||
        u.landmarks.some((l) => l.toLowerCase().includes(q))
    ).slice(0, 8);
  }, [searchQuery]);

  const filteredQuickUnits = useMemo(() => {
    if (activeRegionFilter === 'all') return ADMIN_UNITS;
    return ADMIN_UNITS.filter((u) => u.regionId === activeRegionFilter);
  }, [activeRegionFilter]);

  function handleSelectUnit(unitId: string, scroll = true) {
    const unit = UNIT_BY_ID[unitId];
    if (!unit) return;
    setSelectedUnitId(unitId);
    setSelectedCityId(unit.cities[0]?.id ?? null);
    if (scroll) {
      setTimeout(() => {
        document
          .getElementById('detail-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }

  function handleSelectCity(unitId: string, cityId: string) {
    setSelectedUnitId(unitId);
    setSelectedCityId(cityId);
    setTimeout(() => {
      document
        .getElementById('detail-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function handleOpenCompareWithUnit(unitId: string) {
    setCompareIds((prev) => {
      if (prev.includes(unitId)) return prev;
      return [unitId, prev[0], prev[1]];
    });
    setCompareOpen(true);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-slate-900 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-rose-600 shadow-inner">
              <Globe className="h-5 w-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
                  캄보디아 역사·지리 아틀라스
                </h1>
                <span className="hidden rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-300 sm:inline-block">
                  25개 주·특별시
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Cambodia Interactive Atlas · 앙코르에서 메콩·시암만까지
              </p>
            </div>
          </div>

          {/* Search + Modal Buttons */}
          <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
            {/* Search Box */}
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="주, 도시, 앙코르와트, 포이펫 검색..."
                className="w-full rounded-xl border border-slate-700 bg-slate-800/90 py-1.5 pl-8 pr-7 text-xs text-white placeholder-slate-400 focus:border-amber-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}

              {searchOpen && searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-40 mt-1.5 overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xl">
                  {searchResults.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        handleSelectUnit(u.id);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex w-full items-center justify-between px-3 py-2 text-left text-xs hover:bg-indigo-50"
                    >
                      <div>
                        <span className="font-bold">{u.nameKo}</span>
                        <span className="ml-1.5 text-slate-400">
                          {u.capitalKo}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-indigo-600">
                        {MACRO_REGIONS[u.regionId].nameKo.split(' · ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3 Modal Buttons */}
            <button
              type="button"
              onClick={() => setHierarchyOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-3 py-1.5 text-xs font-bold text-amber-300 ring-1 ring-amber-400/30 transition hover:bg-amber-500/25"
            >
              <Crown className="h-3.5 w-3.5" />
              <span>천도사·행정체계</span>
            </button>

            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-200 ring-1 ring-slate-700 transition hover:bg-slate-700"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span>비교</span>
            </button>

            <button
              type="button"
              onClick={() => setStatsOpen(true)}
              className="flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-200 ring-1 ring-slate-700 transition hover:bg-slate-700"
            >
              <BarChart3 className="h-3.5 w-3.5" />
              <span>전체 통계</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl space-y-6 px-4 py-5">
        {/* 2-Row Filter & Lens Bar */}
        <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
          {/* Row 1: 4 Macro-Regions */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-bold text-slate-500">
              권역 필터:
            </span>
            <button
              type="button"
              onClick={() => setActiveRegionFilter('all')}
              className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                activeRegionFilter === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체 (25)
            </button>
            {MACRO_REGION_ORDER.map((regId) => {
              const reg = MACRO_REGIONS[regId];
              const active = activeRegionFilter === regId;
              return (
                <button
                  key={regId}
                  type="button"
                  onClick={() =>
                    setActiveRegionFilter(active ? 'all' : regId)
                  }
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: reg.color }}
                  />
                  <span>{reg.nameKo}</span>
                </button>
              );
            })}
          </div>

          {/* Row 2: 5 Thematic Lenses */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5">
            <span className="mr-1 flex items-center gap-1 text-xs font-bold text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              테마 렌즈:
            </span>
            {LENSES.map((lens) => {
              const active = activeLens === lens.id;
              return (
                <button
                  key={lens.id}
                  type="button"
                  onClick={() => setActiveLens(lens.id)}
                  className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'text-white shadow-sm'
                      : 'bg-slate-50 text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
                  }`}
                  style={
                    active ? { backgroundColor: lens.accentColor } : undefined
                  }
                >
                  {lens.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive SVG Map */}
        <CountryMap
          selectedUnitId={selectedUnitId}
          selectedCityId={selectedCityId}
          activeRegionFilter={activeRegionFilter}
          activeLens={activeLens}
          onSelectUnit={(id) => handleSelectUnit(id, true)}
          onSelectCity={handleSelectCity}
        />

        {/* Quick Selector Bar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">
              빠른 지역 선택 ({filteredQuickUnits.length}개 주·특별시)
            </span>
            <span className="text-slate-400">
              현재 선택: <strong className="text-slate-800">{selectedUnit.nameKo}</strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {filteredQuickUnits.map((u) => {
              const active = u.id === selectedUnitId;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleSelectUnit(u.id, false)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {u.shortNameKo}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Unit Detail Dashboard */}
        <UnitDetail
          unit={selectedUnit}
          selectedCityId={selectedCityId}
          onSelectCity={(cid) => setSelectedCityId(cid)}
          onOpenCompareWithUnit={handleOpenCompareWithUnit}
        />

        {/* Overview & Reference Panel */}
        <OverviewPanel
          activeLens={activeLens}
          activeRegionFilter={activeRegionFilter}
          onSelectRegionFilter={setActiveRegionFilter}
          onSelectUnit={(id) => handleSelectUnit(id, true)}
        />
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl space-y-2 px-4">
          <div className="font-semibold text-slate-700">
            캄보디아 역사·지리 인터랙티브 아틀라스 (Cambodia Interactive Atlas)
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="text-slate-400">자매 아틀라스:</span>
            <a
              href="https://china.nalm.info"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo-600 hover:underline"
            >
              중국 아틀라스 (china.nalm.info)
            </a>
            <span>·</span>
            <a
              href="https://japan.nalm.info"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo-600 hover:underline"
            >
              일본 아틀라스 (japan.nalm.info)
            </a>
            <span>·</span>
            <a
              href="https://usa.nalm.info"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-indigo-600 hover:underline"
            >
              미국 아틀라스 (usa.nalm.info)
            </a>
          </div>
        </div>
      </footer>

      {/* 3 Modals */}
      <HierarchyModal
        isOpen={hierarchyOpen}
        onClose={() => setHierarchyOpen(false)}
        onSelectUnit={(id) => handleSelectUnit(id, true)}
      />
      <CompareModal
        isOpen={compareOpen}
        compareIds={compareIds}
        onChangeCompareIds={setCompareIds}
        onClose={() => setCompareOpen(false)}
      />
      <StatsModal
        isOpen={statsOpen}
        onClose={() => setStatsOpen(false)}
        onSelectUnit={(id) => handleSelectUnit(id, true)}
      />
    </div>
  );
}

export default App;
