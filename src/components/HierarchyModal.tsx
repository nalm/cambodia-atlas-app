import React, { useState } from 'react';
import { Crown, Layers, X } from 'lucide-react';
import { ADMIN_HIERARCHY_LEVELS } from '../data/countryConfig';
import { ADMIN_REFORM_ROWS, CAPITAL_SHIFT_ROWS } from '../data/signatureTopic';

interface HierarchyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectUnit: (unitId: string) => void;
}

export const HierarchyModal: React.FC<HierarchyModalProps> = ({
  isOpen,
  onClose,
  onSelectUnit,
}) => {
  const [tab, setTab] = useState<'capitals' | 'reforms' | 'hierarchy'>('capitals');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-slate-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <Crown className="h-5 w-5 text-amber-400" />
            <div>
              <h2 className="text-base font-bold">
                크메르 천도사 & 캄보디아 25개 행정체계
              </h2>
              <p className="text-xs text-slate-300">
                푸난~프놈펜 2,000년 수도 변천사와 Reachni·Khaet 4단계 행정 구조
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

        {/* Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-5 pt-2">
          <button
            type="button"
            onClick={() => setTab('capitals')}
            className={`border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              tab === 'capitals'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            왕국 천도사 연표 (7대 수도)
          </button>
          <button
            type="button"
            onClick={() => setTab('reforms')}
            className={`border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              tab === 'reforms'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            현대 25주 재편 (1999~2013)
          </button>
          <button
            type="button"
            onClick={() => setTab('hierarchy')}
            className={`border-b-2 px-4 py-2.5 text-xs font-bold transition ${
              tab === 'hierarchy'
                ? 'border-indigo-600 text-indigo-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            4단계 지방행정 계층
          </button>
        </div>

        {/* Content */}
        <div className="custom-scrollbar overflow-y-auto p-5">
          {tab === 'capitals' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-600">
                행(Row)을 클릭하면 해당 고대 수도가 위치한 현대 캄보디아 주로 바로 이동합니다.
              </p>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-100 text-slate-700">
                    <tr>
                      <th className="px-3 py-2.5 font-bold">시대</th>
                      <th className="px-3 py-2.5 font-bold">시기</th>
                      <th className="px-3 py-2.5 font-bold">고대 수도</th>
                      <th className="px-3 py-2.5 font-bold">현대 행정구역</th>
                      <th className="px-3 py-2.5 font-bold">역사적 의의</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {CAPITAL_SHIFT_ROWS.map((row) => (
                      <tr
                        key={row.era}
                        onClick={() => {
                          onSelectUnit(row.modernUnitId);
                          onClose();
                        }}
                        className="cursor-pointer transition hover:bg-indigo-50/60"
                      >
                        <td className="whitespace-nowrap px-3 py-2.5 font-bold text-slate-900">
                          {row.era}
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5 text-slate-500">
                          {row.period}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="font-bold text-amber-800">
                            {row.capitalKo}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {row.capitalKhmer}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5">
                          <span className="rounded bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                            {row.modernUnitNameKo}
                          </span>
                        </td>
                        <td className="px-3 py-2.5 leading-relaxed text-slate-600">
                          {row.significance}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'reforms' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-600">
                캄보디아는 1999년 오다르메안체이 신설, 2008년 3개 특별시 승격, 2013년 트봉크뭄 분리를 거쳐 현행 <strong>1특별시 24주(총 25개)</strong> 체제를 완성했습니다.
              </p>
              <div className="grid grid-cols-1 gap-3">
                {ADMIN_REFORM_ROWS.map((r) => (
                  <div
                    key={r.unitId}
                    onClick={() => {
                      onSelectUnit(r.unitId);
                      onClose();
                    }}
                    className="cursor-pointer rounded-xl border border-slate-200 p-3.5 transition hover:border-indigo-300 hover:bg-indigo-50/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-900 px-2 py-0.5 text-[11px] font-bold text-white">
                          {r.year}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {r.nameKo}
                        </span>
                        <span className="text-xs text-slate-400">
                          {r.nameLocal}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-indigo-600">
                        모체: {r.origin}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {r.statusNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'hierarchy' && (
            <div className="space-y-3">
              {ADMIN_HIERARCHY_LEVELS.map((lvl) => (
                <div
                  key={lvl.tier}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 text-indigo-600" />
                      <span className="text-sm font-bold text-slate-900">
                        {lvl.tier}
                      </span>
                    </div>
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-bold text-indigo-800">
                      {lvl.count}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-semibold text-slate-500">
                    {lvl.khmer} ({lvl.roman})
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {lvl.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
