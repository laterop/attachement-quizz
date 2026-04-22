export const exportResults = (result, scores, totalAnswered) => {
  const blob = new Blob(
    [JSON.stringify({ date: new Date().toISOString(), scores, totalAnswered, ...result }, null, 2)],
    { type: 'application/json' }
  )
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = 'mon-profil-attachement.json'
  a.click()
  URL.revokeObjectURL(a.href)
}

export const importResults = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const d = JSON.parse(ev.target.result)
        if (!d.dominant || !d.scores) throw new Error('Fichier invalide')
        resolve(d)
      } catch (e) { reject(e) }
    }
    reader.readAsText(file)
  })
