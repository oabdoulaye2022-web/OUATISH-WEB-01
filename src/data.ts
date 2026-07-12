import { Program, Testimonial, Partner, QuizQuestion, LMSLesson } from './types';

export const PROGRAMS: Program[] = [
  {
    id: 'immersion',
    title: 'Programme Immersion Orale',
    shortDesc: 'Parlez l\'anglais naturellement avec une immersion 24h/24 et l\'accompagnement continu de nos coachs.',
    longDesc: 'Conçu sur le modèle d\'immersion totale, ce programme vous propulse dans un bain linguistique quotidien. Idéal pour débloquer la parole, éliminer la peur de commettre des erreurs et acquérir un accent fluide.',
    duration: '6 Mois',
    requiredLevel: 'A2 (Élémentaire) requis',
    format: '100% En Ligne + Groupes Privés Telegram',
    priceBase: 35000,
    badge: 'Populaire 🔥',
    features: [
      'Accès aux salons d\'oral instantanés 24h/24',
      'Corrections quotidiennes personnalisées par audio par un coach dédié',
      '3 sessions de groupe en direct par semaine (Zoom interactif)',
      'Défis d\'expression orale thématiques quotidiens',
      'Accompagnement et motivation par les pairs (communauté exclusive)'
    ]
  },
  {
    id: 'certifications',
    title: 'Prépa Certifications Officielles',
    shortDesc: 'Préparez et réussissez vos examens internationaux avec des méthodes d\'élite éprouvées.',
    longDesc: 'Une formation hautement structurée combinant examens blancs chronométrés et tutorats individuels de haute précision pour maximiser votre score au TOEFL, IELTS ou TOEIC.',
    duration: '3 à 6 Mois',
    requiredLevel: 'B1 (Intermédiaire) recommandé',
    format: 'Hybride (E-learning interactif & Mentorat)',
    priceBase: 75000,
    badge: 'Garantie de réussite 🎓',
    features: [
      'Simulateur officiel de tests en conditions réelles (12 examens blancs)',
      'Correction détaillée et feedbacks stratégiques de chaque section (Speaking, Writing)',
      'Séance individuelle hebdomadaire avec un coach certifié IELTS/TOEFL',
      'Fiches de vocabulaire thématique et guides de conjugaison ciblés',
      'Assurance Réussite : Accompagnement prolongé gratuit si score cible non atteint'
    ]
  },
  {
    id: 'professional',
    title: 'Anglais Professionnel & Leadership',
    shortDesc: 'Dominez vos entretiens d\'embauche, présentez vos projets et négociez en anglais avec autorité.',
    longDesc: 'Ciblé pour les managers, directeurs et entrepreneurs d\'Afrique de l\'Ouest. Maîtrisez le jargon des affaires internationales, rédigez des emails impactants et gagnez la confiance de vos partenaires mondiaux.',
    duration: '3 Mois',
    requiredLevel: 'B1 requis',
    format: 'Classes virtuelles intensives (Comité restreint)',
    priceBase: 55000,
    badge: 'Spécial Carrière 💼',
    features: [
      'Simulations de pitchs et d\'entretiens d\'embauche filmées et débriefées',
      'Rédaction de CV professionnel et optimisation de profil LinkedIn bilingue',
      'Vocabulaire sectoriel avancé (Finance, Marketing, Tech, RH)',
      'Négociation et gestion des réunions multiculturelles',
      'Ateliers de leadership charismatique en public en anglais'
    ]
  },
  {
    id: 'beginner',
    title: 'Débutant Absolu (A1 ➔ B1)',
    shortDesc: 'Construisez des bases solides depuis zéro et parlez d\'ici 6 mois sans complexe.',
    longDesc: 'Un programme doux mais rigoureux pour ceux qui pensent n\'avoir "aucun don pour les langues". Nous reprenons toutes les fondations grammaticales et lexicales pas à pas.',
    duration: '6 Mois',
    requiredLevel: 'Aucun prérequis (Débutant complet)',
    format: 'Cours ultra-pédagogiques + Tutorat vocal de soutien',
    priceBase: 15000,
    badge: 'Fondation Initiale 🌱',
    features: [
      'Grammaire simplifiée illustrée avec des exemples de la vie courante en Afrique',
      'Exercices d\'écoute lente et de prononciation assistée par coach',
      'Fiches mémo mobiles visuelles faciles à mémoriser',
      'Sessions d\'échange sans stress réservées exclusivement aux grands débutants',
      'Suivi bienveillant et régulier du rythme par un mentor personnel'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Evy Abondance de l\'Esprit-Saint',
    role: 'Cadre en Ressources Humaines',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    source: 'facebook',
    date: '28 Avril 2025',
    rating: 5,
    content: 'Je suis extrêmement heureuse de participer à cette session. J\'ai appris énormément de conseils pratiques pour améliorer mon anglais professionnel. Un grand merci à toute l\'équipe d\'Ouattish ! Ne changez rien, vous êtes sur la bonne voie...'
  },
  {
    id: 'test-2',
    name: 'Ange Rebecca Koudou',
    role: 'Étudiante en Master de Management',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    source: 'facebook',
    date: '28 Avril 2025',
    rating: 5,
    content: 'Je vous recommande Ouattish les yeux fermés ! Des cours de très haute qualité et des coachs compétents et dynamiques, toujours disponibles pour relancer, corriger et guider notre progression. Merci !'
  },
  {
    id: 'test-3',
    name: 'Debby Nahl',
    role: 'Entrepreneure Digitale',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    source: 'facebook',
    date: '28 Avril 2025',
    rating: 5,
    content: 'Je recommande chaleureusement Ouattish ! Formation très pratique, vivante et professionnelle pour tous les niveaux. C\'est l\'approche immersive dont j\'avais cruellement besoin pour mes appels clients à l\'international.'
  },
  {
    id: 'test-4',
    name: 'Mamadou Diallo',
    role: 'Ingénieur DevOps',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    source: 'direct',
    date: '12 Janvier 2026',
    rating: 5,
    content: 'Passer de A2 à B2 en seulement 6 mois m\'a permis d\'obtenir mon poste actuel dans une multinationale basée en Allemagne. L\'alliance de l\'immersion Telegram et de la rigueur de mon coach Easy a fait toute la différence !'
  }
];

export const PARTNERS: Partner[] = [
  { id: 'adept', name: 'Adept Institute', logo: '🎓' },
  { id: 'leaders', name: 'Leaders Groupes', logo: '🤝' },
  { id: 'uniabidjan', name: 'Uniabidjan', logo: '🏛️' },
  { id: 'spellingbee', name: 'Spelling Bee Côte d\'Ivoire', logo: '🐝' }
];

export const FAQS = [
  {
    q: 'Puis-je payer par Mobile Money ?',
    a: 'Absolument ! C\'est un de nos principaux atouts d\'accessibilité. Nous acceptons Wave, Orange Money, MTN MoMo et Moov Money directement. Vous pouvez également régler par carte bancaire ou PayPal.'
  },
  {
    q: 'Comment fonctionne l\'immersion orale 24h/24 ?',
    a: 'Elle se fait via des salons de discussion audio et texte privés sur Telegram, modérés par nos coachs. À tout moment du jour ou de la nuit, vous pouvez participer à des débats, chanter en anglais, envoyer un mémo vocal pour répondre au défi du jour et recevoir un feedback correctif de votre prononciation sous quelques heures.'
  },
  {
    q: 'Je suis un grand débutant, ce programme est-il adapté pour moi ?',
    a: 'Oui ! Notre programme "Débutant Absolu" est conçu spécifiquement pour repartir de zéro. Les coachs sont extrêmement bienveillants et les séances d\'échange se font sans aucun jugement.'
  },
  {
    q: 'Proposez-vous des préparations au TOEIC, TOEFL et IELTS ?',
    a: 'Oui, notre formule de spécialisation regroupe des modules détaillés, des simulations chronométrées et un mentorat individuel intensif pour chacune de ces certifications afin de vous assurer d\'obtenir le score minimum exigé par les universités ou employeurs.'
  },
  {
    q: 'Où se situe votre siège physique ?',
    a: 'Nos bureaux sont situés en Côte d\'Ivoire, à Bingerville sur le Boulevard François Mitterrand, tout près de la Pharmacie Saint Sylvestre. Vous y êtes toujours les bienvenus sur rendez-vous !'
  },
  {
    q: 'Y a-t-il une garantie de progression ?',
    a: 'Oui, nous nous engageons sur votre progression. Si vous respectez votre assiduité (participation aux cours et devoirs réguliers) et que vous ne progressez pas d\'un demi-niveau CECRL en 6 mois, nous prolongeons votre formation gratuitement.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: 'Choisissez la bonne phrase au présent parfait :',
    options: [
      'I have been working here since two years.',
      'I am working here since two years.',
      'I have worked here for two years.',
      'I work here for two years.'
    ],
    correctIndex: 2,
    explanation: 'On utilise "for" pour exprimer une durée (two years) et "present perfect" pour une action commencée dans le passé et qui continue dans le présent.'
  },
  {
    id: 2,
    text: 'Quelle est la signification correcte de "To look forward to" ?',
    options: [
      'Regarder en arrière avec regret.',
      'Attendre avec impatience quelque chose d\'agréable.',
      'Chercher un mot dans un dictionnaire.',
      'Prendre soin de quelqu\'un.'
    ],
    correctIndex: 1,
    explanation: '"Look forward to" est une expression idiomatique très courante en anglais des affaires, signifiant anticiper de manière positive (ex: "I look forward to hearing from you").'
  },
  {
    id: 3,
    text: 'Complétez : "If she _______ harder, she would have passed her English exam."',
    options: [
      'had studied',
      'studied',
      'has studied',
      'would study'
    ],
    correctIndex: 0,
    explanation: 'Il s\'agit de la structure conditionnelle du 3ème type (passé irréel) : "If + past perfect, would have + participe passé".'
  },
  {
    id: 4,
    text: 'Dans un contexte commercial, que signifie "briefly review the agenda" ?',
    options: [
      'Annuler la réunion du jour.',
      'Rédiger un long rapport d\'activité.',
      'Passer brièvement en revue l\'ordre du jour.',
      'Modifier l\'heure de convocation.'
    ],
    correctIndex: 2,
    explanation: '"The agenda" désigne l\'ordre du jour d\'une réunion, et "review" signifie réviser ou passer en revue.'
  },
  {
    id: 5,
    text: 'Choisissez la préposition correcte : "I am highly interested ______ improving my speaking skills."',
    options: [
      'on',
      'at',
      'in',
      'for'
    ],
    correctIndex: 2,
    explanation: 'L\'adjectif participial "interested" est toujours suivi de la préposition "in" (to be interested in something).'
  },
  {
    id: 6,
    text: 'Comment dit-on "Faire un compromis" ou "Trouver un terrain d\'entente" en anglais des affaires ?',
    options: [
      'To make a battle',
      'To reach a compromise / find a common ground',
      'To build a split',
      'To sign a loss'
    ],
    correctIndex: 1,
    explanation: '"To reach a compromise" ou "find a common ground" sont d\'excellentes expressions professionnelles pour exprimer l\'aboutissement d\'une négociation.'
  },
  {
    id: 7,
    text: 'Complétez : "By this time next year, I ______ my English certification."',
    options: [
      'will holding',
      'will have obtained',
      'have obtained',
      'am going to obtaining'
    ],
    correctIndex: 1,
    explanation: 'On utilise le Futur Antérieur (Future Perfect : will have + participe passé) pour exprimer une action qui sera accomplie à un moment précis du futur.'
  },
  {
    id: 8,
    text: '"Although" exprime quel rapport logique ?',
    options: [
      'Le but / l\'intention',
      'La cause / l\'explication',
      'La concession / l\'opposition',
      'La condition'
    ],
    correctIndex: 2,
    explanation: '"Although" signifie "bien que" ou "quoique". Il sert à exprimer un rapport de concession ou de contraste.'
  },
  {
    id: 9,
    text: 'Identifiez le synonyme professionnel de "postpone" :',
    options: [
      'To cancel',
      'To put off / delay',
      'To advance',
      'To speed up'
    ],
    correctIndex: 1,
    explanation: '"Postpone" et sa version phrasale "to put off" signifient reporter ou différer une échéance à plus tard.'
  },
  {
    id: 10,
    text: 'Quelle est l\'expression correcte pour prendre poliment congé dans un email d\'affaires ?',
    options: [
      'I am out.',
      'Best regards / Sincerely yours,',
      'Bye bye see you next time,',
      'Kiss.'
    ],
    correctIndex: 1,
    explanation: '"Best regards" et "Sincerely yours" sont les formules de politesse standards, professionnelles et sûres pour clore un email formel.'
  }
];

export const MOCK_LMS_LESSONS: LMSLesson[] = [
  // A1-A2 Lessons
  {
    id: 'lms-1',
    title: 'Surmonter sa peur : Se présenter en 2 minutes de manière percutante',
    duration: '12 min',
    level: 'A2',
    category: 'Speaking',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Apprenez la formule magique en 3 étapes pour vous présenter à un étranger en toute assurance sans chercher vos mots.',
    isUnlocked: true
  },
  {
    id: 'lms-2',
    title: 'Les 15 verbes indispensables pour démarrer l\'échange linguistique',
    duration: '18 min',
    level: 'A1',
    category: 'Vocabulary',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Une leçon concentrée sur les verbes à forte valeur ajoutée en anglais. Fini d\'utiliser sans arrêt "do" et "make".',
    isUnlocked: true
  },
  {
    id: 'lms-3',
    title: 'La différence fatale entre le Présent Simple et le Présent Continu',
    duration: '22 min',
    level: 'A2',
    category: 'Grammar',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Ne confondez plus jamais "I work" et "I am working". Exemples animés et quizz intégré pour ancrer la notion.',
    isUnlocked: true
  },
  // B1-B2 Lessons
  {
    id: 'lms-4',
    title: 'Animer une réunion professionnelle et gérer les interruptions poliment',
    duration: '25 min',
    level: 'B2',
    category: 'Business',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Les expressions clés pour prendre la parole, la donner, recadrer les débats et garder la maîtrise du timing.',
    isUnlocked: false
  },
  {
    id: 'lms-5',
    title: 'Vocabulaire des finances, de la croissance et du business ouest-africain',
    duration: '20 min',
    level: 'B1',
    category: 'Vocabulary',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    description: 'Exemples concrets contextualisés pour parler d\'investissement, de chiffre d\'affaires et d\'opportunités régionales.',
    isUnlocked: false
  },
  {
    id: 'lms-6',
    title: 'Redirection de carrière : Réussir son pitch d\'entretien d\'embauche',
    duration: '30 min',
    level: 'B2',
    category: 'Speaking',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    description: 'Comment transformer vos faiblesses en atouts professionnels en anglais face à un recruteur international.',
    isUnlocked: false
  }
];

export const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: '15 expressions d\'anglais des affaires pour impressionner lors de votre prochaine réunion',
    summary: 'Remplacer le mot basique "agree" par "be aligned with" peut changer radicalement la perception de votre leadership. Découvrez notre guide.',
    category: 'Anglais Professionnel',
    readTime: '5 min',
    date: '10 Juin 2026',
    imageUrl: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?w=600&auto=format&fit=crop&q=80',
    content: `En entreprise, posséder le bon jargon est aussi crucial que de maîtriser sa syntaxe. La différence se joue sur des nuances subtiles qui transmettent immédiatement de la crédibilité et du professionnalisme à vos collègues et partenaires internationaux.\n\nVoici 3 expressions prêtes à l'emploi que vous pouvez intégrer dès aujourd'hui dans vos échanges professionnels :\n\n1. **"To be aligned with"** au lieu de *"To agree"*\nExemple : *"I am completely aligned with your vision on this regional expansion."*\nCette tournure montre que vous partagez non seulement l'avis, mais que votre stratégie opérationnelle s'accorde avec celle de votre interlocuteur.\n\n2. **"To touch base"** au lieu de *"To talk briefly"*\nExemple : *"Let's touch base on Thursday to review the financial report."*\nCette formulation moderne fait allusion à se revoir pour faire un point rapide de situation.\n\n3. **"To circle back"** au lieu de *"To discuss this later"*\nExemple : *"That's a very fair point, let me circle back to you after checking with the technical team."*\nUtilisé pour reporter une discussion en garantissant diplomatiquement un retour d'information.`
  },
  {
    id: 'blog-2',
    title: 'Comment réussir le TOEIC en Côte d\'Ivoire : Guide stratégique complet',
    summary: 'Vous prévoyez de postuler à un MBA ou d\'immigrer ? Découvrez comment maximiser votre score avec ou sans séjour à l\'étranger.',
    category: 'Certifications',
    readTime: '8 min',
    date: '04 Juin 2026',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&auto=format&fit=crop&q=80',
    content: `Le TOEIC (Test of English for International Communication) est la certification reine pour évaluer l'aptitude des non-anglophones à travailler en anglais. De nombreuses écoles supérieures d'Abidjan et employeurs en Afrique de l'Ouest exigent un score de plus de 785 points.\n\nVoici notre plan d'attaque secret pour maximiser vos chances de réussite :\n\n- **Comprenez le format à 100% :** C'est un test de vitesse avant tout ! 200 questions à traiter en 2 heures. Ne stagnez jamais sur un doute clinique.\n- **Maximisez l'écoute (Listening) :** Entourez-vous d'anglais au quotidien et habituez votre cerveau aux différents accents (Américain, Britannique, Australien) qui alternent systématiquement dans les enregistrements audios.\n- **Utilisez nos simulateurs exclusifs :** Chez @Ouattish, nous mettons à votre service l'équivalent de 12 examens blancs complets pour affûter votre sens de la gestion du temps.`
  },
  {
    id: 'blog-3',
    title: 'Méthode d\'immersion orale : Pourquoi les cours d\'anglais scolaires ont échoué',
    summary: 'La grammaire théorique n\'aidera jamais votre prononciation. Comprenez pourquoi l\'oreille doit guider le cerveau pour vaincre le blocage.',
    category: 'Pédagogie',
    readTime: '6 min',
    date: '28 Mai 2026',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
    content: `Avez-vous passé 7 ans ou plus à étudier l'anglais à l'école pour finir pétrifié au moment de prononcer de simples phrases face à un touriste anglophone ? Rassurez-vous, vous n'êtes pas un cas isolé.\n\nLa méthode académique traditionnelle enseigne la langue comme une matière scientifique inerte. On vous force à mémoriser des listes de verbes irréguliers et des règles d'exception avant de vous autoriser à former des sons.\n\nLa réalité neuronale est radicalement opposée : un bébé écoute avant de parler, et parle avant d'apprendre à lire. Notre approche immersive recrée artificiellement ce bain de confiance naturel. Telegram devient un terrain de jeu spontané où les corrections vocales interactives et chaleureuses remplacent le stylo rouge anxiogène du maître d'école.`
  }
];
