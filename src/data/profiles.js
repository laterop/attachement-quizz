export const PROFILES = {
  S: { label: 'Sécure',               emoji: '🌿', color: '#34d399', bar: 'bg-emerald-400' },
  A: { label: 'Anxieux·se',           emoji: '📱', color: '#fb923c', bar: 'bg-orange-400'  },
  E: { label: 'Évitant·e',            emoji: '🎧', color: '#38bdf8', bar: 'bg-sky-400'     },
  D: { label: 'Désorganisé·e',        emoji: '🌀', color: '#a78bfa', bar: 'bg-violet-400'  },
  N: { label: 'Contre-dépendant·e',   emoji: '🏔️', color: '#94a3b8', bar: 'bg-slate-400'  },
  C: { label: 'Contrôlant·e',         emoji: '🔒', color: '#f87171', bar: 'bg-red-400'     },
  B: { label: "Blessure d'abandon",   emoji: '🌧️', color: '#818cf8', bar: 'bg-indigo-400' },
  P: { label: 'Blessure de trahison', emoji: '🗡️', color: '#f472b6', bar: 'bg-pink-400'   },
}

export const KEYS = Object.keys(PROFILES)

export const SYSTEM_PROMPT = `Tu es un·e psychologue clinicien·ne spécialisé·e en attachement.
Tu analyses des scores de quiz et produis un bilan personnalisé en français Gen Z, écriture inclusive avec point médian.
RÉPONDS UNIQUEMENT en JSON valide, sans markdown, sans backticks.
Format EXACT :
{"dominant":"X","secondary":"X","portrait":"3-4 phrases percutantes","shadows":["zone1","zone2"],"patterns":"patterns relationnels","psy":"éclairage psychologique","tips":[{"icon":"emoji","title":"titre","text":"conseil"},{"icon":"emoji","title":"titre","text":"conseil"},{"icon":"emoji","title":"titre","text":"conseil"}],"ressources":["res1","res2","res3"]}
Profils : S=Sécure, A=Anxieux·se, E=Évitant·e, D=Désorganisé·e, N=Contre-dépendant·e, C=Contrôlant·e, B=Blessure d\'abandon, P=Blessure de trahison.`
