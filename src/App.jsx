import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft, RotateCcw, Loader } from 'lucide-react'
import { Background }    from './components/Background'
import { Breadcrumb }    from './components/Breadcrumb'
import { ResultTabs }    from './components/ResultTabs'
import { PROFILES }      from './data/profiles'
import { ALL_QUESTIONS } from './data/questions'
import { emptyScores, computeFromAnswers } from './utils/scores'
import { fetchResult }   from './utils/claude'
import { exportResults, importResults } from './utils/storage'

const shuffle = arr => [...arr].sort(() => Math.random() - 0.5)
const MAX_MODULES = 10

export default function App() {
  const [screen,        setScreen]        = useState('welcome')
  const [allQ]                            = useState(() => shuffle(ALL_QUESTIONS))
  const [moduleIdx,     setModuleIdx]     = useState(0)
  const [currentQ,      setCurrentQ]      = useState([])
  const [qCursor,       setQCursor]       = useState(0)
  const [answers,       setAnswers]       = useState([])
  const [cumScores,     setCumScores]     = useState(emptyScores())
  const [totalAnswered, setTotalAnswered] = useState(0)
  const [result,        setResult]        = useState(null)
  const [loading,       setLoading]       = useState(false)
  const [error,         setError]         = useState(null)

  // Raccourcis clavier 1-4
  useEffect(() => {
    const handler = e => {
      if (screen !== 'quiz' || loading) return
      const i = parseInt(e.key) - 1
      if (i >= 0 && i <= 3 && currentQ[qCursor]?.options[i]) {
        handleAnswer(currentQ[qCursor].options[i])
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [screen, loading, qCursor, currentQ, answers])

  const startModule = idx => {
    setCurrentQ(allQ.slice(idx * 10, idx * 10 + 10))
    setQCursor(0)
    setAnswers([])
    setModuleIdx(idx)
    setResult(null)
    setError(null)
    setScreen('quiz')
  }

  const handleAnswer = opt => {
    const next = [...answers]
    next[qCursor] = opt
    setAnswers(next)
    if (qCursor < 9) setQCursor(qCursor + 1)
  }

  const finishModule = async () => {
    const newCum = { ...cumScores }
    answers.forEach(a => {
      if (a) Object.keys(newCum).forEach(k => { newCum[k] += (a.score[k] || 0) })
    })
    const newTotal = totalAnswered + 10
    setCumScores(newCum)
    setTotalAnswered(newTotal)
    setScreen('result')
    setLoading(true)
    setError(null)
    try {
      const r = await fetchResult(newCum, newTotal)
      setResult(r)
    } catch (e) {
      setError('Erreur résultat : ' + e.message)
    }
    setLoading(false)
  }

  const handleImport = async e => {
    const file = e.target.files[0]
    if (!file) return
    try {
      const d = await importResults(file)
      setCumScores(d.scores)
      setTotalAnswered(d.totalAnswered || 10)
      setResult(d)
      setScreen('result')
    } catch { alert('Fichier invalide 😬') }
  }

  const restart = () => {
    setScreen('welcome'); setModuleIdx(0); setCurrentQ([]); setQCursor(0)
    setAnswers([]); setCumScores(emptyScores()); setTotalAnswered(0); setResult(null)
  }

  const allAnswered = answers.filter(Boolean).length === 10
  const hasMore     = moduleIdx + 1 < MAX_MODULES
  const q           = currentQ[qCursor]
  const domP        = result ? PROFILES[result.dominant]  : null
  const secP        = result ? PROFILES[result.secondary] : null

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: '#0d0a1a' }}>
      <Background />
      <div className="relative z-10 w-full max-w-lg mx-auto">

        {/* WELCOME */}
        {screen === 'welcome' && (
          <div className="text-center space-y-6 px-2">
            <p className="text-6xl">💘</p>
            <h1 className="text-4xl font-black text-white leading-tight">
              C'est quoi ton style<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-violet-400">
                en relation ?
              </span>
            </h1>
            <p className="text-gray-300 text-sm leading-relaxed">
              100 questions en modules de 10. Bilan IA après chaque module.<br />
              <span className="text-gray-500 text-xs">Plus tu fais de modules, plus le profil est précis.</span>
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs text-gray-300 bg-white/5 rounded-2xl p-4 text-left">
              <p>📦 10 modules de 10 questions</p>
              <p>🧠 8 profils psy détaillés</p>
              <p>📊 Bilan IA après chaque module</p>
              <p>⌨️ Touches 1-4 pour répondre</p>
              <p>💾 Export / import JSON</p>
              <p>🔙 Retour arrière possible</p>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-3 text-xs text-amber-300 text-left">
              ⚠️ Outil de réflexion, pas un diagnostic clinique. Si tu reconnais des patterns
              douloureux, parle-en à un·e professionnel·le.
            </div>
            <div className="flex flex-col items-center gap-3">
              <button onClick={() => startModule(0)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-violet-600
                  text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:scale-105 transition-transform">
                Commencer — Module 1 <ChevronRight className="w-5 h-5" />
              </button>
              <label className="inline-flex items-center gap-2 cursor-pointer bg-white/10
                hover:bg-white/15 text-gray-300 px-5 py-2.5 rounded-full text-sm font-semibold
                transition-all hover:scale-105">
                📂 Importer mes résultats
                <input type="file" accept=".json" onChange={handleImport} className="hidden" />
              </label>
            </div>
          </div>
        )}

        {/* QUIZ */}
        {screen === 'quiz' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-violet-300 font-semibold uppercase tracking-widest">
                Module {moduleIdx + 1}/10
              </span>
              <span className="text-white/40 text-xs">{qCursor + 1}/10</span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-pink-500 to-violet-500 rounded-full transition-all duration-500"
                style={{ width: `${((moduleIdx * 10 + qCursor) / 100) * 100}%` }} />
            </div>
            <Breadcrumb answers={answers} cursor={qCursor} onGoTo={setQCursor} />
            {q && (
              <div className="bg-white/7 backdrop-blur border border-white/10 rounded-3xl p-6 shadow-2xl">
                <h2 className="text-base font-bold text-white mb-5 leading-snug">{q.text}</h2>
                <div className="space-y-2.5">
                  {q.options.map((opt, i) => (
                    <button key={i} onClick={() => handleAnswer(opt)}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border text-sm
                        transition-all leading-relaxed
                        ${answers[qCursor]?.text === opt.text
                          ? 'bg-violet-600/40 border-violet-400 text-white'
                          : 'bg-white/5 border-white/8 text-gray-200 hover:bg-white/10 hover:border-violet-400/50 hover:text-white'}`}>
                      <span className="text-white/30 font-mono text-xs mr-2">[{i + 1}]</span>
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className="flex items-center justify-between">
              {qCursor > 0
                ? <button onClick={() => setQCursor(qCursor - 1)}
                    className="flex items-center gap-1 text-gray-400 hover:text-white text-sm transition-colors">
                    <ChevronLeft className="w-4 h-4" /> Précédente
                  </button>
                : <div />
              }
              {allAnswered && (
                <button onClick={finishModule}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-violet-600
                    text-white px-5 py-2.5 rounded-full text-sm font-bold hover:scale-105 transition-transform">
                  Voir mon bilan <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* RESULT */}
        {screen === 'result' && (
          <div className="space-y-4">
            {loading && (
              <div className="bg-white/7 border border-white/10 rounded-3xl p-10 flex flex-col items-center gap-4">
                <Loader className="w-8 h-8 text-violet-400 animate-spin" />
                <p className="text-gray-400 text-sm">Analyse en cours…</p>
              </div>
            )}
            {error && !loading && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 text-red-300 text-sm text-center space-y-2">
                <p>{error}</p>
                <button
                  onClick={() => {
                    setLoading(true); setError(null)
                    fetchResult(cumScores, totalAnswered)
                      .then(r => { setResult(r); setLoading(false) })
                      .catch(e => { setError(e.message); setLoading(false) })
                  }}
                  className="text-xs underline">Réessayer</button>
              </div>
            )}
            {!loading && !error && result && domP && (
              <>
                <div className="text-center bg-white/7 border border-white/10 rounded-3xl p-5">
                  <p className="text-xs text-violet-300 font-semibold uppercase tracking-widest mb-1">
                    Bilan — Module {moduleIdx + 1} ({totalAnswered} questions)
                  </p>
                  <p className="text-5xl mb-2">{domP.emoji}</p>
                  <h2 className="text-2xl font-black text-white mb-1">Attachement {domP.label}</h2>
                  {secP && (
                    <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-3 py-1 text-xs text-gray-300 mt-2">
                      {secP.emoji} Secondaire : <strong>{secP.label}</strong>
                    </div>
                  )}
                </div>
                <ResultTabs result={result} scores={cumScores} totalAnswered={totalAnswered} />
                <div className="space-y-2 pt-1">
                  {hasMore && (
                    <button onClick={() => startModule(moduleIdx + 1)}
                      className="w-full inline-flex items-center justify-center gap-2
                        bg-gradient-to-r from-pink-500 to-violet-600 text-white px-5 py-3
                        rounded-full text-sm font-bold hover:scale-105 transition-transform">
                      Continuer — Module {moduleIdx + 2} <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                  <div className="flex gap-2">
                    <button onClick={() => exportResults(result, cumScores, totalAnswered)}
                      className="flex-1 inline-flex items-center justify-center gap-2
                        bg-violet-600/30 hover:bg-violet-600/50 text-violet-200 px-4 py-2.5
                        rounded-full text-sm font-semibold transition-all">
                      💾 Exporter
                    </button>
                    <button onClick={restart}
                      className="flex-1 inline-flex items-center justify-center gap-2
                        bg-white/8 hover:bg-white/14 text-white px-4 py-2.5
                        rounded-full text-sm font-semibold transition-all">
                      <RotateCcw className="w-3.5 h-3.5" /> Recommencer
                    </button>
                  </div>
                  {!hasMore && (
                    <p className="text-center text-xs text-gray-500">🎉 Tu as complété les 100 questions !</p>
                  )}
                </div>
              </>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
