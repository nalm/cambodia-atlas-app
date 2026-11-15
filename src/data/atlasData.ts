import type { AdminUnitInfo, ComparePreset, MacroRegionId } from '../types/atlas';
import { UNITS_PLAIN } from './unitsPlain';
import { UNITS_TONLE_SAP } from './unitsTonleSap';
import { UNITS_COASTAL_PLATEAU } from './unitsCoastalPlateau';

export const ADMIN_UNITS: AdminUnitInfo[] = [
  ...UNITS_PLAIN,
  ...UNITS_TONLE_SAP,
  ...UNITS_COASTAL_PLATEAU,
];

export const UNIT_BY_ID: Record<string, AdminUnitInfo> = Object.fromEntries(
  ADMIN_UNITS.map((u) => [u.id, u])
);

export const UNITS_BY_REGION: Record<MacroRegionId, AdminUnitInfo[]> = {
  plain: ADMIN_UNITS.filter((u) => u.regionId === 'plain'),
  tonle_sap: ADMIN_UNITS.filter((u) => u.regionId === 'tonle_sap'),
  coastal: ADMIN_UNITS.filter((u) => u.regionId === 'coastal'),
  plateau: ADMIN_UNITS.filter((u) => u.regionId === 'plateau'),
};

function buildRankMap(
  units: AdminUnitInfo[],
  selector: (u: AdminUnitInfo) => number,
  desc = true
): Record<string, number> {
  const sorted = [...units].sort((a, b) =>
    desc ? selector(b) - selector(a) : selector(a) - selector(b)
  );
  const map: Record<string, number> = {};
  sorted.forEach((u, idx) => {
    map[u.id] = idx + 1;
  });
  return map;
}

export const POPULATION_RANK = buildRankMap(ADMIN_UNITS, (u) => u.populationMan, true);
export const AREA_RANK = buildRankMap(ADMIN_UNITS, (u) => u.areaKm2, true);
export const GDP_RANK = buildRankMap(ADMIN_UNITS, (u) => u.gdpPerCapitaUsd, true);

export const TOTAL_POPULATION_MAN = ADMIN_UNITS.reduce((acc, u) => acc + u.populationMan, 0);
export const TOTAL_AREA_KM2 = ADMIN_UNITS.reduce((acc, u) => acc + u.areaKm2, 0);

export const COMPARE_PRESETS: ComparePreset[] = [
  {
    id: 'big_three',
    label: '캄보디아 3대 핵심 거점',
    description: '정치·경제 수도(프놈펜) vs 앙코르 관광 수도(시엠레아프) vs 심해 항구(시아누크빌)',
    unitIds: ['kh_12', 'kh_17', 'kh_18'],
  },
  {
    id: 'ancient_capitals',
    label: '천년의 왕도 순례',
    description: '푸난(타케오) → 첸라(캄퐁톰) → 앙코르(시엠레아프)',
    unitIds: ['kh_21', 'kh_6', 'kh_17'],
  },
  {
    id: 'extremes',
    label: '최대·최소 극과 극',
    description: '최다 인구(프놈펜) vs 최대 면적(몬둘키리) vs 최소 면적(케프)',
    unitIds: ['kh_12', 'kh_11', 'kh_23'],
  },
  {
    id: 'border_hubs',
    label: '국경 경제특구 대결',
    description: '태국 국경(반테아이메안체이 포이펫) vs 베트남 국경(스바이리엥 바벳) vs 제2도시(바탐방)',
    unitIds: ['kh_1', 'kh_20', 'kh_2'],
  },
];

export function formatArea(km2: number): string {
  return `${km2.toLocaleString('ko-KR')} km²`;
}

export function formatGdp(usd: number): string {
  return `$${usd.toLocaleString('ko-KR')}`;
}
