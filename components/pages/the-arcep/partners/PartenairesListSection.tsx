"use client";

export default function PartenairesListSection() {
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
        <section className="py-12 md:py-20" style={{backgroundColor: '#F2F2F2'}}>
            <div className="container mx-auto px-4 md:px-8">
                {/* White container with rounded corners */}
                <div
                    className="bg-white p-8 md:p-12"
                    style={{borderRadius: '32px'}}
                >
                    {/* Grid of partners */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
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
                                        className="max-w-full max-h-full object-contain"
                                        style={{mixBlendMode: 'luminosity'}}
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
        </section>
    );
}
