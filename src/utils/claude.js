import { KEYS, SYSTEM_PROMPT } from '../data/profiles'

// En dev local → appel direct Anthropic (via variable d'env optionnelle)
// En prod Vercel → appel au proxy /api/claude qui garde la clé côté serveur
const API_URL = import.meta.env.DEV
  ? 'https://api.anthropic.com/v1/messages'
  : '/api/claude'

const getHeaders = () => {
  if (import.meta.env.DEV) {
    const key = import.meta.env.VITE_ANTHROPIC_API_KEY
    if (!key) throw new Error('VITE_ANTHROPIC_API_KEY manquante dans .env.local')
    return {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    }
  }
  // En prod, le proxy gère l'auth — on envoie juste du JSON
  return { 'Content-Type': 'application/json' }
}

const repairJson = (raw) => {
  const match = raw.match(/\{[\s\S]*\}/)
  if (!match) throw new Error('Pas de JSON dans la réponse')
  return match[0]
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/,\s*([}\]])/g, '$1')
}

export const fetchResult = async (scores, totalAnswered) => {
  const scoreStr = KEYS.map(k => `${k}:${scores[k]}`).join(', ')

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      system: SYSTEM_PROMPT,
      messages: [{
        role: 'user',
        content: `${totalAnswered} questions répondues. Scores : ${scoreStr}. Génère le bilan.`,
      }],
    }),
  })

  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  const raw = data.content.map(b => b.text || '').join('').trim()
  return JSON.parse(repairJson(raw))
}
