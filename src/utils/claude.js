import { KEYS } from '../data/profiles'

// Calcule le profil dominant et secondaire à partir des scores
const getDominantProfiles = (scores) => {
  const sorted = [...KEYS].sort((a, b) => scores[b] - scores[a])
  return { dominant: sorted[0], secondary: sorted[1] }
}

// ─── BILANS COMPLETS PAR PROFIL ───────────────────────────────────────────────
const RESULTS = {
  S: {
    portrait: "T'es la personne que tout le monde voudrait être en relation. Tu communiques sans drama, tu fais confiance sans devenir détective, et tu gères les conflits comme un·e adulte fonctionnel·le. C'est rare en 2026, c'est précieux, et oui — les autres t'envient un peu. Mais attention, 'sécure' ne veut pas dire 'parfait·e' : t'as aussi tes angles morts, et les ignorer serait ta seule vraie erreur.",
    shadows: [
      "Peut manquer de patience face aux profils anxieux ou désorganisés, et avoir du mal à comprendre pourquoi 'simplement communiquer' est si difficile pour eux.",
      "Risque de sous-estimer ses propres besoins en croyant ne pas en avoir, et de se retrouver épuisé·e à force d'être le·la 'pilier' de la relation.",
      "Peut parfois passer pour froid·e ou distant·e aux yeux de profils très anxieux, alors que c'est juste de l'indépendance saine."
    ],
    patterns: "T'attires souvent des profils anxieux qui cherchent ta stabilité comme ancre. Le risque : devenir le·la 'parent' émotionnel·le de la relation sans t'en rendre compte. T'as aussi tendance à rester trop longtemps dans des relations déséquilibrées par loyauté, même quand l'autre ne fait pas sa part.",
    psy: "Le style sécure est corrélé à une bonne régulation émotionnelle, une haute estime de soi stable, et une activation faible du système de menace. Il se construit — souvent après un travail sur soi ou grâce à des figures d'attachement fiables dans l'enfance. La neuroplasticité permet à n'importe quel profil d'évoluer vers plus de sécurité avec le temps et les bonnes expériences relationnelles.",
    tips: [
      { icon: "🪞", title: "Surveille tes angles morts", text: "Même les profils sécures ont des zones d'ombre. Demande régulièrement à tes proches si tu manques quelque chose — pas par insécurité, mais par curiosité sincère. Le feedback bienveillant est ton meilleur outil de croissance." },
      { icon: "⚖️", title: "Vérifie l'équilibre de tes relations", text: "T'as tendance à donner beaucoup. Fais un audit de temps en temps : est-ce que tes relations sont réciproques ? Être sécure ne veut pas dire accepter des relations à sens unique." },
      { icon: "🌍", title: "Aide les autres à progresser", text: "Ta stabilité est une ressource rare. Tu peux aider les profils plus anxieux ou évitants à se sentir en sécurité — pas en les 'réparant', mais juste en étant cohérent·e, prévisible et bienveillant·e. C'est littéralement thérapeutique pour eux." }
    ],
    ressources: [
      "Lecture : 'Attached' — Amir Levine & Rachel Heller (comprendre les autres styles pour mieux y naviguer)",
      "Lecture : 'Les langages de l'amour' — Gary Chapman (affiner ta communication affective)",
      "Pratique : CNV (Communication Non Violente) — pour aller encore plus loin dans l'expression de tes besoins",
      "Podcast : 'Huberman Lab' — épisodes sur la régulation émotionnelle et les relations",
      "Si tu traverses une période difficile : thérapie de maintien ou de soutien, même sans crise"
    ]
  },

  A: {
    portrait: "Tu ressens les choses à fond et tu t'investis à 200% dans tes relations. Le problème ? Chaque 'vu' sans réponse devient une enquête criminelle, et chaque silence de l'autre se transforme en scénario catastrophe dans ta tête. Ton intensité est une force réelle — t'es empathique, loyal·e, et tu crées des connexions profondes. Mais elle peut aussi te bouffer si tu apprends pas à te réguler sans avoir besoin de l'autre pour le faire.",
    shadows: [
      "Peut devenir étouffant·e sans s'en rendre compte — les demandes de réassurance répétées finissent par fatiguer l'autre et créent exactement l'éloignement que tu cherchais à éviter.",
      "Risque élevé de rester dans des relations toxiques ou déséquilibrées par peur de l'abandon, même quand tous les signaux disent de partir.",
      "Tendance à interpréter les comportements neutres de l'autre comme des signaux négatifs — ce biais de confirmation amplifie l'anxiété inutilement."
    ],
    patterns: "T'es souvent attiré·e par des profils évitants — la fameuse danse anxieux-évitant. Plus tu t'approches, plus l'autre recule ; plus l'autre recule, plus tu t'angoisses et tu t'approches. C'est épuisant pour les deux, et pourtant ça semble familier et même 'passionné'. Tu confonds souvent l'intensité de l'anxiété avec l'intensité du sentiment.",
    psy: "L'attachement anxieux est lié à une hypersensibilité au rejet et à une activation chronique du système d'alarme (amygdale). Le cerveau anxieux cherche constamment des preuves de danger dans la relation, même quand tout va bien. Peut coexister avec de l'anxiété généralisée, du TDAH, ou une haute sensibilité. La bonne nouvelle : c'est l'un des styles qui répond le mieux à la thérapie.",
    tips: [
      { icon: "⏸️", title: "Pratique le pause-réponse", text: "Avant d'envoyer un message anxieux ou de confronter l'autre, attends 20 minutes. Écris ce que tu voulais envoyer dans les notes de ton téléphone, relis-le après. Souvent l'envie passe. Agir sur l'anxiété immédiatement l'amplifie — attendre la régule." },
      { icon: "🏠", title: "Construis ta sécurité intérieure", text: "La réassurance externe (messages, preuves d'amour, confirmations) soulage 5 minutes puis revient. La vraie solution c'est de construire une sécurité qui vient de toi — thérapie, journaling, méditation, activités qui te font te sentir compétent·e et vivant·e indépendamment de la relation." },
      { icon: "🗣️", title: "Exprime sans accuser", text: "Au lieu de 'tu réponds jamais quand j'ai besoin de toi', essaie 'quand je n'ai pas de nouvelles longtemps, je me sens seul·e et inquiet·e'. La CNV (communication des besoins sans accusation) transforme les conflits en connexions." }
    ],
    ressources: [
      "Thérapie TCC (Thérapie Cognitivo-Comportementale) — spécifiquement efficace pour l'anxiété relationnelle",
      "EMDR si l'anxiété a une racine traumatique (séparations passées, abandons précoces)",
      "Lecture : 'Attached' — Amir Levine & Rachel Heller",
      "Lecture : 'Se libérer de l'anxiété' — Christophe André",
      "App : Calm ou Petit Bambou pour la régulation émotionnelle au quotidien",
      "Groupe de soutien ou thérapie de groupe — réaliser que t'es pas seul·e dans ce pattern change tout"
    ]
  },

  E: {
    portrait: "T'es indépendant·e, autonome, et tu gères ta vie tout seul·e — respect. Mais dès que quelqu'un s'approche trop près émotionnellement, t'as envie de disparaître genre 'bonne continuation'. La proximité te met en mode survie. Et le truc chelou c'est que c'est pas parce que t'es froid·e ou que tu t'en fous — c'est souvent exactement l'inverse. T'as juste appris très tôt que dépendre des autres c'était risqué.",
    shadows: [
      "Fuit souvent les relations juste au moment où elles deviennent vraiment bien — un mécanisme de protection qui protège aussi de la vraie connexion.",
      "Confond indépendance saine et évitement émotionnel — l'une est une force, l'autre est une prison dorée.",
      "Peut blesser les gens qui tiennent à soi par des disparitions soudaines ou des silences prolongés, sans réaliser l'impact que ça a sur eux."
    ],
    patterns: "T'es souvent mis·e en couple avec des profils anxieux — ce qui crée un cycle où plus l'autre s'approche, plus tu recules. Tu te retrouves aussi à fuir ou saboter des relations saines par réflexe, pas par manque de sentiments. La peur de l'étouffement est souvent plus forte que le désir de connexion — jusqu'à ce que tu travailles dessus.",
    psy: "L'évitement est presque toujours un mécanisme de protection appris — souvent en réponse à des figures d'attachement froides, distantes, ou qui décourageaient l'expression émotionnelle. Peut coexister avec de l'alexithymie (difficulté à identifier ses propres émotions), un profil haut potentiel, ou un tempérament naturellement introverti. La désactivation émotionnelle est une adaptation, pas un défaut de caractère.",
    tips: [
      { icon: "💧", title: "Une vulnérabilité à la fois", text: "T'as pas besoin de tout ouvrir d'un coup. Essaie de partager une chose personnelle par semaine avec quelqu'un de confiance — juste une. Observe ce qui se passe. Le ciel ne tombe pas, et souvent l'autre se rapproche au lieu de fuir." },
      { icon: "🔎", title: "Reconnais le pattern de fuite", text: "Les évitant·es fuient souvent exactement quand ça devient bien. La prochaine fois que t'as envie de te retirer d'une relation qui marche, pause : est-ce que c'est un vrai problème ou juste de la peur ? Nommer le pattern c'est déjà 50% du chemin." },
      { icon: "🤝", title: "L'interdépendance n'est pas la dépendance", text: "Dépendre de quelqu'un pour certaines choses est sain — c'est pas capituler, c'est faire confiance. L'objectif n'est pas de devenir fusionnel·le, mais de te permettre d'avoir besoin des autres sans que ça te terrasse." }
    ],
    ressources: [
      "Thérapie d'attachement — spécifiquement conçue pour retraiter les expériences précoces",
      "Schema Therapy (thérapie des schémas) — efficace pour identifier et modifier les schémas d'évitement profonds",
      "Lecture : 'Attached' — Amir Levine & Rachel Heller (le chapitre sur l'évitant seul peut tout changer)",
      "Lecture : 'Daring Greatly' — Brené Brown (sur la vulnérabilité comme force)",
      "Podcast : 'Huberman Lab' — épisodes sur la régulation du système nerveux autonome"
    ]
  },

  D: {
    portrait: "T'as les deux peurs en même temps : peur d'être abandonné·e ET peur de trop t'attacher. Résultat : tu souffles le chaud et le froid, tu fais du push/pull, et même toi tu comprends pas toujours pourquoi tu réagis comme tu réagis. T'es pas 'compliqué·e' — t'as juste une histoire qui a laissé des traces profondes. Et la bonne nouvelle c'est que c'est le style qui a le plus de profondeur émotionnelle, de résilience cachée, et de capacité d'empathie quand il est en voie de guérison.",
    shadows: [
      "Sabote les relations qui se passent bien par peur inconsciente de l'espoir — si ça marche trop, la chute sera trop dure.",
      "Explosions émotionnelles suivies de culpabilité intense, puis retour au calme — un cycle épuisant pour soi et pour l'autre.",
      "Hypervigilan·e aux signaux de danger dans la relation, ce qui crée des conflits là où il n'y en a pas."
    ],
    patterns: "Ce style est directement lié à des expériences d'attachement contradictoires tôt dans la vie — des figures qui étaient à la fois source de réconfort ET de peur ou d'imprévisibilité. T'as appris que les gens qu'on aime peuvent aussi faire mal, donc t'es en état d'alerte permanent dans les relations intimes. Le push/pull n'est pas de la manipulation — c'est un système nerveux qui essaie de se protéger avec les outils qu'il a.",
    psy: "Le style désorganisé est le plus directement corrélé au trauma développemental et aux expériences adverses précoces (ACE). Peut coexister avec un trouble de la personnalité borderline, un état de stress post-traumatique, ou une dissociation légère. C'est aussi le style qui bénéficie le plus de thérapies spécialisées comme l'EMDR ou la DBT. La neuroplasticité permet une vraie transformation — des études montrent que l'attachement peut se sécuriser à tout âge.",
    tips: [
      { icon: "🤍", title: "Auto-compassion en priorité", text: "T'as appris à survivre dans un environnement imprévisible — c'était adaptatif et courageux. Maintenant t'as le droit de faire autrement. Traite-toi avec la même bienveillance que tu aurais pour un·e ami·e qui traverse la même chose." },
      { icon: "🛋️", title: "La thérapie spécialisée change tout", text: "EMDR, DBT (Dialectical Behavior Therapy), thérapie trauma-informée — ces approches sont spécifiquement conçues pour ce profil. C'est pas parce que t'es 'cassé·e' — c'est parce que t'as des ressources énormes qui méritent d'être débloquées avec les bons outils." },
      { icon: "🌱", title: "Les relations sécures guérissent", text: "Une relation avec quelqu'un de sécure — ami·e, partenaire, thérapeute — peut littéralement recalibrer ton système nerveux avec le temps. C'est de la neuroplasticité, pas des bisounours. Cherche et cultive ces relations-là." }
    ],
    ressources: [
      "EMDR (Eye Movement Desensitization and Reprocessing) — traitement de référence pour le trauma",
      "DBT — Dialectical Behavior Therapy — développée spécifiquement pour réguler les émotions intenses",
      "Thérapie trauma-informée avec un·e professionnel·le formé·e à l'attachement",
      "Lecture : 'The Body Keeps the Score' — Bessel van der Kolk",
      "Lecture : 'Se libérer de son passé' — Peter Levine",
      "Lecture : 'Adult Children of Emotionally Immature Parents' — Lindsay Gibson"
    ]
  },

  N: {
    portrait: "T'as construit une identité béton autour de l'autonomie totale. Demander de l'aide ? Montrer une faiblesse ? Très peu pour toi. Le truc c'est que la contre-dépendance n'est pas de l'indépendance saine — c'est souvent de l'évitement déguisé en force. Les murs que t'as construits te protègent aussi de la connexion réelle. Et si quelqu'un arrive à passer ? T'as souvent l'impression d'avoir fait une erreur et tu cherches la sortie.",
    shadows: [
      "Repousse activement les gens qui veulent vraiment aider, parfois au point de s'isoler complètement sans s'en rendre compte.",
      "Confond systématiquement force et isolation — et peut développer une fierté pathologique autour du fait de 'ne avoir besoin de personne'.",
      "Peut masquer une dépression chronique ou un épuisement profond derrière une façade d'autonomie totale et de performance."
    ],
    patterns: "La contre-dépendance se développe souvent en réponse à une figure parentale défaillante ou à une enfance où montrer ses besoins était risqué, inutile, ou source de honte. T'as appris que compter sur toi-même était la seule option sûre. Ce qui était une adaptation brillante dans un contexte difficile devient une limite dans les relations adultes où l'autre est réellement fiable.",
    psy: "Proche de l'évitement mais plus prononcé et plus ancré dans l'identité. Souvent lié à des messages familiaux du type 'sois fort·e', 'les émotions c'est pour les faibles', ou 'on se débrouille entre nous'. Peut masquer de l'anxiété, une dépression, ou un épuisement chronique. La recherche montre que l'isolement relationnel a des effets physiques réels sur la santé — ce n'est pas une métaphore.",
    tips: [
      { icon: "🤝", title: "Dépendre n'est pas une faiblesse", text: "L'interdépendance saine — pas la dépendance totale, pas l'isolation totale — est la base de toute relation épanouissante. Accepter de l'aide c'est faire confiance, pas capituler. Essaie de demander quelque chose de petit à quelqu'un de confiance cette semaine." },
      { icon: "📝", title: "Nomme tes besoins", text: "Exercice concret : chaque soir, note un besoin émotionnel que t'as eu dans la journée. Pas besoin de le partager — juste le reconnaître en toi. La contre-dépendance commence souvent par ne plus savoir ce qu'on ressent. Remettre le contact avec ses propres besoins c'est la première étape." },
      { icon: "🧪", title: "Teste la vulnérabilité en micro-doses", text: "Partage une petite chose personnelle avec quelqu'un de confiance. Observe la réaction. Souvent les gens font preuve de plus de bienveillance qu'on ne le croit. Chaque expérience positive recalibre progressivement la conviction que montrer ses besoins est dangereux." }
    ],
    ressources: [
      "Thérapie centrée sur les schémas — efficace pour identifier le schéma 'autosuffisance compulsive'",
      "Lecture : 'Daring Greatly' — Brené Brown (sur la vulnérabilité comme acte de courage)",
      "Lecture : 'Lost Connections' — Johann Hari (sur le rôle des connexions sociales dans la santé mentale)",
      "Méditation de loving-kindness (metta) — pour réintroduire doucement la bienveillance envers soi",
      "Thérapie individuelle avec focus sur l'histoire familiale et les messages reçus sur les besoins"
    ]
  },

  C: {
    portrait: "Dans une relation, ton mode de gestion du stress passe souvent par le contrôle — des situations, des informations, parfois de l'autre. C'est pas de la méchanceté : c'est une réponse à une peur profonde d'être pris·e au dépourvu ou trahi·e. Mais le paradoxe du contrôle c'est qu'il crée exactement l'éloignement qu'il était censé éviter — parce que personne ne peut s'épanouir dans une relation où il·elle se sent surveillé·e.",
    shadows: [
      "Les comportements de contrôle peuvent déraper progressivement vers des dynamiques toxiques voire abusives, souvent sans s'en rendre compte au départ.",
      "Crée de la méfiance chez l'autre en cherchant à obtenir de la confiance par la surveillance — l'inverse exact de ce qui construit vraiment la confiance.",
      "S'épuise soi-même à vouloir tout anticiper et maîtriser, ce qui génère une anxiété chronique difficile à éteindre."
    ],
    patterns: "La peur sous-jacente est presque toujours la trahison ou l'abandon. L'anxiété de perte de contrôle est gérée par des comportements de surveillance, de vérification, ou de micromanagement relationnel. Plus la peur est grande, plus le contrôle s'intensifie — ce qui alimente la distance et augmente encore la peur. C'est un cercle vicieux qui ne se rompt qu'en travaillant sur la peur elle-même, pas sur les comportements.",
    psy: "Peut être lié à de l'anxiété généralisée, un TOC relationnel, ou des expériences passées de trahison réelle. Certains comportements de contrôle entrent dans la définition des violences psychologiques — pas par intention malveillante mais par mécanisme non régulé. La prise de conscience est cruciale. La thérapie TCC et les thérapies d'attachement sont particulièrement efficaces pour ce profil.",
    tips: [
      { icon: "🔑", title: "Identifie la peur sous le contrôle", text: "La prochaine fois que tu veux vérifier, surveiller, ou contrôler quelque chose dans la relation, pause et demande-toi : de quoi j'ai vraiment peur si je lâche le contrôle là ? La réponse honnête à cette question est souvent plus utile que n'importe quel comportement de vérification." },
      { icon: "🧘", title: "Travaille la tolérance à l'incertitude", text: "L'incertitude fait partie de toute relation — elle n'est pas une menace en soi. La TCC a des protocoles spécifiques pour apprendre à tolérer progressivement l'incertitude sans avoir besoin de la contrôler. C'est un muscle qui se développe." },
      { icon: "⚠️", title: "Sois honnête avec toi-même", text: "Si tes comportements font du mal à l'autre ou l'empêchent d'agir librement, c'est le moment d'en parler avec un·e professionnel·le — pas parce que t'es une mauvaise personne, mais parce que t'as le droit d'être libéré·e de ce mécanisme qui te coûte autant qu'il coûte à l'autre." }
    ],
    ressources: [
      "TCC (Thérapie Cognitivo-Comportementale) — protocoles spécifiques pour l'intolérance à l'incertitude",
      "Thérapie de couple si la relation est impactée — travailler ensemble sur les dynamiques",
      "Lecture : 'Anxious in Love' — Carolyn Daitch & Lissah Lorberbaum",
      "Lecture : 'Why Does He Do That?' — Lundy Bancroft (pour comprendre les dynamiques de contrôle de l'intérieur)",
      "Mindfulness — pratique régulière pour apprendre à observer sans agir compulsivement"
    ]
  },

  B: {
    portrait: "La blessure d'abandon teinte tout : un message sans réponse = rejet, une soirée annulée = tu comptes pas, un silence = rupture imminente. T'as été touché·e profondément par des séparations ou des absences, et depuis, une partie de toi reste en veille — prête à détecter le moindre signe que les gens vont partir. T'es pas 'trop sensible·e' — tu lis des situations actuelles avec des lunettes du passé. Et ça, ça se travaille.",
    shadows: [
      "Peut rester dans des relations clairement toxiques ou douloureuses juste pour éviter d'être seul·e — la peur de l'abandon est plus forte que la douleur de rester.",
      "Anticipe tellement le rejet qu'il·elle le provoque parfois — en devenant trop présent·e, en testant l'autre, ou en partant avant d'être quitté·e.",
      "La solitude est vécue comme une preuve d'abandon plutôt que comme un espace neutre — ce qui rend les moments seul·e particulièrement difficiles."
    ],
    patterns: "La blessure d'abandon est souvent installée suite à des séparations réelles (divorce, deuil, absence parentale) ou à des manques affectifs précoces (parent émotionnellement absent même si physiquement présent). Elle peut se jouer aussi intensément dans les amitiés qu'en amour. Les relations intenses et fusionnelles sont attirantes car elles semblent combler le vide — mais elles peuvent aussi amplifier la peur.",
    psy: "Décrit par la psychologue Lise Bourbeau parmi les 5 blessures fondamentales. Directement lié au système d'attachement et à l'activation chronique de la peur de la perte. Le cerveau avec cette blessure est neurologiquement calibré pour détecter les signaux de perte — c'est une adaptation de survie, pas un défaut de personnalité. L'EMDR et la thérapie narrative sont particulièrement efficaces pour retraiter les expériences fondatrices.",
    tips: [
      { icon: "🌱", title: "Réentraîne ta lecture des situations", text: "Avant de conclure au pire, demande-toi : est-ce que j'ai une preuve concrète que c'est un rejet, ou est-ce que je lis la situation avec mes lunettes du passé ? Souvent la réponse est dans la question. Tiens un journal de ces moments pour voir le pattern." },
      { icon: "🏡", title: "Apprends à habiter la solitude", text: "La solitude n'est pas l'abandon. C'est un état neutre qu'on apprend à habiter. Crée un rituel solo que tu kiffes vraiment — pas pour combler le vide, mais pour transformer la solitude en espace de ressourcement plutôt qu'en punition." },
      { icon: "🗣️", title: "Verbalise ta peur directement", text: "Au lieu de tester l'autre ou de t'accrocher, essaie de dire directement 'j'ai besoin d'être rassuré·e là'. C'est vulnérable mais c'est infiniment plus efficace que les comportements indirects — et ça crée une vraie connexion au lieu d'un conflit." }
    ],
    ressources: [
      "EMDR — pour retraiter les expériences fondatrices d'abandon ou de perte",
      "Thérapie narrative — pour réécrire le récit qu'on se fait de soi et des relations",
      "Lecture : 'Les 5 blessures qui empêchent d'être soi-même' — Lise Bourbeau",
      "Lecture : 'Guérir' — David Servan-Schreiber",
      "Lecture : 'Attached' — Amir Levine & Rachel Heller",
      "Groupe de soutien ou thérapie de groupe — briser l'isolement et réaliser que cette blessure est universelle"
    ]
  },

  P: {
    portrait: "T'as été déçu·e — profondément. Et depuis, une partie de toi reste en veille : attentive aux incohérences, aux promesses non tenues, aux demi-vérités. La confiance est devenue quelque chose qui se gagne centimètre par centimètre, et tu gardes mentalement le score de façon quasi automatique. Le problème c'est que cette vigilance épuise autant toi que les gens autour de toi — et elle peut finir par détruire exactement ce qu'elle cherchait à protéger.",
    shadows: [
      "Projette des trahisons passées sur des gens qui ne les méritent pas — et les met en position de devoir constamment prouver leur honnêteté.",
      "La surveillance constante finit par créer de la distance et de la méfiance chez l'autre, ce qui confirme ironiquement la peur de trahison.",
      "Peut garder des 'preuves' ou des 'dossiers' mentaux sur les erreurs des autres, ce qui empêche le vrai pardon et la vraie réconciliation."
    ],
    patterns: "Souvent liée à une trahison réelle et significative — infidélité, mensonge prolongé, manipulation — ou à des figures parentales peu fiables ou incohérentes dans leurs engagements. La hypervigilance est une réponse adaptative à une vraie expérience de danger. Le problème c'est quand elle s'applique à des situations ou des personnes qui ne la méritent pas.",
    psy: "Décrite par Lise Bourbeau comme l'une des 5 blessures fondamentales. Peut coexister avec une méfiance généralisée ou un trauma relationnel. La hypervigilance est gérée par le système nerveux sympathique — c'est physiologique autant que psychologique. L'EMDR et les thérapies trauma-informées permettent de retraiter les expériences de trahison à leur racine plutôt que de gérer les symptômes en surface.",
    tips: [
      { icon: "🧪", title: "Distingue passé et présent", text: "Cette personne en face de toi n'est pas celle qui t'a trahi·e. Essaie consciemment d'évaluer les gens sur leurs actions actuelles et concrètes, pas sur le dossier de tes expériences passées. Une question utile : qu'est-ce que cette personne a fait de cohérent cette semaine ?" },
      { icon: "💬", title: "Exprime tes besoins de fiabilité directement", text: "Au lieu de tester l'autre pour voir s'il·elle trahit, formule directement ce dont t'as besoin : 'j'ai besoin que quand tu dis que tu fais quelque chose, tu le fasses'. C'est plus efficace que le test, et ça donne une vraie chance à l'autre." },
      { icon: "📖", title: "Travaille sur le pardon pour toi", text: "Le pardon n'est pas pour l'autre — c'est pour libérer ton propre système nerveux du poids de la vigilance constante. Ça ne veut pas dire oublier ou excuser. Ça veut dire ne plus laisser cette expérience passée dicter ta vie présente." }
    ],
    ressources: [
      "EMDR — pour retraiter les expériences de trahison à leur racine",
      "Thérapie trauma-informée — avec un·e professionnel·le formé·e aux traumas relationnels",
      "Lecture : 'Les 5 blessures qui empêchent d'être soi-même' — Lise Bourbeau",
      "Lecture : 'The Trust Factor' — Paul Zak",
      "Thérapie de groupe — partager avec d'autres qui ont vécu la trahison normalise l'expérience",
      "Pratique du journaling structuré — pour identifier les patterns de méfiance et les remettre en question"
    ]
  }
}

// ─── FONCTION PRINCIPALE ───────────────────────────────────────────────────────
export const fetchResult = async (scores, totalAnswered) => {
  // Simulation d'un délai pour un effet naturel
  await new Promise(r => setTimeout(r, 800))

  const { dominant, secondary } = getDominantProfiles(scores)
  const base = RESULTS[dominant]

  // Personnalise légèrement le portrait selon le profil secondaire
  const secondaryLabel = {
    S: "sécure", A: "anxieux·se", E: "évitant·e", D: "désorganisé·e",
    N: "contre-dépendant·e", C: "contrôlant·e", B: "en blessure d'abandon", P: "en blessure de trahison"
  }[secondary]

  return {
    type: "result",
    dominant,
    secondary,
    portrait: base.portrait,
    shadows: base.shadows,
    patterns: base.patterns + (secondary !== dominant
      ? ` Une coloration ${secondaryLabel} vient nuancer ce profil — visible surtout dans les moments de stress ou d'insécurité relationnelle.`
      : ""),
    psy: base.psy,
    tips: base.tips,
    ressources: base.ressources
  }
}
