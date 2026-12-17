import { useState } from 'react';
import { TECHNICAL_TRAITS } from '../data/playerData';

export function PitchWidget() {
  const [selectedRole, setSelectedRole] = useState<'ST' | 'SS'>('ST');

  return (
    <section
      aria-label="التموضع التكتيكي والخصائص الفنية"
      className="bg-[#161920] border border-white/[0.08] rounded-xl p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/[0.07]">
        <div>
          <h2 className="text-lg font-bold text-white">التموضع التكتيكي والخصائص الفنية</h2>
          <p className="text-xs text-slate-400 mt-1">
            التوزع الميداني المعتمد بين مركزي رأس الحربة والمهاجم المتأخر
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#0E1014] border border-white/[0.06] rounded-lg">
          <button
            type="button"
            onClick={() => setSelectedRole('ST')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedRole === 'ST'
                ? 'bg-[#16C784] text-[#08130E] font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            رأس حربة صريح (ST)
          </button>
          <button
            type="button"
            onClick={() => setSelectedRole('SS')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedRole === 'SS'
                ? 'bg-[#16C784] text-[#08130E] font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            مهاجم متأخر (SS)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 items-center">
        {/* SVG Tactical Pitch */}
        <div className="lg:col-span-5">
          <div className="relative bg-[#111916] border border-white/[0.08] rounded-xl p-4 overflow-hidden">
            <svg
              viewBox="0 0 260 340"
              className="w-full max-w-[260px] mx-auto h-auto block"
              role="img"
              aria-label="خريطة الملعب التكتيكية لموقع علي مثنى حسن"
            >
              {/* Pitch Background */}
              <rect
                x="8"
                y="8"
                width="244"
                height="324"
                rx="6"
                fill="#0F1F18"
                stroke="#2A4A3B"
                strokeWidth="1.5"
              />
              {/* Halfway Line */}
              <line x1="8" y1="170" x2="252" y2="170" stroke="#2A4A3B" strokeWidth="1.2" />
              <circle cx="130" cy="170" r="34" fill="none" stroke="#2A4A3B" strokeWidth="1.2" />
              <circle cx="130" cy="170" r="2.5" fill="#2A4A3B" />

              {/* Top Penalty Area (Attacking Goal) */}
              <rect
                x="58"
                y="8"
                width="144"
                height="56"
                fill="none"
                stroke="#2A4A3B"
                strokeWidth="1.2"
              />
              <rect
                x="92"
                y="8"
                width="76"
                height="22"
                fill="none"
                stroke="#2A4A3B"
                strokeWidth="1.2"
              />
              <path
                d="M 102 64 A 32 32 0 0 0 158 64"
                fill="none"
                stroke="#2A4A3B"
                strokeWidth="1.2"
              />

              {/* Bottom Penalty Area */}
              <rect
                x="58"
                y="276"
                width="144"
                height="56"
                fill="none"
                stroke="#2A4A3B"
                strokeWidth="1.2"
              />
              <rect
                x="92"
                y="310"
                width="76"
                height="22"
                fill="none"
                stroke="#2A4A3B"
                strokeWidth="1.2"
              />

              {/* Heat zone gradient */}
              <defs>
                <radialGradient id="stHeat" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#16C784" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#16C784" stopOpacity="0" />
                </radialGradient>
              </defs>

              {selectedRole === 'ST' ? (
                <>
                  <ellipse cx="130" cy="54" rx="54" ry="38" fill="url(#stHeat)" />
                  {/* Secondary SS marker */}
                  <circle
                    cx="130"
                    cy="108"
                    r="13"
                    fill="#1E242D"
                    stroke="#64748B"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <text
                    x="130"
                    y="112"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontWeight="600"
                  >
                    SS
                  </text>
                  {/* Active ST marker */}
                  <circle
                    cx="130"
                    cy="52"
                    r="18"
                    fill="#16C784"
                    stroke="#0A1A13"
                    strokeWidth="2.5"
                  />
                  <text
                    x="130"
                    y="56"
                    textAnchor="middle"
                    fill="#07150E"
                    fontSize="12"
                    fontWeight="800"
                  >
                    ST
                  </text>
                </>
              ) : (
                <>
                  <ellipse cx="130" cy="108" rx="64" ry="44" fill="url(#stHeat)" />
                  {/* Secondary ST marker */}
                  <circle
                    cx="130"
                    cy="52"
                    r="13"
                    fill="#1E242D"
                    stroke="#64748B"
                    strokeWidth="1.5"
                    strokeDasharray="3 2"
                  />
                  <text
                    x="130"
                    y="56"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontWeight="600"
                  >
                    ST
                  </text>
                  {/* Active SS marker */}
                  <circle
                    cx="130"
                    cy="108"
                    r="18"
                    fill="#16C784"
                    stroke="#0A1A13"
                    strokeWidth="2.5"
                  />
                  <text
                    x="130"
                    y="112"
                    textAnchor="middle"
                    fill="#07150E"
                    fontSize="12"
                    fontWeight="800"
                  >
                    SS
                  </text>
                </>
              )}
            </svg>

            <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs text-slate-400">
              <span>
                {selectedRole === 'ST' ? 'المركز الأساسي: رأس حربة صريح' : 'المركز الثانوي: مهاجم متأخر'}
              </span>
              <span className="tabular-nums text-[#16C784] font-semibold">
                {selectedRole === 'ST' ? '64% من الدقائق' : '36% من الدقائق'}
              </span>
            </div>
          </div>
        </div>

        {/* Technical Scouting Attributes */}
        <div className="lg:col-span-7 space-y-4">
          {TECHNICAL_TRAITS.map((trait) => (
            <div key={trait.name} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-white">{trait.name}</span>
                <span className="text-sm font-semibold text-[#16C784] tabular-nums font-mono">
                  {trait.score}
                </span>
              </div>
              <div className="h-1.5 w-full bg-[#0E1014] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#16C784] rounded-full transition-all duration-300"
                  style={{ width: `${trait.score}%` }}
                />
              </div>
              <p className="text-xs text-slate-400">{trait.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
