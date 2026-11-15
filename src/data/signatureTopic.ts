import type { AdminReformRow, CapitalShiftRow } from '../types/atlas';

export const CAPITAL_SHIFT_ROWS: CapitalShiftRow[] = [
  {
    era: '푸난 (부남국)',
    period: '1세기 ~ 550년',
    capitalKo: '비야다푸라 / 앙코르 보레이',
    capitalKhmer: 'អង្គរបុរី',
    modernUnitId: 'kh_21',
    modernUnitNameKo: '타케오주',
    significance:
      '중국 사서에 "부남(扶南)"으로 기록된 초기 해상 제국. 운하망을 통해 베트남 옥에오 항구와 연결되며 인도·로마·중국 문물을 교류했습니다.',
  },
  {
    era: '첸라 (진랍국)',
    period: '6세기 ~ 802년',
    capitalKo: '이사나푸라 (삼보르 프레이 쿡)',
    capitalKhmer: 'ឦសានបុរៈ',
    modernUnitId: 'kh_6',
    modernUnitNameKo: '캄퐁톰주',
    significance:
      '7세기 이사나바르만 1세가 세운 첸라의 수도. 앙코르 이전 크메르 전형 벽돌 사원 건축의 정수를 보여주며 2017년 유네스코 세계유산에 등재되었습니다.',
  },
  {
    era: '앙코르 제국 (초기)',
    period: '802년 ~ 889년',
    capitalKo: '마헨드라파르바타 / 하리하랄라야',
    capitalKhmer: 'ហរិហរាល័យ',
    modernUnitId: 'kh_17',
    modernUnitNameKo: '시엠레아프주',
    significance:
      '자야바르만 2세가 쿨렌산에서 데바라자(신왕) 의식을 거행하며 앙코르 제국을 선포했고, 이후 롤루오스(하리하랄라야)에 초기 도읍을 두었습니다.',
  },
  {
    era: '앙코르 제국 (전성기)',
    period: '889년 ~ 1431년',
    capitalKo: '야쇼다라푸라 (앙코르 톰)',
    capitalKhmer: 'យសោធរបុរៈ',
    modernUnitId: 'kh_17',
    modernUnitNameKo: '시엠레아프주',
    significance:
      '수리아바르만 2세의 앙코르와트, 자야바르만 7세의 앙코르 톰이 세워진 동남아 최대 고대 수리 도시. (928~944년 자야바르만 4세 시기에는 프레아 비헤아르주 코 케르로 일시 천도)',
  },
  {
    era: '포스트 앙코르 (러벡기)',
    period: '1528년 ~ 1594년',
    capitalKo: '러벡 (Lovek)',
    capitalKhmer: 'លង្វែក',
    modernUnitId: 'kh_4',
    modernUnitNameKo: '캄퐁츠낭주',
    significance:
      '앙코르 함락 후 대나무 성벽으로 방어된 톤레삽강변 요새 수도. 유럽(포르투갈·스페인) 선교사와 상인들이 처음 기록한 중세 캄보디아의 중심지입니다.',
  },
  {
    era: '포스트 앙코르 (우동기)',
    period: '1620년 ~ 1866년',
    capitalKo: '우동 (Oudong)',
    capitalKhmer: 'ឧដុង្គ',
    modernUnitId: 'kh_5',
    modernUnitNameKo: '캄퐁스페우주',
    significance:
      '캄퐁스페우·칸달·캄퐁츠낭 경계 언덕에 자리 잡았던 240여 년간의 왕도. 역대 국왕들의 스투파(사리탑)가 능선을 따라 늘어서 있습니다.',
  },
  {
    era: '근현대 왕국',
    period: '1866년 ~ 현재',
    capitalKo: '프놈펜 (짝또묵)',
    capitalKhmer: 'ភ្នំពេញ',
    modernUnitId: 'kh_12',
    modernUnitNameKo: '프놈펜 특별시',
    significance:
      '1866년 노로돔 국왕이 우동에서 메콩·바삭·톤레삽강이 만나는 사면수(짝또묵) 요충지 프놈펜으로 최종 천도하여 오늘에 이릅니다.',
  },
];

export const ADMIN_REFORM_ROWS: AdminReformRow[] = [
  {
    unitId: 'kh_22',
    nameKo: '오다르메안체이주',
    nameLocal: 'ឧត្តរមានជ័យ',
    year: '1999년',
    origin: '시엠레아프·반테아이메안체이 북부 재편',
    statusNote: '내전 종식 후 태국 접경 북서부 안보·행정 관리를 위해 독립 주로 신설',
  },
  {
    unitId: 'kh_23',
    nameKo: '케프주',
    nameLocal: 'កែប',
    year: '2008년 승격',
    origin: '캄포트주 내부 2차 자치시(Krong)',
    statusNote: '국왕 칙령에 따라 파일린·시아누크빌과 함께 1급 주(Khaet)로 승격 (최소 면적)',
  },
  {
    unitId: 'kh_24',
    nameKo: '파일린주',
    nameLocal: 'ប៉ៃលិន',
    year: '2008년 승격',
    origin: '바탐방주 서부 특별자치시(Krong)',
    statusNote: '크메르루주 최종 거점이자 보석 산지였던 특별시를 1급 주(Khaet)로 승격',
  },
  {
    unitId: 'kh_18',
    nameKo: '프레아시아누크주 (시아누크빌)',
    nameLocal: 'ព្រះសីហនុ',
    year: '2008년 승격',
    origin: '캄포트·코콩 연안 특별자치시',
    statusNote: '캄퐁솜에서 시아누크빌로 개칭 후, 2008년 정식 주(Khaet) 지위 부여',
  },
  {
    unitId: 'kh_25',
    nameKo: '트봉크뭄주',
    nameLocal: 'ត្បូងឃ្មុំ',
    year: '2013년 12월',
    origin: '캄퐁참주 메콩강 동부 6군·1시 분할',
    statusNote: '인구 과밀 해소와 메콩강 동안 행정 효율화를 위해 가장 최근 신설된 25번째 행정구역',
  },
];
