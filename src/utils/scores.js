// src/utils/scores.js
export const emptyScores = () => ({ S:0, A:0, E:0, D:0, N:0, C:0, B:0, P:0 })

export const computeFromAnswers = (answers) => {
  const sc = emptyScores()
  answers.filter(Boolean).forEach(a =>
    Object.keys(sc).forEach(k => { sc[k] += (a.score[k] || 0) })
  )
  return sc
}

export const pct = (v, totalQuestions) =>
  Math.round((v / (totalQuestions * 3)) * 100)
