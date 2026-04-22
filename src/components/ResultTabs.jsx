import { useState } from 'react'
import { ScoreBar } from './ScoreBar'

const TABS = ['portrait', 'scores', 'conseils', 'ressources']

export function ResultTabs({ result, scores, totalAnswered }) {
  const [tab, setTab] = useState('portrait')

  return (
    <>
      <div className="flex bg-white/5 rounded-2xl p-1 gap-1">
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all capitalize
              ${tab === t ? 'bg-violet-600 text-white' : 'text-gray-400 hover:text-white'}`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'portrait' && (
        <div className="bg-white/7 border border-white/10 rounded-3xl p-5 space-y-4">
          <p className="text-gray-200 text-sm leading-relaxed">{result.portrait}</p>
          {result.shadows?.length > 0 && (
            <div>
              <p className="text-white font-bold text-xs uppercase tracking-wide mb-2">⚠️ Zones d'ombre</p>
              {result.shadows.map((s, i) => <p key={i} className="text-gray-300 text-xs mb-1">• {s}</p>)}
            </div>
          )}
          {result.patterns && (
            <div>
              <p className="text-white font-bold text-xs uppercase tracking-wide mb-2">🔄 Patterns</p>
              <p className="text-gray-300 text-xs leading-relaxed">{result.patterns}</p>
            </div>
          )}
          {result.psy && (
            <div>
              <p className="text-white font-bold text-xs uppercase tracking-wide mb-2">🧠 Éclairage psy</p>
              <p className="text-gray-300 text-xs leading-relaxed">{result.psy}</p>
            </div>
          )}
        </div>
      )}

      {tab === 'scores' && (
        <ScoreBar scores={scores} totalAnswered={totalAnswered}
          dominant={result.dominant} secondary={result.secondary} />
      )}

      {tab === 'conseils' && result.tips && (
        <div className="space-y-3">
          {result.tips.map((tip, i) => (
            <div key={i} className="flex gap-3 items-start bg-white/7 border border-white/10 rounded-2xl p-4">
              <span className="text-2xl shrink-0">{tip.icon}</span>
              <div>
                <p className="text-white font-bold text-sm mb-1">{tip.title}</p>
                <p className="text-gray-300 text-xs leading-relaxed">{tip.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'ressources' && result.ressources && (
        <div className="bg-white/7 border border-white/10 rounded-3xl p-5 space-y-3">
          {result.ressources.map((r, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-gray-200">
              <span className="text-violet-400 shrink-0 mt-0.5">→</span>
              <span>{r}</span>
            </div>
          ))}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-300 mt-2">
            ⚠️ Ces ressources sont indicatives. Un·e professionnel·le reste la meilleure boussole.
          </div>
        </div>
      )}
    </>
  )
}
