import { PROFILES, KEYS } from '../data/profiles'
import { pct } from '../utils/scores'

export function ScoreBar({ scores, totalAnswered, dominant, secondary }) {
  return (
    <div className="bg-white/7 border border-white/10 rounded-3xl p-5 space-y-3">
      <p className="text-xs text-gray-400 mb-1">Basé sur {totalAnswered} questions :</p>
      {KEYS.map(k => {
        const pr = PROFILES[k]
        const p  = pct(scores[k], totalAnswered)
        return (
          <div key={k}>
            <div className="flex justify-between mb-1">
              <span className="text-xs text-white font-medium">{pr.emoji} {pr.label}</span>
              <span className="text-xs text-gray-400">{p}%</span>
            </div>
            <div className="h-2.5 bg-white/10 rounded-full overflow-hidden">
              <div className={`h-full ${pr.bar} rounded-full transition-all duration-700`} style={{ width: `${p}%` }} />
            </div>
            {k === dominant  && <p className="text-xs mt-0.5" style={{ color: pr.color }}>← dominant</p>}
            {k === secondary && k !== dominant && <p className="text-xs text-gray-500 mt-0.5">← secondaire</p>}
          </div>
        )
      })}
      <p className="text-xs text-gray-500 pt-1">💡 Plus tu fais de modules, plus les scores sont précis.</p>
    </div>
  )
}
