export interface Formation {
  id: number;
  nom: string;
  description: string;
  cours: string[];
  etapes: string[];
  competences: string[];
}

export const formations: Formation[] = [
  {
    id: 1,
    nom: "Testeur Logiciel",
    description: "Formation complète pour apprendre à tester des logiciels manuellement et automatiquement.",
    cours: [
      "Introduction aux tests logiciels",
      "Techniques de test manuel",
      "Automatisation avec Selenium",
      "Rapports et documentation des tests"
    ],
    etapes: [
      "Suivre les modules de formation",
      "Compléter les exercices pratiques",
      "Réaliser un projet de test logiciel"
    ],
    competences: [
      "Rédaction de plans de test",
      "Exécution de cas de test",
      "Automatisation des tests",
      "Analyse et communication des résultats"
    ]
  },
  {
    id: 2,
    nom: "Intelligence Artificielle",
    description: "Apprendre les bases et les techniques avancées de l’IA et du Machine Learning.",
    cours: [
      "Introduction à l’IA",
      "Bases du Machine Learning",
      "Apprentissage supervisé et non supervisé",
      "Réseaux de neurones et Deep Learning"
    ],
    etapes: [
      "Suivre les cours théoriques",
      "Compléter des notebooks Python",
      "Réaliser un mini-projet IA"
    ],
    competences: [
      "Utilisation de bibliothèques ML (TensorFlow, Scikit-Learn)",
      "Création et entraînement de modèles",
      "Analyse et interprétation des résultats"
    ]
  },
  {
    id: 3,
    nom: "Développeur Wordpress",
    description: "Apprendre à créer, configurer et personnaliser des sites web avec WordPress.",
    cours: [
      "Introduction à WordPress",
      "Gestion des thèmes et plugins",
      "Personnalisation avec CSS et PHP",
      "Mise en ligne et sécurité"
    ],
    etapes: [
      "Installer et configurer un site WordPress",
      "Apprendre à gérer le contenu",
      "Créer un site personnalisé complet"
    ],
    competences: [
      "Création de sites WordPress",
      "Gestion de plugins et thèmes",
      "Optimisation de sites web",
      "Notions de sécurité web"
    ]
  },
  {
    id: 4,
    nom: "Développeur React",
    description: "Maîtriser le développement d’applications web modernes avec React.",
    cours: [
      "Introduction à React",
      "JSX et composants",
      "Gestion d’état avec Hooks",
      "Intégration avec une API REST"
    ],
    etapes: [
      "Créer des composants React",
      "Apprendre à gérer l’état",
      "Construire une application complète"
    ],
    competences: [
      "Développement en React",
      "Utilisation des Hooks",
      "Connexion avec une API",
      "Bonnes pratiques de développement"
    ]
  },
  {
    id: 5,
    nom: "Développeur Angular",
    description: "Développer des applications web robustes et maintenables avec Angular.",
    cours: [
      "Introduction à Angular",
      "TypeScript avancé",
      "Routing et formulaires",
      "Services et consommation d’API"
    ],
    etapes: [
      "Apprendre les bases d’Angular",
      "Développer des composants et formulaires",
      "Créer une application finale complète"
    ],
    competences: [
      "Développement Angular",
      "Création de composants",
      "Gestion du routing et des formulaires",
      "Connexion à une API REST"
    ]
  }
];
