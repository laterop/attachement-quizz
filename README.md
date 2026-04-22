# 💘 Quiz Attachement

Un quiz interactif de style d'attachement — 100 questions, 8 profils psychologiques, analyse par IA.

## Fonctionnalités

- 📦 **10 modules de 10 questions** — arrête quand tu veux, reprends plus tard
- 🧠 **8 profils détaillés** — Sécure, Anxieux·se, Évitant·e, Désorganisé·e, Contre-dépendant·e, Contrôlant·e, Blessure d'abandon, Blessure de trahison
- 🤖 **Bilan IA** généré par Claude après chaque module
- ⌨️ **Raccourcis clavier** — touches 1, 2, 3, 4
- 🔙 **Fil d'Ariane** — reviens en arrière et modifie tes réponses
- 💾 **Export / Import JSON**
- 🌌 **Background animé** — blobs et étoiles CSS pur

## Stack

- **React 18** + **Vite**
- **Tailwind CSS**
- **Lucide React**
- **API Anthropic Claude** (claude-sonnet-4)

## Démarrage rapide

```bash
git clone https://github.com/ton-user/quiz-attachement.git
cd quiz-attachement
npm install
npm run dev
```

Ouvre http://localhost:3000

## ⚠️ Note sur l'API Key

Ce projet appelle l'API Anthropic directement depuis le navigateur (usage local/perso uniquement).
Pour un déploiement public, proxifie les appels via Netlify Functions ou Vercel Edge.

## Profils

| Emoji | Clé | Profil |
|-------|-----|--------|
| 🌿 | S | Sécure |
| 📱 | A | Anxieux·se |
| 🎧 | E | Évitant·e |
| 🌀 | D | Désorganisé·e |
| 🏔️ | N | Contre-dépendant·e |
| 🔒 | C | Contrôlant·e |
| 🌧️ | B | Blessure d'abandon |
| 🗡️ | P | Blessure de trahison |

## Disclaimer

Outil de réflexion, pas un diagnostic clinique.
Si tu reconnais des patterns douloureux, parle-en à un·e professionnel·le de santé mentale.

---
Fait avec 💜
