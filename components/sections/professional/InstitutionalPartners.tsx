'use client'



export default function InstitutionalPartners() {

    const partenaires = [
        {
            id: 1,
            nom: "Smart Africa",
            logo: "/images/partenaires/smart-africa.png",
            alt: "Smart Africa - Connect, Innovate, Transform"
        },
        {
            id: 2,
            nom: "UPAP",
            logo: "/images/partenaires/upap.png",
            alt: "UPAP"
        },
        {
            id: 3,
            nom: "ATU UAT",
            logo: "/images/partenaires/atu-uat.png",
            alt: "ATU UAT"
        },
        {
            id: 4,
            nom: "ARCEP BENIN",
            logo: "/images/partenaires/arcep-benin.png",
            alt: "ARCEP BENIN - Autorité de Régulation des Communications Électroniques et de la Poste"
        },
        {
            id: 5,
            nom: "Fratel",
            logo: "/images/partenaires/fratel.png",
            alt: "Fratel - Réseau francophone de la régulation des télécommunications"
        },
        {
            id: 6,
            nom: "WATRA",
            logo: "/images/partenaires/watra.png",
            alt: "WATRA"
        },
        {
            id: 7,
            nom: "UPU",
            logo: "/images/partenaires/upu.png",
            alt: "UPU"
        },
        {
            id: 8,
            nom: "ARCEP FRANCE",
            logo: "/images/partenaires/arcep-france.png",
            alt: "ARCEP France"
        }
    ];
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-16 ">
                    <div className="container mx-auto px-4 md:px-8">
                        {/* White container with rounded corners */}
                        <div
                            className="bg-white py-8 md:py-12"
                        >
                            {/* Grid of partners */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                                {partenaires.map((partenaire) => (
                                    <div
                                        key={partenaire.id}
                                        className="flex flex-col items-center justify-center text-center group mb-4"
                                    >
                                        {/* Logo container */}
                                        <div
                                            className="w-full h-32 flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={partenaire.logo}
                                                alt={partenaire.alt}
                                                className="max-w-full max-h-full object-contain grayscale hover:grayscale-10 transition-all duration-300"
                                                // style={{ mixBlendMode: 'luminosity' }}
                                                onError={(e) => {
                                                    // Fallback si l'image n'existe pas
                                                    const target = e.target as HTMLImageElement;
                                                    target.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="150" height="100"><rect width="150" height="100" fill="%23E5E7EB"/><text x="50%" y="50%" font-family="Arial" font-size="12" fill="%236B7280" text-anchor="middle" dominant-baseline="middle">Logo</text></svg>';
                                                }}
                                            />
                                        </div>

                                        {/* Partner name */}
                                        <h3 className="text-sm md:text-base font-medium text-[#717171]">
                                            {partenaire.nom}
                                        </h3>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex items-start justify-start flex-col max-w-xl">
                        <h2 className="text-4xl md:text-5xl font-semibold text-primary mt-16 mb-4">Partenaires institutionnels</h2>
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            Découvrez les institutions nationales, régionales et internationales qui accompagnent l'ARCEP dans la régulation et le développement du secteur numérique. Ces partenariats renforcent l'expertise, soutiennent les projets clés et contribuent à un écosystème plus performant.
                        </p>
                        <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors cursor-pointer">
                            Voir tous nos partenaires
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}
