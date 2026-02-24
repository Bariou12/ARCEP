export interface Member {
    id: string;
    slug: string;
    nom: string;
    poste: string;
    image: string;
    bio: string;
    vision?: string;
    missions?: string[];
    section: "Comité de Direction" | "Direction Générale";
    stats?: {
        dateNomination: string;
        expertise: string;
        experience: string;
        enjeu: string;
    };
    strategicResponsibilities?: {
        title: string;
        description: string;
    }[];
    quote?: {
        text: string;
        author?: string;
        role?: string;
    };
}

export const MEMBRES_DATA: Member[] = [
    {
        id: "djahlin-broohm",
        slug: "djahlin-broohm",
        nom: "Djahlin BROOHM",
        poste: "Président du Comité de Direction",
        image: "/images/organigramme/djahlin.png",
        section: "Comité de Direction",
        bio: "M. Djahlin BROOHM préside le Comité de Direction de l'ARCEP depuis sa nomination en 2020. Sous son impulsion, l'institution s'est engagée dans une profonde transformation de la régulation des communications électroniques au Togo.",
        vision: "M. Djahlin BROOHM préside le Comité de Direction de l'ARCEP depuis Janvier 2023. Son leadership est marqué par une vision stratégique axée sur l'innovation et l'excellence, visant à transformer durablement le secteur des communications électroniques au Togo.\n\nFort d'un parcours d'excellence dans les domaines juridiques et institutionnels, il apporte une expertise de haut niveau en régulation sectorielle, en gouvernance d'entreprise et en pilotage administratif des instances de régulation.",
        stats: {
            dateNomination: "Janvier 2023",
            expertise: "Régulation & Droit",
            experience: "+ 20 ans",
            enjeu: "Inclusion numérique"
        },
        strategicResponsibilities: [
            {
                title: "Impulsion stratégique",
                description: "Définit les orientations stratégiques de l'ARCEP et veille à ce qu'elles s'alignent sur les objectifs de développement du secteur."
            },
            {
                title: "Régulation & conformité",
                description: "S'assure que le cadre réglementaire est respecté par tous les acteurs, garantissant une concurrence saine et équitable."
            },
            {
                title: "Innovation & Digitalisation",
                description: "Promut le déploiement de nouvelles technologies et l'élargissement de l'accès aux services numériques sur l'ensemble du territoire."
            }
        ],
        quote: {
            text: "La régulation n'est pas une contrainte imposée au marché — elle en est le fondement. Notre rôle est de garantir que chaque citoyen togolais puisse bénéficier d'un accès équitable, sécurisé et abordable aux services numériques qui façonnent l'avenir.",
            author: "Djahlin BROOHM",
            role: "Président du Comité de Direction"
        },
        missions: [
            "aux évolutions technologiques,",
            "à l’essor du haut débit",
            "à la croissance du mobile et",
            "aux nouveaux enjeux liés à la cybersécurité",
            "aux données et aux services numériques."
        ]
    },
    {
        id: "messan-awoh-dedji",
        slug: "messan-awoh-dedji",
        nom: "Messan Awoh DEDJI",
        poste: "Commissaire divisionnaire, Haut fonctionnaire de Police",
        image: "/images/organigramme/menssan.jpg",
        section: "Comité de Direction",
        bio: "M. Messan Awoh DEDJI apporte son expertise en tant que membre du Comité de Direction, veillant au respect des cadres réglementaires et sécuritaires dans le secteur des communications.",
        missions: [
            "Contribution à l'orientation stratégique",
            "Veille à l'application des réglementations",
            "Expertise en sécurité des systèmes"
        ]
    },
    {
        id: "kadiri-ouro-agoro",
        slug: "kadiri-ouro-agoro",
        nom: "Kadiri OURO-AGORO",
        poste: "Officier Supérieur des Forces Armées Togolaises (FAT)",
        image: "/images/organigramme/kadiri.jpg",
        section: "Comité de Direction",
        bio: "M. Kadiri OURO-AGORO, membre du Comité de Direction, participe activement à la définition des politiques de régulation et à la surveillance du marché numérique.",
        missions: [
            "Surveillance du marché des communications",
            "Participation aux décisions collégiales",
            "Appui stratégique à l'institution"
        ]
    },
    {
        id: "michel-yaovi-galley",
        slug: "michel-yaovi-galley",
        nom: "Michel Yaovi GALLEY",
        poste: "Directeur Général",
        image: "/images/organigramme/michel.jpg",
        section: "Direction Générale",
        bio: "M. Michel Yaovi GALLEY, Ingénieur Civil en Electronique et Télécommunications, assure la Direction Générale de l'ARCEP depuis octobre 2020.",
        stats: {
            dateNomination: "Octobre 2020",
            expertise: "Télécommunications",
            experience: "+ 15 ans",
            enjeu: "Régulation par la donnée"
        }
    },
    {
        id: "col-kossi-sogoyou",
        slug: "col-kossi-sogoyou",
        nom: "Col. Kossi SOGOYOU",
        poste: "Membre du Comité de Direction",
        image: "/images/organigramme/cossi.jpg",
        section: "Comité de Direction",
        bio: "Le Col. Kossi SOGOYOU est membre du Comité de Direction de l'ARCEP.",
        stats: {
            dateNomination: "2020",
            expertise: "Sécurité & Réseaux",
            experience: "+ 25 ans",
            enjeu: "Cybersécurité"
        }
    },
    {
        id: "yaou-h-tcheyi",
        slug: "yaou-h-tcheyi",
        nom: "Yaou H. TCHEYI",
        poste: "Membre du Comité de Direction",
        image: "/images/organigramme/yaou.jpg",
        section: "Comité de Direction",
        bio: "M. Yaou H. TCHEYI est membre du Comité de Direction de l'ARCEP.",
        stats: {
            dateNomination: "2020",
            expertise: "Économie & Finance",
            experience: "+ 20 ans",
            enjeu: "Économie numérique"
        }
    },
    {
        id: "messan-a-dedji",
        slug: "messan-a-dedji",
        nom: "Messan A. DEDJI",
        poste: "Membre du Comité de Direction",
        image: "/images/organigramme/menssan.jpg",
        section: "Comité de Direction",
        bio: "M. Messan A. DEDJI est membre du Comité de Direction de l'ARCEP.",
        stats: {
            dateNomination: "2020",
            expertise: "Droit & Régulation",
            experience: "+ 20 ans",
            enjeu: "Protection des consommateurs"
        }
    },
    {
        id: "kodjo-beheton",
        slug: "kodjo-beheton",
        nom: "Kodjo BEHETON",
        poste: "Membre du Comité de Direction",
        image: "/images/organigramme/menssan.jpg",
        section: "Comité de Direction",
        bio: "M. Kodjo BEHETON est membre du Comité de Direction de l'ARCEP.",
        stats: {
            dateNomination: "2020",
            expertise: "Management",
            experience: "+ 15 ans",
            enjeu: "Innovation"
        }
    },
    {
        id: "firmin-kossi-kassegne",
        slug: "firmin-kossi-kassegne",
        nom: "Firmin Kossi KASSEGNE",
        poste: "Directeur Administratif et Financier (DAF)",
        image: "/images/organigramme/firmin.jpg",
        section: "Direction Générale",
        bio: "M. Firmin Kossi KASSEGNE supervise la gestion administrative et financière de l'ARCEP, garantissant l'efficience opérationnelle et la transparence des ressources de l'institution.",
        missions: [
            "Gestion des ressources financières",
            "Administration du personnel et des services",
            "Optimisation de la performance opérationnelle"
        ]
    },
    {
        id: "amah-vinyo-capo",
        slug: "amah-vinyo-capo",
        nom: "Amah Vinyo CAPO",
        poste: "Directeur Marchés et Régulation par la Donnée (DMRD)",
        image: "/images/organigramme/amah.jpg",
        section: "Direction Générale",
        bio: "M. Amah Vinyo CAPO dirige la régulation par la donnée, une approche moderne visant à accroître la transparence du marché et à protéger les intérêts des consommateurs par l'analyse factuelle.",
        missions: [
            "Analyse des marchés et indicateurs",
            "Régulation basée sur les données",
            "Protection des droits des consommateurs"
        ]
    },
    {
        id: "kwasi-mensah-ewomvo-aidam",
        slug: "kwasi-mensah-ewomvo-aidam",
        nom: "Kwasi Mensah Ewomvo AÏDAM",
        poste: "Directeur Digitalisation et Systèmes d’Information (DDSI)",
        image: "/images/organigramme/kwassi.jpg",
        section: "Direction Générale",
        bio: "M. Kwasi Mensah Ewomvo AÏDAM est responsable de la transformation digitale interne et de la performance des systèmes d'information de l'ARCEP.",
        missions: [
            "Digitalisation des processus",
            "Gestion des systèmes d'information",
            "Innovation technologique interne"
        ]
    },
    {
        id: "yao-ronald-martial-dhossa",
        slug: "yao-ronald-martial-dhossa",
        nom: "Yao Ronald Martial DHOSSA",
        poste: "Directeur du Spectre Radiofréquences (DSR)",
        image: "/images/organigramme/yaou.jpg",
        section: "Direction Générale",
        bio: "M. Yao Ronald Martial DHOSSA assure la gestion et le contrôle du spectre radioélectrique, ressource rare et stratégique pour le développement des services mobiles et du haut débit.",
        missions: [
            "Gestion des fréquences radioélectriques",
            "Contrôle de l'occupation du spectre",
            "Planification des ressources spectrales"
        ]
    },
    {
        id: "cossi-sogoyou",
        slug: "cossi-sogoyou",
        nom: "Cossi Sogoyou",
        poste: "Directeur du Spectre Radiofréquences (DSR)",
        image: "/images/organigramme/cossi.jpg",
        section: "Direction Générale",
        bio: "M. Cossi Sogoyou est responsable de la gestion et du contrôle du spectre radioélectrique, ressource rare et stratégique pour le développement des services mobiles et du haut débit.",
        missions: [
            "Gestion des fréquences radioélectriques",
            "Contrôle de l'occupation du spectre",
            "Planification des ressources spectrales"
        ]
    }
];
