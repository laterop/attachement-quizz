// 100 questions réparties en 10 thèmes (10 par thème)
// Scores : S=Sécure A=Anxieux·se E=Évitant·e D=Désorganisé·e
//           N=Contre-dépendant·e C=Contrôlant·e B=Blessure d'abandon P=Blessure de trahison

export const ALL_QUESTIONS = [

  // ── 1-10 : Communication & expression ─────────────────────────────────────
  { text:"Quelqu'un t'énerve mais ne le sait pas. Tu fais quoi ? 😤", options:[
    {text:"Tu lui dis calmement, c'est juste de la comm 💬",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu t'impatientes mais tu gardes pour toi de peur de tout casser 😬",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:2,P:1}},
    {text:"Tu t'éloignes discrètement sans explication 🚶",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu envoies des signaux froids en espérant qu'il·elle comprenne 🌀",score:{S:0,A:1,E:1,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"On te demande de parler de toi en public. Tu ressens quoi ? 🎤", options:[
    {text:"Ça te va, t'as une bonne conscience de qui t'es ✅",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu te demandes si tu vas paraître trop intense ou trop peu 😰",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:0,P:0}},
    {text:"Tu préfères rester dans l'ombre, merci 🧊",score:{S:0,A:0,E:2,D:0,N:3,C:1,B:0,P:0}},
    {text:"T'es partagé·e — tu veux qu'on s'intéresse à toi mais t'as peur du regard 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Un ami te coupe la parole en pleine phrase. Ta réaction ? 🗣️", options:[
    {text:"Tu finis ta phrase tranquillement, sans drama 😌",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu te tais et tu ruines intérieurement le moment 😶",score:{S:0,A:2,E:1,D:1,N:0,C:0,B:1,P:0}},
    {text:"Tu notes mentalement que cette personne ne t'écoute jamais vraiment 🔒",score:{S:0,A:0,E:0,D:0,N:1,C:2,B:0,P:3}},
    {text:"Tu te demandes si tu mérites d'être écouté·e 🌧️",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:3,P:0}},
  ]},
  { text:"Tu dois exprimer un besoin émotionnel à quelqu'un de proche. C'est… 💭", options:[
    {text:"Normal — les besoins sont là pour être exprimés 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Stressant — et si ça le·la fait fuir ? 😖",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Très difficile — tu préfères gérer seul·e 😤",score:{S:0,A:0,E:2,D:0,N:3,C:1,B:0,P:0}},
    {text:"Ça dépend du jour — parfois tu lâches tout, parfois tu te fermes 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Quelqu'un te dit 'on peut parler ?' sans explication. Tu penses quoi ? 😬", options:[
    {text:"Probablement quelque chose d'important — t'es curieux·se mais serein·e 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'as automatiquement fait le tour de tout ce que t'aurais pu mal faire 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Tu réponds 'ok' et t'y penses plus jusqu'au moment venu 🎧",score:{S:1,A:0,E:3,D:0,N:1,C:0,B:0,P:0}},
    {text:"Tu stresses ET tu te prépares au pire tout en faisant semblant que non 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},
  { text:"Tu envoies un message important. Pas de réponse depuis 2h. Tu fais… 🕐", options:[
    {text:"Tu fais autre chose — il·elle répondra quand il·elle peut 🤷",score:{S:3,A:0,E:1,D:0,N:1,C:0,B:0,P:0}},
    {text:"Tu relis ton message 8 fois en cherchant ce qui cloche 🔍",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:1}},
    {text:"Tu notes que c'est la 3e fois cette semaine et tu en tires des conclusions 🔒",score:{S:0,A:0,E:1,D:0,N:1,C:2,B:0,P:3}},
    {text:"Tu envoies un 2e message en mode 'c'est bon t'inquiète' pour annuler le premier 🌀",score:{S:0,A:2,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"On te donne un retour négatif sur quelque chose que t'as fait. Ta réaction ? 📋", options:[
    {text:"Tu l'écoutes, tu prends ce qui est utile, tu laisses le reste 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu l'acceptes en façade mais tu rumines encore 3 jours plus tard 😟",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:1}},
    {text:"T'as du mal à recevoir — ça te met sur la défensive 😤",score:{S:0,A:0,E:1,D:0,N:2,C:3,B:0,P:1}},
    {text:"Tu te demandes si cette personne t'a jamais vraiment apprécié·e 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:1,P:3}},
  ]},
  { text:"Tu dois dire 'non' à quelqu'un que tu kiffes. C'est… 🚫", options:[
    {text:"Possible — poser ses limites c'est te respecter toi et l'autre 💚",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Compliqué — et si ça le·la déçoit ou le·la fait partir ? 😰",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Pas un problème — t'assumes tes choix sans culpabilité 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Stressant parce que tu sais jamais comment ça va être reçu 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Comment tu gères les silences dans une conversation ? 🤫", options:[
    {text:"Confortablement — le silence peut être bienveillant 🌿",score:{S:3,A:0,E:1,D:0,N:0,C:0,B:0,P:0}},
    {text:"Mal — t'essaies de le remplir avant qu'il devienne gênant 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Bien — tu l'apprécies même 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Ça dépend — parfois ok, parfois tu cherches un sous-entendu dedans 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Tu partages quelque chose de personnel. L'autre réagit froidement. Tu penses… 🥶", options:[
    {text:"Il·elle a sûrement autre chose en tête — ça n'invalide pas ce que t'as partagé 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'aurais pas dû en parler, tu t'es trop exposé·e 😖",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:0}},
    {text:"Tu notes de ne plus trop t'ouvrir avec cette personne 🧊",score:{S:0,A:0,E:2,D:0,N:2,C:1,B:0,P:3}},
    {text:"T'es blessé·e mais tu fais comme si non 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},

  // ── 11-20 : Confiance & trahison ───────────────────────────────────────────
  { text:"Un·e ami·e annule un plan au dernier moment. Ton réflexe ? 📅", options:[
    {text:"Ok, ça arrive — tu proposes un autre moment 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu comprends mais tu le rumines plus que prévu 😔",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:3,P:0}},
    {text:"En vrai t'es soulagé·e — tu préférais rester chez toi 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu notes le pattern — 'c'est toujours moi qui me retrouve planté·e' 🗡️",score:{S:0,A:0,E:0,D:0,N:1,C:2,B:1,P:3}},
  ]},
  { text:"On t'a menti·e une fois dans une relation. Depuis tu… 🤥", options:[
    {text:"T'as traité, t'as pardonné si c'était sincère, t'es passé·e à autre chose 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'as encore du mal à faire entièrement confiance à cette personne 😶",score:{S:0,A:1,E:1,D:1,N:0,C:1,B:0,P:3}},
    {text:"T'as mis une distance automatique — tu te protèges 🧊",score:{S:0,A:0,E:3,D:0,N:2,C:1,B:0,P:2}},
    {text:"T'es partagé·e entre pardonner et rester sur tes gardes 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Tu as confié un secret. Il s'est retrouvé éventé. Tu réagis comment ? 🤐", options:[
    {text:"Tu parles directement à la personne concernée pour comprendre 💬",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu t'effondres intérieurement — tu t'en voulais de faire confiance 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:2}},
    {text:"Tu te fermes — lesson learned 🔒",score:{S:0,A:0,E:2,D:0,N:2,C:2,B:0,P:3}},
    {text:"Tu alternes entre colère, tristesse et envie de tout pardonner 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Comment tu évalues si quelqu'un est digne de confiance ? 🔍", options:[
    {text:"Tu laisses la relation se construire et tu observes les actes 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu cherches activement des signaux de validation 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:1}},
    {text:"Tu gardes tout le monde à distance tant qu'il·elle n'a pas 'prouvé' 🎧",score:{S:0,A:0,E:2,D:0,N:1,C:2,B:0,P:3}},
    {text:"Tu sais jamais vraiment — t'as souvent été surpris·e dans les deux sens 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Quelqu'un dit du mal de toi dans ton dos. Tu le découvres. Tu fais… 😤", options:[
    {text:"Tu lui parles directement — t'as le droit de savoir pourquoi 💬",score:{S:3,A:0,E:0,D:0,N:0,C:1,B:0,P:0}},
    {text:"T'es blessé·e et tu remets en question la relation 😔",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:2}},
    {text:"Tu coupes discrètement sans explication 🚶",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:2}},
    {text:"Tu fais semblant de rien mais tu gardes l'info précieusement 🗡️",score:{S:0,A:0,E:1,D:2,N:1,C:2,B:0,P:3}},
  ]},
  { text:"On te donne une promesse. Tu t'y attends vraiment ? 🤝", options:[
    {text:"Oui si la personne est fiable — t'accordes ta confiance sur les actes 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui trop — et t'es souvent déçu·e ensuite 😟",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:1}},
    {text:"Peu — t'apprends à pas trop compter sur les autres 🧊",score:{S:0,A:0,E:2,D:0,N:3,C:1,B:0,P:2}},
    {text:"Ça dépend de ton état d'esprit du moment 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"T'as fait une erreur qui a blessé quelqu'un. Comment tu gères ? 💔", options:[
    {text:"Tu t'excuses sincèrement et tu cherches à comprendre l'impact 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu t'excuses mais tu t'en veux encore longtemps après 😭",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Tu assumes mais sans trop entrer dans l'émotionnel 😤",score:{S:1,A:0,E:3,D:0,N:2,C:1,B:0,P:0}},
    {text:"Tu t'excuses mais tu te demandes si l'autre va s'en servir contre toi 🌀",score:{S:0,A:0,E:0,D:2,N:0,C:1,B:0,P:3}},
  ]},
  { text:"Dans une relation, qu'est-ce qui te fait le plus peur ? 😰", options:[
    {text:"Pas grand chose — t'as une relative confiance 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Être abandonné·e ou laissé·e pour quelqu'un d'autre 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:0}},
    {text:"Perdre ton indépendance ou te sentir étouffé·e 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Être trahi·e ou que tout ce que t'as construit s'effondre 🗡️",score:{S:0,A:0,E:0,D:1,N:1,C:2,B:1,P:3}},
  ]},
  { text:"Tu croises ton·ta ex par hasard. Tu ressens quoi ? 👀", options:[
    {text:"Un peu de nostalgie peut-être, mais rien de douloureux 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Un flot d'émotions — espoir, douleur, analyse intense 📱",score:{S:0,A:3,E:0,D:2,N:0,C:0,B:2,P:0}},
    {text:"Tu fais un détour si possible pour éviter l'interaction 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"De la méfiance automatique 🗡️",score:{S:0,A:0,E:1,D:1,N:1,C:2,B:0,P:3}},
  ]},
  { text:"On te dit 'tu peux me faire confiance'. Tu penses… 🤔", options:[
    {text:"Ok, on verra au fil du temps 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"J'espère — tu veux y croire très fort 🥺",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"On verra — les paroles c'est rien sans les actes 🧊",score:{S:1,A:0,E:2,D:0,N:2,C:1,B:0,P:3}},
    {text:"C'est exactement ce que disent les gens qui déçoivent après 🌀",score:{S:0,A:0,E:1,D:2,N:0,C:1,B:1,P:3}},
  ]},

  // ── 21-30 : Jalousie & contrôle ────────────────────────────────────────────
  { text:"Ton·ta partenaire sort seul·e avec un·e ami·e du sexe opposé. Tu ressens… 💭", options:[
    {text:"Rien de particulier — la confiance c'est la base 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Un léger inconfort que tu essaies de rationner 😟",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:1,P:1}},
    {text:"Tu t'en fous — chacun·e ses amis 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Une surveillance mentale discrète jusqu'à ce qu'il·elle rentre 🔒",score:{S:0,A:1,E:0,D:1,N:0,C:3,B:1,P:2}},
  ]},
  { text:"Ton·ta partenaire reçoit un message et sourit. Tu fais quoi ? 😊", options:[
    {text:"Tu souris aussi — il·elle a le droit d'avoir ses trucs 😌",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu veux savoir qui c'est, mais tu te retiens 👀",score:{S:0,A:3,E:0,D:1,N:0,C:1,B:1,P:0}},
    {text:"T'as même pas remarqué honnêtement 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'as remarqué et tu as noté son comportement depuis 🔒",score:{S:0,A:1,E:0,D:1,N:0,C:3,B:0,P:2}},
  ]},
  { text:"Tu vois les stories de ton·ta partenaire avec des gens que tu connais pas. 📸", options:[
    {text:"Cool pour lui·elle — t'as ta propre vie aussi 🌿",score:{S:3,A:0,E:1,D:0,N:1,C:0,B:0,P:0}},
    {text:"Tu regardes les comptes des gens tagué·es pour savoir qui c'est 📱",score:{S:0,A:3,E:0,D:1,N:0,C:1,B:1,P:1}},
    {text:"T'as fermé l'appli avant même de finir de regarder 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu regardes mais tu dis rien — tu gardes l'info quelque part 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:2,B:0,P:2}},
  ]},
  { text:"Dans une relation, tu as tendance à… 🔄", options:[
    {text:"Laisser beaucoup de liberté à l'autre 🌿",score:{S:2,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Vouloir savoir où en est l'autre très souvent 📱",score:{S:0,A:3,E:0,D:1,N:0,C:1,B:2,P:0}},
    {text:"Préserver jalousement ton propre espace 🎧",score:{S:0,A:0,E:3,D:0,N:3,C:0,B:0,P:0}},
    {text:"Alterner entre trop de présence et trop de distance 🌀",score:{S:0,A:1,E:1,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Ton·ta partenaire te demande accès à ses réseaux 'pour la confiance'. Tu dis… 🔐", options:[
    {text:"Non, la confiance ça se montre par les actes, pas les mots de passe 💚",score:{S:3,A:0,E:1,D:0,N:1,C:0,B:0,P:1}},
    {text:"Ok si ça le·la rassure — tu caches rien de toute façon 😊",score:{S:1,A:2,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Non — c'est une limite claire pour toi 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu hésites parce que t'as peur de ce qu'il·elle pourrait trouver 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Tu penses que la jalousie dans un couple c'est… 💚", options:[
    {text:"Une émotion normale qu'on peut gérer sans contrôler l'autre 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"La preuve qu'on tient vraiment à l'autre 😅",score:{S:0,A:3,E:0,D:1,N:0,C:1,B:1,P:0}},
    {text:"Un problème à éviter — t'as zéro tolérance 🧊",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Inévitable mais difficile à gérer sans que ça parte de travers 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:2,B:1,P:1}},
  ]},
  { text:"T'as accès au téléphone de ton·ta partenaire. Il·elle est parti·e 5 min. Tu… 📲", options:[
    {text:"Tu touches pas — c'est son espace privé 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'as envie de regarder mais tu te retiens en te jugeant 😬",score:{S:0,A:3,E:0,D:1,N:0,C:1,B:1,P:1}},
    {text:"T'aurais même pas idée de le faire 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu regardes parce que ta tête tourne depuis quelques jours 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:3,B:1,P:2}},
  ]},
  { text:"Ton·ta partenaire a eu une relation intense avant toi. Tu penses… 💭", options:[
    {text:"C'est son passé, pas mon concurrent 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu te compares sans pouvoir t'en empêcher 😟",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Ça t'est égal — t'as ton propre passé aussi 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu es attentif·ve aux moments où il·elle mentionne son·sa ex 🔒",score:{S:0,A:1,E:0,D:1,N:0,C:2,B:0,P:3}},
  ]},
  { text:"T'as besoin de savoir où est ton·ta partenaire à tout moment ? 📍", options:[
    {text:"Non — la localisation constante c'est pas de la relation 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Pas tout le temps, mais un message ça te rassure 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Non — et tu veux pas qu'on te demande non plus 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Ça dépend de comment la relation se passe sur le moment 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:2,B:1,P:1}},
  ]},
  { text:"Si ton·ta partenaire annule une soirée pour des amis, tu… 🎉", options:[
    {text:"Ok, tu fais quelque chose de cool de ton côté 🌿",score:{S:3,A:0,E:0,D:0,N:1,C:0,B:0,P:0}},
    {text:"Tu l'encourages mais t'es un peu déçu·e 😟",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Top, soirée pour toi 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu veux savoir avec qui, où, et à quelle heure il·elle rentre 🔒",score:{S:0,A:1,E:0,D:1,N:0,C:3,B:0,P:1}},
  ]},

  // ── 31-40 : Solitude & autonomie ───────────────────────────────────────────
  { text:"T'es seul·e un vendredi soir. Tu te sens… 🌙", options:[
    {text:"Bien — t'as appris à apprécier ta propre compagnie 🌿",score:{S:2,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Un peu seul·e — t'aimerais avoir quelqu'un à appeler 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Parfaitement — c'est ton mode de recharge préféré 🎧",score:{S:1,A:0,E:3,D:0,N:3,C:0,B:0,P:0}},
    {text:"Ok en surface mais avec un vague sentiment de vide 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Ton·ta meilleur·e ami·e est très occupé·e depuis 3 semaines. Tu fais quoi ? 📅", options:[
    {text:"Tu respectes — vous vous retrouverez 🌿",score:{S:3,A:0,E:1,D:0,N:1,C:0,B:0,P:0}},
    {text:"Tu lui envoies un message pour garder le contact 📱",score:{S:1,A:2,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Tu remarques à peine honnêtement 🎧",score:{S:0,A:0,E:3,D:0,N:3,C:0,B:0,P:0}},
    {text:"Tu analyses si la relation a changé 🌀",score:{S:0,A:2,E:0,D:2,N:0,C:0,B:2,P:2}},
  ]},
  { text:"Tu pars en vacances seul·e. Comment tu te sens ? ✈️", options:[
    {text:"Excité·e — c'est exactement ce dont tu avais besoin 🌿",score:{S:2,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Un peu anxieux·se — t'espères que tu vas pas trop t'ennuyer 😰",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Parfait — t'attendais ça depuis longtemps 🎧",score:{S:1,A:0,E:3,D:0,N:3,C:0,B:0,P:0}},
    {text:"Content·e mais mélancolique de partir sans personne 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Être seul·e pour toi c'est… 🧘", options:[
    {text:"Un équilibre naturel entre connexion et recharge 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Supportable si c'est temporaire, difficile si ça dure 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Ton état préféré, honnêtement 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Confortable parfois, angoissant d'autres fois sans raison 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"T'as passé un super weekend seul·e. Ton·ta partenaire te demande comment c'était. 💬", options:[
    {text:"'Trop bien !' sans culpabilité 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"'Super!' mais tu mentionnes que t'aurais aimé qu'il·elle soit là 😊",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"'Bien' sans trop entrer dans les détails 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu minimises pour pas qu'il·elle pense que tu n'as pas besoin de lui·elle 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Dans quelle mesure t'as besoin de temps pour toi dans une relation ? ⏳", options:[
    {text:"T'en as besoin et tu l'assumes clairement 🌿",score:{S:3,A:0,E:1,D:0,N:0,C:0,B:0,P:0}},
    {text:"Peu — t'es plus heureux·se avec l'autre 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Beaucoup — c'est non négociable 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Variable — parfois tout seul·e, parfois tu supportes pas d'être seul·e 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Ta définition du repos idéal c'est… 🛋️", options:[
    {text:"Selon l'humeur — parfois solo, parfois en bonne compagnie 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Être avec des gens qui comptent pour toi 🫶",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Seul·e, dans ton espace, sans rien devoir à personne 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Tu sais pas trop — t'es rarement vraiment en repos 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Tes proches te disent que tu te renfermes trop. Tu réponds… 🚪", options:[
    {text:"Tu prends en compte le retour et tu te demandes si c'est vrai 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu t'en veux — tu voudrais être plus disponible 😔",score:{S:0,A:2,E:0,D:2,N:0,C:0,B:1,P:0}},
    {text:"Tu te défends — t'as le droit à ton espace 😤",score:{S:0,A:0,E:2,D:0,N:3,C:1,B:0,P:0}},
    {text:"Tu acquiesces mais intérieurement t'as pas de réponse claire 🌀",score:{S:0,A:0,E:1,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Tu pourrais rester longtemps sans parler à personne ? ⏸️", options:[
    {text:"Un moment oui, mais tu reprendras contact naturellement après 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Non — le silence des autres te pèse vite 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Facilement — t'as fait des semaines comme ça 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Théoriquement oui mais ça devient vite oppressant 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Comment tu te sens quand tous tes amis semblent très bien sans toi ? 😶", options:[
    {text:"Bien pour eux — t'as ta propre vie aussi 🌿",score:{S:3,A:0,E:1,D:0,N:1,C:0,B:0,P:0}},
    {text:"Un peu exclu·e même si tu sais que c'est irrationnel 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:0}},
    {text:"Indifférent·e — t'as besoin de personne pour être bien 🎧",score:{S:0,A:0,E:3,D:0,N:3,C:0,B:0,P:0}},
    {text:"Ça te touche plus que tu veux l'admettre 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:2,P:0}},
  ]},

  // ── 41-50 : Rupture & deuil relationnel ────────────────────────────────────
  { text:"La relation se termine. C'est toi qui décides. Tu ressens… 💔", options:[
    {text:"De la tristesse mais aussi de la clarté 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Beaucoup de culpabilité même si c'était nécessaire 😔",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Un soulagement — tu te sens moins étouffé·e 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Un mélange de tout — jamais sûr·e d'avoir pris la bonne décision 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"La relation se termine. C'est l'autre qui décide. Tu fais quoi ? 😢", options:[
    {text:"Tu traverses la douleur, tu traites, tu repars 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu essaies de comprendre exactement pourquoi — et de réparer 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Tu disparais dans ton propre monde jusqu'à ce que ça passe 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'oscilles entre acceptation et envie de tout relancer 🌀",score:{S:0,A:2,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},
  { text:"Combien de temps tu mets à 'tourner la page' après une rupture ? ⏳", options:[
    {text:"Le temps qu'il faut — tu respectes ton rythme 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Longtemps — tu te remets lentement et douloureusement 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:0}},
    {text:"Vite — tu te replonges dans ta vie solo 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Imprévisible — des vagues reviennent des mois après 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Après une rupture, tu peux garder contact avec ton·ta ex ? 📲", options:[
    {text:"Oui si la relation était saine et qu'on s'est bien séparé·es 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'essaies mais c'est douloureux et tu analyses chaque échange 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Non — couper net c'est mieux pour passer à autre chose 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:1}},
    {text:"T'essaies de pas garder contact mais tu relâches parfois 🌀",score:{S:0,A:2,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Tu regardes les nouvelles stories de ton·ta ex après la rupture. Tu fais quoi ? 👁️", options:[
    {text:"Tu les bloques ou tu les mutes — pas de torture gratuite 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu les regardes régulièrement même si ça fait mal 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Tu les bloques d'entrée — t'as pas besoin de savoir 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu regardes parfois en mode détective puis tu culpabilises 🌀",score:{S:0,A:2,E:0,D:2,N:0,C:1,B:1,P:1}},
  ]},
  { text:"Ton·ta ex refait sa vie très vite. Tu ressens… 😬", options:[
    {text:"De la surprise peut-être mais tu lui souhaites le meilleur 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Une douleur intense — t'as l'impression d'être remplacé·e 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:1}},
    {text:"Rien de particulier — chacun·e fait ce qu'il veut 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"De la jalousie mêlée de soulagement — c'est compliqué 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"T'as eu une rupture difficile. Tu repenses à la relation et tu te dis… 💭", options:[
    {text:"'J'ai appris des choses importantes sur moi' 🌱",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"'J'aurais dû faire plus / autrement pour que ça marche' 😔",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"'Je suis mieux seul·e finalement' 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"'Je comprends pas ce qui a dérapé et ça me hante encore' 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Comment tu parles de tes ex en général ? 💬", options:[
    {text:"Avec distance et bienveillance — c'est le passé 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'en parles peu mais avec beaucoup de nuances émotionnelles 📱",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"T'en parles quasi pas — t'aimes pas ressortir ces chapitres 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:1}},
    {text:"Ça dépend — parfois avec colère, parfois avec nostalgie 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Est-ce que tu es déjà resté·e dans une relation qui te faisait du mal ? 🔴", options:[
    {text:"Non — t'as appris à partir quand c'était nécessaire 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui — la peur d'être seul·e était plus forte que la douleur 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:0}},
    {text:"Non — tu pars avant que ça parte vraiment en vrille 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Oui — parce que t'y croyais encore ou t'avais peur de ce qui venait après 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:2,P:1}},
  ]},
  { text:"Si tu pouvais revenir en arrière sur une relation passée, tu changerais… 🕰️", options:[
    {text:"Pas grand chose — chaque relation t'a appris quelque chose 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Ta façon de te rendre trop disponible trop vite 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"T'aurais moins fermé les portes par peur de t'exposer 🎧",score:{S:0,A:0,E:3,D:0,N:1,C:0,B:0,P:1}},
    {text:"Tu sais même pas par où commencer 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},

  // ── 51-60 : Famille & enfance ──────────────────────────────────────────────
  { text:"Ta relation avec tes parents est plutôt… 👨‍👩‍👧", options:[
    {text:"Saine — vous avez des échanges ouverts 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Dépendante — leur opinion compte beaucoup 📱",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Distante — tu t'es construit·e en dehors d'eux 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Compliquée — t'aimes tes parents mais la relation est épuisante 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:2,P:2}},
  ]},
  { text:"Enfant, quand tu étais triste, tu faisais quoi ? 🧒", options:[
    {text:"Tu allais vers un adulte de confiance 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu cherchais à attirer l'attention pour être réconforté·e 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Tu te réfugiais dans ta chambre ou dans ton imaginaire 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Tu te fermais mais tu espérais que quelqu'un remarque 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Dans ta famille, exprimer ses émotions c'était… 💭", options:[
    {text:"Normal et accueilli 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Possible mais souvent trop intense pour les autres 😔",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Pas vraiment encouragé 🧊",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Imprévisible — parfois ok, parfois source de tensions 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},
  { text:"Ta figure parentale principale était plutôt… 👤", options:[
    {text:"Disponible, cohérente et rassurante globalement 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Aimante mais parfois absente ou imprévisible émotionnellement 📱",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Froide ou distante — peu d'affection exprimée 🧊",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:1,P:0}},
    {text:"Difficile à cerner — à la fois source de sécurité et d'anxiété 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:2,P:2}},
  ]},
  { text:"Quand tu étais enfant, tu avais peur que tes parents… 😨", options:[
    {text:"Pas vraiment — tu te sentais globalement en sécurité 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'abandonnent ou ne t'aiment plus si tu faisais une erreur 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:3,P:0}},
    {text:"Rentrent dans ta bulle sans prévenir 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Te déçoivent ou ne tiennent pas leurs promesses 🗡️",score:{S:0,A:0,E:0,D:1,N:0,C:1,B:1,P:3}},
  ]},
  { text:"En grandissant, t'as appris que les adultes c'est… 🌱", options:[
    {text:"Globalement fiables même s'ils ont leurs limites 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Souvent dépassé·es mais bien intentionné·es 😊",score:{S:1,A:1,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Mieux vaut s'en passer — tu t'es construit·e seul·e 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Imprévisibles — parfois soutien, parfois source de blessures 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:2,P:2}},
  ]},
  { text:"Tu te souviens d'un moment d'enfance où tu t'es senti·e vraiment seul·e. C'était… 🧸", options:[
    {text:"Rare — t'avais des gens sur qui compter 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Fréquent — tu cherchais souvent de la présence 🌧️",score:{S:0,A:1,E:0,D:0,N:0,C:0,B:3,P:0}},
    {text:"Ta norme — t'avais appris à être autonome très tôt 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Douloureux et confus — tu voulais du soutien mais tu savais pas comment l'obtenir 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},
  { text:"Tes parents t'ont appris à gérer les émotions comment ? 🎓", options:[
    {text:"En t'aidant à les nommer et à les traverser 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"En te réconfortant beaucoup — peut-être trop parfois 📱",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"En valorisant la gestion seul·e — 'sois fort·e' 🏔️",score:{S:0,A:0,E:1,D:0,N:3,C:1,B:0,P:0}},
    {text:"Pas vraiment — t'as appris par toi-même 🌀",score:{S:0,A:0,E:1,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"La promesse la plus importante qu'on t'a jamais faite et pas tenue, tu la vis encore comment ? 💔", options:[
    {text:"T'as fait le deuil — les gens font ce qu'ils peuvent 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Avec tristesse parfois — ça t'a appris à pas trop espérer 🌧️",score:{S:0,A:1,E:0,D:0,N:0,C:0,B:2,P:2}},
    {text:"T'en parles pas — c'est derrière toi 🧊",score:{S:0,A:0,E:2,D:0,N:2,C:0,B:0,P:1}},
    {text:"C'est encore là quelque part — ça colore ta façon d'espérer 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:1,P:3}},
  ]},
  { text:"Tu reproduis des schémas relationnels de ta famille ? 🔄", options:[
    {text:"Probablement un peu — mais t'as aussi beaucoup travaillé à te différencier 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui — tu t'en rends compte mais c'est dur à changer 😔",score:{S:0,A:2,E:0,D:2,N:0,C:0,B:1,P:0}},
    {text:"Tu fais tout pour ne pas les reproduire 🏔️",score:{S:0,A:0,E:1,D:0,N:2,C:1,B:0,P:1}},
    {text:"T'es pas sûr·e — parfois tu te vois et tu te surprends 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},

  // ── 61-70 : Séduction & attachement précoce ────────────────────────────────
  { text:"Comment tu te comportes quand tu commences à kiffer quelqu'un ? 💕", options:[
    {text:"T'es toi-même — si ça matche ça matche 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'es très attentif·ve à chaque signal pour savoir si c'est réciproque 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Tu restes mystérieux·se — tu laisses venir à toi 🌑",score:{S:0,A:0,E:2,D:0,N:2,C:1,B:0,P:0}},
    {text:"T'alternes entre très présent·e et très lointain·e 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Quelqu'un que tu kiffes semble s'intéresser à toi. Ta réaction ? 😍", options:[
    {text:"Tu laisses ça se développer naturellement avec plaisir 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu te demandes si c'est vraiment toi qu'il·elle kiffe ou juste une version que t'as montrée 😰",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"T'es flatté·e mais ça te met légèrement sur la défensive 🎧",score:{S:0,A:0,E:3,D:0,N:1,C:0,B:0,P:1}},
    {text:"T'es content·e mais une partie de toi attend le moment où ça va se retourner 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},
  { text:"Combien de temps avant de te sentir vraiment attaché·e à quelqu'un ? ❤️", options:[
    {text:"Quelques semaines à mois — ça se construit graduellement 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Très vite — tu t'attaches dès que tu sens une connexion 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Longtemps — tu restes dans ta tête un bon moment 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:1}},
    {text:"Ça varie totalement et ça te surprend souvent toi-même 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'as tendance à idéaliser les gens au début d'une relation ? 🌈", options:[
    {text:"Un peu — mais tu gardes les pieds sur terre 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui beaucoup — et après ça peut faire très mal quand la réalité arrive 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Non — tu observes avant de te prononcer 🎧",score:{S:1,A:0,E:2,D:0,N:2,C:1,B:0,P:1}},
    {text:"Oui — et ça alterne avec des moments où tu vois uniquement le pire 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Tu commence une relation. Quand est-ce que tu te sens vraiment en sécurité ? 🔒", options:[
    {text:"Assez tôt si les signaux sont cohérents 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Quand l'autre t'a prouvé plusieurs fois qu'il·elle est là 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:1}},
    {text:"Quand t'as confirmé que tu peux rester toi-même sans perdre ton espace 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu te demandes si tu te sens vraiment en sécurité un jour 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:2}},
  ]},
  { text:"Les premières semaines d'une relation, tu penses à l'autre… 💭", options:[
    {text:"Normalement — avec plaisir sans obsession 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Constamment — il·elle prend une grande place très vite 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Peu — t'as du mal à vraiment t'investir mentalement au début 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Beaucoup mais de façon anxieuse plus qu'agréable 🌀",score:{S:0,A:2,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"On te présente à la famille et aux amis de ton·ta partenaire. Tu ressens… 👥", options:[
    {text:"De la curiosité et de l'enthousiasme 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"De l'excitation mêlée d'anxiété — t'espères qu'ils vont t'apprécier 😰",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Un léger inconfort — t'aimes pas les dynamiques de groupe où tu es 'nouveau·elle' 🎧",score:{S:0,A:0,E:3,D:0,N:1,C:0,B:0,P:0}},
    {text:"De la pression — t'as peur de pas être assez ou trop 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"On te dit 'je t'aime' pour la première fois. Tu réagis comment ? 💌", options:[
    {text:"Avec chaleur et sincérité si tu le ressens aussi 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Avec beaucoup d'émotion — c'est ce que tu attendais 😭",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Avec une légère gêne même si tu le ressens 🎧",score:{S:0,A:0,E:3,D:0,N:1,C:0,B:0,P:0}},
    {text:"Avec un mélange de joie et de peur — 'maintenant je peux vraiment souffrir' 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},
  { text:"À quel moment tu sais que t'as vraiment besoin d'une personne dans ta vie ? ❤️‍🔥", options:[
    {text:"Quand tu réalises que tu veux partager les bons moments avec elle 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Quand tu peux pas arrêter de penser à elle et que son absence te pèse 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Tu réalises rarement vraiment avoir 'besoin' de quelqu'un 🎧",score:{S:0,A:0,E:3,D:0,N:3,C:0,B:0,P:0}},
    {text:"Ça arrive par vagues — une évidence puis un doute 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Tu te vois avec ton·ta partenaire actuel·le dans 5 ans ? 🔮", options:[
    {text:"Oui si la relation continue à évoluer positivement 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'espères mais t'oses pas trop y croire 🤞",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"T'as du mal à projeter si loin avec quelqu'un 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'essaies d'y croire mais quelque chose te retient d'y investir vraiment 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:1}},
  ]},

  // ── 71-80 : Stress & régulation émotionnelle ───────────────────────────────
  { text:"T'es sous pression intense au boulot ou aux études. Tu gères comment ? 📚", options:[
    {text:"Tu cherches du soutien ET tu continues à avancer seul·e 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu te raccroches aux gens proches pour tenir 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Tu rentres dans ta zone et tu gères seul·e 🏔️",score:{S:0,A:0,E:1,D:0,N:3,C:1,B:0,P:0}},
    {text:"T'oscilles entre l'effondrement et le mode robot 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'as une grosse annonce stressante à faire. Tu te prépares comment ? 📣", options:[
    {text:"Tu réfléchis à ce que tu veux dire et tu y vas directement 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu répètes mentalement plusieurs fois et tu anticipes toutes les réactions 😰",score:{S:0,A:3,E:0,D:1,N:0,C:1,B:0,P:0}},
    {text:"Tu procrastines jusqu'au dernier moment puis tu le fais vite 🎧",score:{S:0,A:0,E:3,D:0,N:1,C:0,B:0,P:0}},
    {text:"T'es envahi·e par une anxiété diffuse qui rend la préparation difficile 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Comment tu régules tes émotions intenses ? 🌊", options:[
    {text:"Tu les nommes, tu les laisses passer et tu agis ensuite 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu cherches du réconfort auprès des autres en priorité 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Tu t'occupes l'esprit jusqu'à ce que ça passe 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'as du mal — parfois explosion, parfois dissociation 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'as une grosse journée difficile. Le soir tu as besoin de… 🌙", options:[
    {text:"Un mix entre parler à quelqu'un et avoir du temps pour toi 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Raconter ta journée à quelqu'un pour te sentir moins seul·e 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Être seul·e pour décompresser 🎧",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Tu sais pas — t'es épuisé·e ET hyper-stimulé·e en même temps 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:0,P:0}},
  ]},
  { text:"Quand tu souffres, t'as tendance à… 💔", options:[
    {text:"L'exprimer à des personnes de confiance 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"En parler beaucoup — t'as besoin d'externaliser pour traiter 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"L'intérioriser et avancer seul·e 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Ça dépend — parfois tu te répands, parfois tu t'enfermes 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'es en colère. Comment ça sort ? 🔥", options:[
    {text:"Tu l'exprimes clairement et assertivement 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Ça monte vite et t'as parfois du mal à le retenir 😤",score:{S:0,A:2,E:0,D:2,N:0,C:1,B:1,P:0}},
    {text:"T'avales — tu préfères pas faire de vagues 🧊",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Ça explose puis t'en veux de t'être emballé·e 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:0,P:1}},
  ]},
  { text:"T'as peur de quelque chose. Tu en parles à qui ? 😨", options:[
    {text:"À quelqu'un de confiance — partager la peur la rend moins grande 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"À plusieurs personnes pour avoir plusieurs points de vue 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"À personne — c'est ta peur, tu t'en occupes 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Tu en parles parfois mais tu minimises souvent pour pas inquiéter 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Tu pleures devant quelqu'un. C'est… 😢", options:[
    {text:"OK — les émotions font partie de la vie 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Un moment de connexion — tu te sens moins seul·e après 🫂",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Rare et inconfortable — tu préfères pas montrer cette partie 🧊",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Gênant — tu t'excuses souvent d'avoir pleuré 🌀",score:{S:0,A:0,E:1,D:2,N:0,C:0,B:2,P:0}},
  ]},
  { text:"T'es déçu·e par quelqu'un. Combien de temps ça reste ? ⏳", options:[
    {text:"Le temps de traiter — puis tu passes à autre chose 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Longtemps — la déception te reste collée à la peau 🌧️",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:2,P:2}},
    {text:"Peu — tu passes vite en mode 'et alors' 🎧",score:{S:1,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Ça revient en vagues même après que t'aies 'tourné la page' 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Quelqu'un essaie de te réconforter quand tu vas pas bien. Tu reçois ça comment ? 🤗", options:[
    {text:"Avec gratitude 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Avec soulagement — c'est ce dont t'avais besoin 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Avec un léger inconfort — t'aimes pas être en position de 'recevoir' 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Avec méfiance parfois — 'qu'est-ce qu'il·elle attend en retour ?' 🌀",score:{S:0,A:0,E:0,D:2,N:0,C:0,B:0,P:3}},
  ]},

  // ── 81-90 : Estime de soi & identité ──────────────────────────────────────
  { text:"Comment tu te vois en tant que partenaire ? 💝", options:[
    {text:"Plutôt bon·ne — imparfait·e mais investi·e et sincère 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Trop envahissant·e parfois — t'as conscience que tu peux peser 😔",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Indépendant·e et stable mais peut-être pas assez présent·e émotionnellement 🧊",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Complexe — t'as des qualités mais tu sais que tu peux être difficile 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'as une bonne estime de toi en dehors des relations ? 🪞", options:[
    {text:"Globalement oui — tu t'apprécies même quand t'es seul·e 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Ça varie beaucoup selon ce que les autres te renvoient 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Oui — tu te valides toi-même sans besoin externe 🏔️",score:{S:1,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"C'est compliqué — des hauts et des bas sans raison évidente 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:2,P:0}},
  ]},
  { text:"Tu mérites d'être aimé·e. Tu le crois vraiment ? 💚", options:[
    {text:"Oui — sans condition particulière à remplir 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui en théorie — mais tu as besoin qu'on te le confirme 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Oui mais t'as pas besoin qu'on te le dise 🎧",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'essaies d'y croire mais quelque chose t'en empêche parfois 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:3,P:1}},
  ]},
  { text:"On te critique de façon un peu sèche. Comment ça touche ton estime de toi ? 🎯", options:[
    {text:"Peu — tu distingues la critique de qui tu es 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Beaucoup — la critique t'atteint personnellement 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:1}},
    {text:"Peu — t'as un filtre assez solide 🏔️",score:{S:1,A:0,E:2,D:0,N:2,C:1,B:0,P:0}},
    {text:"Ça dépend — parfois tu l'écartes, parfois ça t'envahit 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"Tu fais une erreur devant tout le monde. Ta réaction interne ? 😳", options:[
    {text:"Tu l'acknowledges, tu t'excuses si besoin, tu passes à autre chose 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Tu t'en veux beaucoup et tu y repenses encore des heures après 😔",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Tu continues — les erreurs font partie du jeu 🎧",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Tu minimises en public mais t'es rongé·e en privé 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'as accompli quelque chose dont tu es fier·e. Tu le partages ? 🏆", options:[
    {text:"Oui avec plaisir — t'assumes tes réussites 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui mais tu surveilles la réaction — t'as besoin de l'enthousiasme de l'autre 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Peu — t'aimes pas mettre en avant tes réussites 🏔️",score:{S:0,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'essaies mais tu t'attends à ce qu'on minimise 🌀",score:{S:0,A:0,E:0,D:2,N:0,C:0,B:1,P:2}},
  ]},
  { text:"Tes besoins comptent autant que ceux des autres ? 🤝", options:[
    {text:"Oui — c'est une base saine pour toute relation 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"En théorie oui, mais dans la pratique tu t'oublies souvent 😔",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:2,P:0}},
    {text:"Oui — et même parfois tu les mets en premier 🏔️",score:{S:0,A:0,E:1,D:0,N:3,C:1,B:0,P:0}},
    {text:"T'essaies mais une partie de toi pense que non, pas vraiment 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:3,P:0}},
  ]},
  { text:"T'as du mal à te pardonner tes propres erreurs ? 💔", options:[
    {text:"Non — tu te traites avec la même bienveillance qu'envers un·e ami·e 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui — la culpabilité te reste souvent longtemps 😔",score:{S:0,A:2,E:0,D:2,N:0,C:0,B:1,P:0}},
    {text:"Non — t'es pragmatique, t'analyses et tu passes 🏔️",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Ça dépend — parfois tu lâches vite, parfois c'est tenace 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"On te dit que t'as changé. Tu réagis comment ? 🔄", options:[
    {text:"T'explores la question avec curiosité — c'est peut-être vrai et c'est ok 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'es anxieux·se — dans quel sens ? en bien ? en mal ? 😰",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:0,P:0}},
    {text:"T'assume — les gens changent et c'est une bonne chose 🎧",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'es sur la défensive — c'est quoi le message caché derrière ça 🌀",score:{S:0,A:0,E:0,D:2,N:0,C:1,B:0,P:3}},
  ]},
  { text:"Quelqu'un t'aime vraiment. Tu arrives à y croire ? 💝", options:[
    {text:"Oui — si les actes sont cohérents, tu le reçois 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"T'y crois mais tu veux des confirmations régulières 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Oui mais ça change pas vraiment grand chose à ton fonctionnement 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Difficilement — t'attends souvent que ça prouve le contraire 🌀",score:{S:0,A:1,E:0,D:2,N:0,C:0,B:2,P:2}},
  ]},

  // ── 91-100 : Introspection & croissance ────────────────────────────────────
  { text:"Est-ce que tu te connais bien ? 🧠", options:[
    {text:"Oui — t'as une bonne conscience de tes patterns et besoins 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui mais t'as du mal à appliquer ça dans les moments chauds 😔",score:{S:0,A:2,E:0,D:2,N:0,C:0,B:0,P:0}},
    {text:"Assez — t'es pragmatique sur toi-même 🎧",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"T'as des zones claires et des zones d'ombre que tu découvres encore 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:0,P:0}},
  ]},
  { text:"T'as déjà consulté un·e psy ou envisagé de le faire ? 🛋️", options:[
    {text:"Oui — c'est un outil utile comme un autre 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui ou envisagé — t'as souvent besoin d'un espace pour traiter 📱",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Pas vraiment — t'as l'habitude de gérer sans aide extérieure 🏔️",score:{S:0,A:0,E:1,D:0,N:3,C:1,B:0,P:0}},
    {text:"T'y as pensé mais t'as peur de ce que t'allais trouver 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Ce que tu voudrais changer dans ta façon d'être en relation c'est… 💭", options:[
    {text:"Pas grand chose — t'es globalement à l'aise 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Moins avoir besoin de réassurance pour te sentir aimé·e 💜",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:2,P:0}},
    {text:"Laisser plus les gens rentrer sans paniquer 🚪",score:{S:0,A:0,E:3,D:0,N:1,C:0,B:0,P:0}},
    {text:"Arrêter de saboter les choses avant qu'elles partent en vrille 🌀",score:{S:0,A:0,E:1,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"T'as progressé dans tes relations depuis quelques années ? 📈", options:[
    {text:"Oui — t'as clairement évolué et tu le vois dans tes choix 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Partiellement — t'as pris conscience mais les schémas résistent 😔",score:{S:0,A:2,E:0,D:2,N:0,C:0,B:1,P:0}},
    {text:"T'as moins besoin des autres qu'avant — c'est une forme de progrès non ? 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Difficile à dire — t'as l'impression de tourner en rond parfois 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:0,P:1}},
  ]},
  { text:"T'as besoin de comprendre 'pourquoi' tu te comportes comme tu te comportes ? 🔍", options:[
    {text:"C'est utile mais t'agis même sans tout comprendre 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Oui beaucoup — comprendre te rassure et t'aide à gérer 📱",score:{S:0,A:3,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Peu — t'es plus dans l'action que dans l'analyse 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Oui — mais parfois la compréhension arrive sans changer le comportement 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:0,P:0}},
  ]},
  { text:"Ton rapport à la croissance personnelle c'est… 🌱", options:[
    {text:"Un processus naturel — t'apprends de chaque expérience 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Important — mais t'as souvent besoin d'encouragements pour avancer 📱",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:1,P:0}},
    {text:"Solo — tu travailles sur toi sans en faire un sujet de conversation 🎧",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Douloureux parfois — progresser ça implique de regarder des choses difficiles 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:1,P:0}},
  ]},
  { text:"T'arrives à faire confiance à ton propre jugement en relation ? 🧭", options:[
    {text:"Globalement oui — t'as une bonne boussole interne 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Pas toujours — tu te fies beaucoup aux avis externes 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Oui — et tu assumes tes décisions sans te justifier 🏔️",score:{S:1,A:0,E:2,D:0,N:2,C:1,B:0,P:0}},
    {text:"Ça dépend — parfois tu te fies trop à toi, parfois pas assez 🌀",score:{S:0,A:1,E:0,D:3,N:0,C:0,B:0,P:0}},
  ]},
  { text:"T'as des ressources pour affronter les crises relationnelles ? 🛡️", options:[
    {text:"Oui — communication, recul, soutien — t'as ta boîte à outils 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Quelques unes — mais sous pression t'as tendance à les oublier 📱",score:{S:0,A:2,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"T'as surtout l'habitude de te débrouiller seul·e 🏔️",score:{S:0,A:0,E:2,D:0,N:3,C:0,B:0,P:0}},
    {text:"Pas vraiment — les crises te laissent souvent dépassé·e 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
  { text:"Si tu devais résumer ton rapport aux relations en un mot, ce serait… 💬", options:[
    {text:"Équilibre 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"Intensité 📱",score:{S:0,A:3,E:0,D:1,N:0,C:0,B:1,P:0}},
    {text:"Liberté 🎧",score:{S:0,A:0,E:3,D:0,N:2,C:0,B:0,P:0}},
    {text:"Complexité 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:0,P:0}},
  ]},
  { text:"En fin de compte, ce dont t'aurais le plus besoin dans une relation, c'est… ❤️", options:[
    {text:"De la confiance, de la croissance et une complicité sincère 🌿",score:{S:3,A:0,E:0,D:0,N:0,C:0,B:0,P:0}},
    {text:"La sécurité émotionnelle et la certitude d'être choisi·e 🌧️",score:{S:0,A:2,E:0,D:0,N:0,C:0,B:3,P:0}},
    {text:"Quelqu'un qui t'enrichit sans empiéter sur qui tu es 🏔️",score:{S:1,A:0,E:2,D:0,N:2,C:0,B:0,P:0}},
    {text:"Quelqu'un qui voit toutes tes facettes et reste quand même 🌀",score:{S:0,A:0,E:0,D:3,N:0,C:0,B:1,P:1}},
  ]},
]
