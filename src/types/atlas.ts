export type MacroRegionId = 'plain' | 'tonle_sap' | 'coastal' | 'plateau';

export type Lens = 'none' | 'angkor' | 'hydrology' | 'corridors' | 'heritage' | 'korea';

export type UnitType = '특별시(រាជធានី)' | '주(ខេត្ត)';

export type KoreanCategory =
  | '문화유산·복원'
  | '역사·외교'
  | '경제·인프라'
  | '교민·한류';

export interface KoreanHistoryLink {
  category: KoreanCategory;
  title: string;
  year: string;
  description: string;
}

export interface CityItem {
  id: string;
  nameKo: string;
  nameEn: string;
  role: 'capital_largest' | 'capital' | 'major';
  populationMan: number;
  populationText: string;
  coord: [number, number]; // [lng, lat]
  note: string;
  landmarks?: string[];
}

export interface AdminUnitInfo {
  id: string; // 'kh_1' .. 'kh_25'
  code: string; // 'KH-1' .. 'KH-25'
  nameKo: string;
  shortNameKo: string;
  nameEn: string;
  nameLocal: string; // Khmer script
  regionId: MacroRegionId;
  type: UnitType;
  nicknameKo: string;
  slogan: string;
  capitalKo: string;
  capitalEn: string;
  capitalPopText: string;
  largestCityKo: string;
  largestCityEn: string;
  largestCityPopText: string;
  isCapitalLargest: boolean;
  highlightStory: string;
  coord: [number, number]; // [lng, lat]
  populationMan: number;
  populationText: string;
  areaKm2: number;
  gdpPerCapitaUsd: number;
  specialMetricLabel: string; // e.g., '군·시(Krong/Srok)'
  specialMetricValue: number;
  eraTag: string; // e.g., '앙코르 제국', '푸난·첸라', '근현대·개항'
  unescoCount: number;
  hydroSystem: '메콩 본류' | '톤레삽 수계' | '시암만 해안' | '동북 고원 수계';
  corridors: string[];
  cities: CityItem[];
  historicalRoleSummary: string;
  historicalEvents: { era: string; title: string; detail: string }[];
  famousPeople: {
    name: string;
    nameEn: string;
    era: string;
    role: string;
    connectionType: string;
    description: string;
  }[];
  characteristicsSummary: string;
  keyIndustries: string[];
  landmarks: string[];
  nationalParksAndHeritage?: string[];
  specialtyAndCulture: string[];
  koreanHistory?: KoreanHistoryLink[];
}

export interface MacroRegionMeta {
  id: MacroRegionId;
  nameKo: string;
  nameEn: string;
  tagline: string;
  description: string;
  color: string;
  lightBg: string;
  borderColor: string;
  textColor: string;
  badgeClass: string;
}

export interface HistoricalEraMeta {
  id: string;
  nameKo: string;
  period: string;
  capitalUnitIds: string[];
  summary: string;
  color: string;
}

export interface CorridorMeta {
  id: string;
  nameKo: string;
  routeLabel: string;
  unitIds: string[];
  coords: [number, number][];
  color: string;
  description: string;
}

export interface CapitalShiftRow {
  era: string;
  period: string;
  capitalKo: string;
  capitalKhmer: string;
  modernUnitId: string;
  modernUnitNameKo: string;
  significance: string;
}

export interface AdminReformRow {
  unitId: string;
  nameKo: string;
  nameLocal: string;
  year: string;
  origin: string;
  statusNote: string;
}

export interface ComparePreset {
  id: string;
  label: string;
  description: string;
  unitIds: string[];
}
