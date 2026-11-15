import type {
  CorridorMeta,
  HistoricalEraMeta,
  Lens,
  MacroRegionId,
  MacroRegionMeta,
} from '../types/atlas';

export const MACRO_REGIONS: Record<MacroRegionId, MacroRegionMeta> = {
  plain: {
    id: 'plain',
    nameKo: '중부 평야 · 메콩 삼각주',
    nameEn: 'Central Plain & Mekong Lowlands',
    tagline: '수도 프놈펜과 메콩-바삭강 충적 평야의 정치·경제 심장부',
    description:
      '메콩강과 바삭강이 합류하는 짝또묵(Chaktomuk)을 중심으로 수도 프놈펜과 비옥한 벼농사 평야, 베트남 국경 무역 거점이 집중된 캄보디아 인구의 절반 이상이 거주하는 핵심 권역입니다.',
    color: '#2563eb',
    lightBg: 'bg-blue-50',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-800',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-200',
  },
  tonle_sap: {
    id: 'tonle_sap',
    nameKo: '톤레삽 분지 · 앙코르 권역',
    nameEn: 'Tonlé Sap Basin & Angkor',
    tagline: '앙코르 제국의 고도(古都)와 동남아 최대 담수호의 곡창 지대',
    description:
      '세계적인 문화유산 앙코르와트를 품은 시엠레아프, 제2의 도시 바탐방, 그리고 태국 국경 포이펫 물류 거점을 잇는 캄보디아 역사와 농업·관광의 중심 권역입니다.',
    color: '#d97706',
    lightBg: 'bg-amber-50',
    borderColor: 'border-amber-300',
    textColor: 'text-amber-800',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  coastal: {
    id: 'coastal',
    nameKo: '남서부 해안 · 카다몸 권역',
    nameEn: 'Coastal & Cardamom Mountains',
    tagline: '심해항 시아누크빌과 후추·소금·생태관광의 시암만 연안',
    description:
      '캄보디아 유일의 심해 항구 시아누크빌, 미식과 후추의 고장 캄포트, 해변 휴양지 케프, 그리고 동남아 최대급 열대우림 카다몸 산맥을 품은 코콩으로 이어지는 해양·생태 권역입니다.',
    color: '#0d9488',
    lightBg: 'bg-teal-50',
    borderColor: 'border-teal-300',
    textColor: 'text-teal-800',
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
  },
  plateau: {
    id: 'plateau',
    nameKo: '동북부 고원 · 메콩 상류',
    nameEn: 'Plateau, Mountain & Upper Mekong',
    tagline: '이라와디 돌고래, 프레아 비헤아르, 소수민족과 고원 생태의 보고',
    description:
      '라오스·베트남·태국 3국과 접경하며 유네스코 세계유산 프레아 비헤아르와 코 케르, 크라체의 메콩강 이라와디 돌고래, 몬둘키리·라타나키리의 현무암 고원과 소수민족 문화를 간직한 권역입니다.',
    color: '#7c3aed',
    lightBg: 'bg-violet-50',
    borderColor: 'border-violet-300',
    textColor: 'text-violet-800',
    badgeClass: 'bg-violet-100 text-violet-800 border-violet-200',
  },
};

export const MACRO_REGION_ORDER: MacroRegionId[] = [
  'plain',
  'tonle_sap',
  'coastal',
  'plateau',
];

export interface LensMeta {
  id: Lens;
  label: string;
  shortLabel: string;
  description: string;
  accentColor: string;
}

export const LENSES: LensMeta[] = [
  {
    id: 'none',
    label: '기본 권역 지도',
    shortLabel: '기본 권역',
    description: '캄보디아 4대 지리 권역(중부 평야·톤레삽·남서부 해안·동북부 고원) 기준으로 25개 주·특별시를 탐색합니다.',
    accentColor: '#334155',
  },
  {
    id: 'angkor',
    label: '앙코르·크메르 왕국사',
    shortLabel: '왕국사',
    description: '푸난(앙코르 보레이) → 첸라(삼보르 프레이 쿡) → 앙코르 제국(시엠레아프·코 케르) → 러벡·우동 → 프놈펜으로 이어진 크메르 천도사와 왕국 유산을 조망합니다.',
    accentColor: '#b45309',
  },
  {
    id: 'hydrology',
    label: '메콩·톤레삽 수계',
    shortLabel: '메콩·톤레삽',
    description: '우기마다 메콩강 물이 역류해 면적이 4배 이상 팽창하는 톤레삽 호수와 메콩 본류·바삭강·시암만 4대 수계가 빚어낸 삶과 생태를 살펴봅니다.',
    accentColor: '#0284c7',
  },
  {
    id: 'corridors',
    label: '경제·관광 회랑',
    shortLabel: '경제·관광 회랑',
    description: '프놈펜-시아누크빌 고속도로(남부 해양 회랑), 프놈펜-포이펫(태국 국경), 프놈펜-바벳(베트남 호찌민 연결), 앙코르 문화관광 축을 지도 위에 표시합니다.',
    accentColor: '#059669',
  },
  {
    id: 'heritage',
    label: '유네스코·생태 유산',
    shortLabel: '유네스코·생태',
    description: '앙코르(1992), 프레아 비헤아르(2008), 삼보르 프레이 쿡(2017), 코 케르(2023) 등 4대 유네스코 세계문화유산과 카다몸·동북 고원 생태보호구를 강조합니다.',
    accentColor: '#7c3aed',
  },
  {
    id: 'korea',
    label: '한국과의 교류',
    shortLabel: '한국 교류',
    description: '앙코르-경주 엑스포, 한국 문화재청·KOICA의 앙코르·프레아 비헤아르 복원 협력, 프놈펜 한인타운과 우정의 다리, 고용허가제 및 금융·인프라 진출 거점을 살펴봅니다.',
    accentColor: '#e11d48',
  },
];

export const HISTORICAL_ERAS: HistoricalEraMeta[] = [
  {
    id: 'funan_chenla',
    nameKo: '푸난 · 첸라 시대 (1~8세기)',
    period: '1세기 ~ 802년',
    capitalUnitIds: ['kh_21', 'kh_6'],
    summary: '메콩 삼각주 해상무역국 푸난(타케오 앙코르 보레이)과 내륙 왕국 첸라(캄퐁톰 삼보르 프레이 쿡)가 크메르 문명의 기틀을 다졌습니다.',
    color: '#8b5cf6',
  },
  {
    id: 'angkor',
    nameKo: '앙코르 제국 (9~15세기)',
    period: '802년 ~ 1431년',
    capitalUnitIds: ['kh_17', 'kh_13'],
    summary: '자야바르만 2세가 쿨렌산에서 제국을 선포한 뒤, 시엠레아프 야쇼다라푸라와 프레아 비헤아르 코 케르를 중심으로 동남아 최대의 수리·사원 문명을 꽃피웠습니다.',
    color: '#d97706',
  },
  {
    id: 'post_angkor',
    nameKo: '중세 천도기: 러벡 · 우동 (15~19세기)',
    period: '1431년 ~ 1863년',
    capitalUnitIds: ['kh_4', 'kh_5', 'kh_8'],
    summary: '앙코르 함락 이후 해상 무역에 유리한 메콩강변 스레이 산토르, 러벡(캄퐁츠낭), 우동(캄퐁스페우·칸달 경계)으로 천도하며 왕통을 이었습니다.',
    color: '#0284c7',
  },
  {
    id: 'modern',
    nameKo: '프놈펜 근현대 · 개항기 (1866~현재)',
    period: '1866년 ~ 현재',
    capitalUnitIds: ['kh_12', 'kh_18'],
    summary: '노로돔 왕의 프놈펜 천도(1866)와 프랑스 보호령, 1953년 독립, 내전의 비극을 넘어 프놈펜과 시아누크빌 심해항을 축으로 급성장하고 있습니다.',
    color: '#2563eb',
  },
];

export const ECONOMIC_CORRIDORS: CorridorMeta[] = [
  {
    id: 'southern_maritime',
    nameKo: '남부 해양·고속도로 회랑',
    routeLabel: '프놈펜 — 캄퐁스페우 — 시아누크빌',
    unitIds: ['kh_12', 'kh_5', 'kh_18'],
    coords: [
      [104.92, 11.56],
      [104.52, 11.45],
      [103.53, 10.63],
    ],
    color: '#0d9488',
    description: '2022년 개통된 캄보디아 최초의 고속도로(E4)가 수도 프놈펜과 유일한 심해항·경제특구 시아누크빌을 2시간대로 연결합니다.',
  },
  {
    id: 'northwest_thai',
    nameKo: '북서부 앙코르·태국 국경 회랑',
    routeLabel: '프놈펜 — 캄퐁츠낭 — 바탐방 — 포이펫(반테아이메안체이)',
    unitIds: ['kh_12', 'kh_4', 'kh_15', 'kh_2', 'kh_1'],
    coords: [
      [104.92, 11.56],
      [104.67, 12.25],
      [103.92, 12.54],
      [103.2, 13.1],
      [102.56, 13.66],
    ],
    color: '#d97706',
    description: '톤레삽 서안을 따라 곡창 지대와 제2도시 바탐방, 태국 아란야프라텟과 맞닿은 최대 육로 국경 포이펫을 잇는 핵심 간선축입니다.',
  },
  {
    id: 'angkor_heritage_axis',
    nameKo: '앙코르 문화관광 축',
    routeLabel: '프놈펜 — 캄퐁톰 — 시엠레아프 — 프레아 비헤아르',
    unitIds: ['kh_12', 'kh_6', 'kh_17', 'kh_13'],
    coords: [
      [104.92, 11.56],
      [104.89, 12.71],
      [103.86, 13.36],
      [104.98, 13.79],
    ],
    color: '#7c3aed',
    description: '삼보르 프레이 쿡, 앙코르와트, 코 케르, 프레아 비헤아르 등 유네스코 세계유산 4곳을 수직으로 관통하는 캄보디아 대표 문화유산 루트입니다.',
  },
  {
    id: 'east_vietnam',
    nameKo: '동남부 메콩·베트남 연결 회랑',
    routeLabel: '프놈펜 — 칸달 — 프레이벵 — 바벳(스바이리엥)',
    unitIds: ['kh_12', 'kh_8', 'kh_14', 'kh_20'],
    coords: [
      [104.92, 11.56],
      [105.0, 11.46],
      [105.33, 11.49],
      [106.17, 11.01],
    ],
    color: '#2563eb',
    description: '아시안 하이웨이 1호선(AH1)을 따라 메콩강 네악르엉 대교(츠바사 브리지)를 건너 베트남 목바이·호찌민시로 이어지는 아세안 동서 물류 대동맥입니다.',
  },
];

export const ADMIN_HIERARCHY_LEVELS = [
  {
    tier: '1단계 (최상위 광역)',
    khmer: 'រាជធានី / ខេត្ត',
    roman: 'Reachni (1) · Khaet (24)',
    count: '총 25개 (특별시 1 + 주 24)',
    description:
      '수도 프놈펜만 유일하게 "특별시(រាជធានី, Reachni)" 지위를 가지며, 나머지 24개 지역은 "주(ខេត្ត, Khaet)"로 구성됩니다. 2013년 캄퐁참에서 트봉크뭄이 분리되며 현행 25체제가 완성되었습니다.',
  },
  {
    tier: '2단계 (시 · 군 · 구)',
    khmer: 'ក្រុង / ស្រុក / ខណ្ឌ',
    roman: 'Krong · Srok · Khan',
    count: '총 204개 (시 33 · 군 162 · 구 14 등)',
    description:
      '프놈펜 특별시 산하의 도시 구역은 "칸(Khan, 구)", 지방 주의 성도나 주요 도시는 "크롱(Krong, 시)", 농촌 지역은 "스록(Srok, 군)"으로 구분됩니다.',
  },
  {
    tier: '3단계 (면 · 동)',
    khmer: 'ឃុំ / សង្កាត់',
    roman: 'Khum · Sangkat',
    count: '총 1,652개',
    description:
      '지방 군(Srok) 아래의 농촌 기초 단위는 "쿰(Khum, 면)", 특별시 구(Khan)나 지방 시(Krong) 아래의 도시 기초 단위는 "상캇(Sangkat, 동)"입니다.',
  },
  {
    tier: '4단계 (마을 · 통)',
    khmer: 'ភូមិ',
    roman: 'Phum',
    count: '약 14,500여 개',
    description:
      '일상생활과 전통 공동체의 최말단 단위로, 캄보디아 지명에 자주 등장하는 "품(Phum)"이 바로 마을을 뜻합니다.',
  },
];

export const CAMBODIA_TRIVIA_CARDS = [
  {
    badge: '지명 어원',
    title: '캄퐁(Kampong) = "나루터·선착장"',
    detail:
      '캄퐁참, 캄퐁톰, 캄퐁츠낭, 캄퐁스페우, 캄포트(어원 공유) 등 수많은 주 이름에 들어가는 "캄퐁(កំពង់)"은 크메르어로 "강변 나루터·배 대는 곳"을 뜻합니다. 수상 교통이 국가의 혈관이었음을 보여줍니다.',
  },
  {
    badge: '자연의 기적',
    title: '일 년에 두 번 거꾸로 흐르는 톤레삽강',
    detail:
      '건기에는 톤레삽 호수에서 프놈펜을 향해 남동쪽으로 흐르지만, 우기(6~10월)에는 불어난 메콩강 수압에 밀려 물길이 북서쪽으로 역류합니다. 덕분에 호수 면적이 2,700km²에서 최대 16,000km²로 커집니다.',
  },
  {
    badge: '행정 구분',
    title: '프놈펜만 "Reachni", 나머지는 "Khaet"',
    detail:
      '한국어로는 모두 시·도로 묶어 부르지만, 크메르어로는 수도 프놈펜만 왕도를 뜻하는 "레아치니(រាជធានី)"이고, 시아누크빌·시엠레아프·바탐방 등 24개 주는 모두 "카엣(ខេត្ត, 주)"입니다.',
  },
  {
    badge: '국기 속 건축물',
    title: '세계 유일, 국기에 앙코르와트가 그려진 나라',
    detail:
      '캄보디아 국기 중앙에는 시엠레아프에 위치한 앙코르와트의 세 개 탑 실루엣이 들어가 있습니다. 왕조와 정권이 바뀌어도 앙코르 문명은 캄보디아 국가 정체성의 핵심 상징입니다.',
  },
];

export const TONLE_SAP_RING_IDS = ['kh_17', 'kh_6', 'kh_4', 'kh_15', 'kh_2', 'kh_1'];
export const MEKONG_MAIN_IDS = ['kh_19', 'kh_10', 'kh_3', 'kh_25', 'kh_8', 'kh_12', 'kh_14'];
