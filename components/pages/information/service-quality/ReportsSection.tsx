interface Report {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
}

const reports: Report[] = [
    {
        id: "1",
        title: "Rapport Q4 2024",
        subtitle: "Qualité des services - Trimestre 4",
        icon: "📊"
    },
    {
        id: "2",
        title: "Rapport Q3 2024",
        subtitle: "Qualité des services - Trimestre 3",
        icon: "📊"
    },
    {
        id: "3",
        title: "Rapport Annuel 2023",
        subtitle: "Bilan complet - Service 2023",
        icon: "📊"
    },
    {
        id: "4",
        title: "Méthodologie 2024",
        subtitle: "Guide méthodologique QoS",
        icon: "📊"
    }
];

export default function ReportsSection() {
    return (
        <section className="py-[100px] bg-white px-4">
            <div className="container mx-auto max-w-6xl">
                <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
                    Rapports à Télécharger
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {reports.map((report) => (
                        <div
                            key={report.id}
                            className="bg-[#D6F1F3] rounded-lg p-6 flex items-center justify-between group"
                        >
                            <div className="flex items-center gap-4">
                                <div className="text-4xl">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"
                                         fill="none">
                                        <path d="M21.333 9.33398H29.333V17.334" stroke="#FF7300" strokeWidth="2.66667"
                                              strokeLinecap="round" strokeLinejoin="round"/>
                                        <path d="M29.3337 9.33398L18.0003 20.6673L11.3337 14.0007L2.66699 22.6673"
                                              stroke="#FF7300" strokeWidth="2.66667" strokeLinecap="round"
                                              strokeLinejoin="round"/>
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold mb-2" style={{
                                        color: "#0B0B0B",
                                        fontSize: '18px',
                                    }}>
                                        {report.title}
                                    </h3>
                                    <p style={{
                                        fontFamily: "Karla",
                                        color: "#00667E",
                                        fontSize: '18px',
                                    }}>
                                        {report.subtitle}</p>
                                </div>
                            </div>
                            <button
                                className="w-10 h-10 bg-[#00667E] text-white rounded-lg flex items-center justify-center hover:bg-primary-700 transition-colors duration-200 group-hover:scale-110 transform">
                                <svg
                                    className="w-5 h-5"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                                    />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
