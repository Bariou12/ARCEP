interface Sanction {
    id: string;
    company: string;
    violationType: string;
    date: string;
    amount: string;
    description: string;
    icon: React.ReactNode;
}

const SecurityIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path
            d="M25 16.2506C25 22.5006 20.625 25.6256 15.425 27.4381C15.1527 27.5303 14.8569 27.5259 14.5875 27.4256C9.375 25.6256 5 22.5006 5 16.2506V7.50056C5 7.16904 5.1317 6.8511 5.36612 6.61668C5.60054 6.38226 5.91848 6.25056 6.25 6.25056C8.75 6.25056 11.875 4.75056 14.05 2.85056C14.3148 2.62431 14.6517 2.5 15 2.5C15.3483 2.5 15.6852 2.62431 15.95 2.85056C18.1375 4.76306 21.25 6.25056 23.75 6.25056C24.0815 6.25056 24.3995 6.38226 24.6339 6.61668C24.8683 6.8511 25 7.16904 25 7.50056V16.2506Z"
            stroke="#F54900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const AlertIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none">
        <path
            d="M27.117 22.4616L17.1343 4.99175C16.9166 4.60767 16.601 4.2882 16.2195 4.06593C15.8381 3.84367 15.4045 3.72656 14.963 3.72656C14.5216 3.72656 14.088 3.84367 13.7066 4.06593C13.3251 4.2882 13.0095 4.60767 12.7918 4.99175L2.80903 22.4616C2.58901 22.8426 2.47364 23.275 2.47462 23.715C2.47559 24.155 2.59287 24.587 2.81458 24.967C3.03628 25.3471 3.35452 25.6618 3.73704 25.8792C4.11957 26.0966 4.55277 26.2091 4.99276 26.2051H24.9583C25.3961 26.2047 25.8262 26.089 26.2052 25.8698C26.5843 25.6506 26.8989 25.3355 27.1177 24.9562C27.3364 24.5768 27.4515 24.1466 27.4514 23.7088C27.4513 23.2709 27.336 22.8408 27.117 22.4616Z"
            stroke="#00A5D4" strokeWidth="2.49569" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.9746 11.2305V16.2218" stroke="#00A5D4" strokeWidth="2.49569" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path d="M14.9746 21.2129H14.9864" stroke="#00A5D4" strokeWidth="2.49569" strokeLinecap="round"
              strokeLinejoin="round"/>
    </svg>
);

const DocumentIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
            d="M4.99192 18.302C4.55065 18.302 4.12746 18.1267 3.81544 17.8147C3.50342 17.5027 3.32813 17.0795 3.32812 16.6382V3.32786C3.32812 2.88659 3.50342 2.4634 3.81544 2.15138C4.12746 1.83936 4.55065 1.66407 4.99192 1.66407H11.6471C11.9104 1.66364 12.1713 1.71531 12.4145 1.81611C12.6578 1.91691 12.8788 2.06484 13.0646 2.25138L16.0495 5.23623C16.2365 5.42216 16.3849 5.64331 16.486 5.88691C16.5871 6.1305 16.6389 6.39171 16.6385 6.65544V16.6382C16.6385 17.0795 16.4632 17.5027 16.1512 17.8147C15.8391 18.1267 15.4159 18.302 14.9747 18.302H4.99192Z"
            stroke="#FAFAFA" strokeWidth="1.66379" strokeLinecap="round" strokeLinejoin="round"/>
        <path
            d="M11.6445 1.66406V5.82355C11.6445 6.04418 11.7322 6.25577 11.8882 6.41178C12.0442 6.5678 12.2558 6.65544 12.4764 6.65544H16.6359"
            stroke="#FAFAFA" strokeWidth="1.66379" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.31809 7.48633H6.6543" stroke="#FAFAFA" strokeWidth="1.66379" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path d="M13.3095 10.8145H6.6543" stroke="#FAFAFA" strokeWidth="1.66379" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path d="M13.3095 14.1426H6.6543" stroke="#FAFAFA" strokeWidth="1.66379" strokeLinecap="round"
              strokeLinejoin="round"/>
    </svg>
);

const DownloadIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M9.98438 12.4789V2.49609" stroke="#0A0A0A" strokeWidth="1.66379" strokeLinecap="round"
              strokeLinejoin="round"/>
        <path
            d="M17.4702 12.4785V15.8061C17.4702 16.2474 17.2949 16.6706 16.9829 16.9826C16.6709 17.2946 16.2477 17.4699 15.8064 17.4699H4.15989C3.71862 17.4699 3.29543 17.2946 2.98341 16.9826C2.67139 16.6706 2.49609 16.2474 2.49609 15.8061V12.4785"
            stroke="#0A0A0A" strokeWidth="1.66379" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M5.82422 8.31836L9.9837 12.4778L14.1432 8.31836" stroke="#0A0A0A" strokeWidth="1.66379"
              strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const sanctions: Sanction[] = [
    {
        id: "1",
        company: "Togo Cellulaire",
        violationType: "Non-respect réglementaire",
        date: "15 Mars 2024",
        amount: "250 000 000 FCFA",
        description: "Au lendemain d'une audience publique et contradictoire au cours de laquelle l'opérateur Togo Cellulaire a été mis en situation de présenter ses moyens de défenses, le Conseil de direction de l'ARCEP a infligé à Togo Cellulaire, par décision n°2025-006/ARCEP/CD/229 en date du 24 juin 2022, une amende de deux millicent trois cent soixante et neuf millions vingt-cent mille (269118 000) Fcfa, correspondant à 2% de son chiffre d'affaires cerclé de l'exercice 2020 , pour manquements graves à son obligation de disponibilité permanente, continue et régulière des services de communications électroniques mobiles, conformément à l'article 25 de la loi sur les communications électroniques.",
        icon: AlertIcon
    },
    {
        id: "2",
        company: "Moov Africa Togo",
        violationType: "Violation des conditions de licence",
        date: "12 Mars 2024",
        amount: "180 000 000 FCFA",
        description: "Au lendemain d'une audience publique et contradictoire au cours de laquelle l'opérateur Togo Cellulaire a été mis en situation de présenter ses moyens de défenses, le Conseil de direction de l'ARCEP a infligé à Togo Cellulaire, par décision n°2025-006/ARCEP/CD/229 en date du 24 juin 2022, une amende de deux millicent trois cent soixante et neuf millions vingt-cent mille cent cent six (261198 000) Fcfa, correspondant à 2% de son chiffre d'affaires cerclé de l'exercice 2020 , pour manquements graves à son obligation de disponibilité permanente, continue et régulière des services de communications électroniques mobiles, conformément à l'article 25 de la loi sur les communications électroniques.",
        icon: SecurityIcon
    },
    {
        id: "3",
        company: "T-Money",
        violationType: "Non-respect réglementaire",
        date: "08 Mars 2024",
        amount: "95 000 000 FCFA",
        description: "Au lendemain d'une audience publique et contradictoire au cours de laquelle l'opérateur Togo Cellulaire a été mis en situation de présenter ses moyens de défenses, le Conseil de direction de l'ARCEP a infligé à Togo Cellulaire, par décision n°2025-006/ARCEP/CD/229 en date du 24 juin 2022, une amende de deux millicent trois cent soixante et neuf millions vingt-cent mille cent cent six (261198 000) Fcfa, correspondant à 2% de son chiffre d'affaires cerclé de l'exercice 2020 , pour manquements graves à son obligation de disponibilité permanente, continue et régulière des services de communications électroniques mobiles, conformément à l'article 25 de la loi sur les communications électroniques.",
        icon: AlertIcon
    }
];

export default function RecentSanctionsSection() {
    return (
        <section className="py-[150px] bg-[#D6F1F3]">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex items-center justify-center mb-12 gap-5">
                    <h2 className="md:text-3xl text-2xl font-bold text-gray-900">
                        Sanctions récentes
                    </h2>
                    <div className="bg-white px-4 py-2 rounded-full">
                        {sanctions.length} sanctions
                    </div>
                </div>

                <div className="space-y-6">
                    {sanctions.map((sanction) => (
                        <div
                            key={sanction.id}
                            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-4"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-start gap-4">
                                    <div
                                        className="flex items-center justify-center flex-shrink-0"
                                        style={{
                                            width: '59.897px',
                                            height: '59.897px',
                                            padding: '14.975px 14.974px 14.974px 14.975px',
                                            borderRadius: '17.47px',
                                            background: 'rgba(0, 165, 212, 0.20)'
                                        }}>
                                        {sanction.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                                            {sanction.company}
                                        </h3>
                                        <p className="text-sm text-gray-600">
                                            {sanction.violationType}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="text-sm text-gray-600 mb-1">{sanction.date}</p>
                                    <p className="text-lg font-bold">
                                        {sanction.amount}
                                    </p>
                                </div>
                            </div>

                            <p className="text-gray-700 leading-relaxed mb-6">
                                {sanction.description}
                            </p>

                            <div className="flex gap-2">
                                <button
                                    className="inline-flex text-sm items-center justify-center gap-2 text-white bg-primary rounded-lg px-4 py-2"
                                >
                                    {DocumentIcon}
                                    Découvrir la décision
                                </button>
                                <button
                                    className="inline-flex text-sm items-center justify-center gap-2 bg-white border border-gray-200 rounded-lg px-2 py-2"
                                >
                                    {DownloadIcon}
                                    Télécharger le rapport
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
