export interface Resource {
  id: number;
  slug: string;
  title: string;
  description: string;
  imageBg: string;
  image: string;
  tabId?: string;
  how?: Array<{
    title: string;
    description: string;
  }>;
}

export interface ResourceDetailData extends Resource {
  tabId: string;
}

export const resources: Resource[] = [
  {
    id: 1,
    slug: 'simulateur-tarifaire',
    title: 'Simulateur tarifaire',
    description: 'Simulez vos coûts, mesurez la performance de votre connexion, consultez la couverture mobile et accédez facilement à nos services numériques.',
    imageBg: 'bg-[#FFCECE]',
    image: '/images/bceao.png',
    tabId: 'simulateur',
    how:[
      {
        title:"Choisissez Votre Objectif de Simulation",
        description:"Le simulateur est conçu pour comparer différentes catégories de services. Pour commencer, vous devez d'abord déterminer quel type de service vous souhaitez évaluer"
      },
      {
        title:"Définissez Votre Profil d'Utilisation",
        description:"Pour obtenir les résultats les plus pertinents, l'outil vous demandera de préciser votre mode de consommation. Vous avez le choix entre deux approches :- Simulation de Choix de Gamme : Idéal si vous savez déjà quel niveau de services vous recherchez (ex: petit budget, illimité, data intensive). L'outil vous montrera les offres correspondantes.- Simulation Budget : Parfait si vous avez un montant maximum à ne pas dépasser. L'outil vous présentera les forfaits qui rentrent dans votre enveloppe budgétaire."
      },
      {
        title:"Spécifiez Votre Environnement Technique",
        description:"Parce que les offres Internet fixe dépendent fortement de votre lieu de résidence, vous serez guidé pour fournir des détails sur votre zone et vos attentes :"
      },
      {
        title:"Consultez et Agissez sur les Résultats",
        description:"Une fois que vous avez entré toutes les informations, le simulateur vous présente un tableau comparatif clair et impartial. Ce que vous verrez : Les offres des différents opérateurs, triées selon vos critères, avec le coût détaillé, les services inclus et les conditions. Vous aurez toutes les données en main pour prendre une décision éclairée en toute autonomie. Action : Un lien direct vers l'offre de l'opérateur concerné sera disponible pour finaliser votre démarche."
      }
    ]
  },
  {
    id: 2,
    slug: 'myperf',
    title: 'MyPerf',
    description: 'Simulez vos coûts, mesurez la performance de votre connexion, consultez la couverture mobile et accédez facilement à nos services numériques.',
    imageBg: 'bg-[#DFE6FC]',
    image: '/images/qr.png',
    tabId: 'myperf',
  },
  {
    id: 3,
    slug: 'services-en-ligne',
    title: 'Services en ligne',
    description: 'Simulez vos coûts, mesurez la performance de votre connexion, consultez la couverture mobile et accédez facilement à nos services numériques.',
    imageBg: 'bg-[#C8E8FA]',
    image: '/images/qr.png',
    tabId: 'services',
  },
  {
    id: 4,
    slug: 'couverture-reseau-mobile',
    title: 'Couverture réseau mob.',
    description: 'Simulez vos coûts, mesurez la performance de votre connexion, consultez la couverture mobile et accédez facilement à nos services numériques.',
    imageBg: 'bg-[#CEF3CC]',
    image: '/images/bceao.png',
    tabId: 'couverture',
  },
];

