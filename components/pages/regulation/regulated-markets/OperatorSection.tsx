import { OperatorCard } from "./OperatorCard";

export function OperatorSection() {
    const operators = [
        {
            logo: "/images/yas.png",
            name: "TOGOCOM",
            description: "fusion de Togo Telecom et Togo Cellulaire. L'entreprise est détenue par l'État togolais et Agou Holding à 49% et 51%. Elle offre des services de téléphonie fixe, mobile et internet (2G, 3G, 4G, 5G)."
        },
        {
            logo: "/images/moov.png",
            name: "MOOV AFRICA TOGO",
            description: "Est un opérateur privé de réseau mobile et d'internet qui fournit des services 2G, 3G, et 4G. La licence pour l'établissement et l'exploitation de réseaux de communications électroniques mobiles a été renouvelée en 2018."
        },
        {
            logo: "/images/act1.jpg", // Using a placeholder or existing image
            name: "CAFE INFORMATIQUE & TELECOMMUNICATIONS",
            description: "Est un opérateur privé qui fournit des services d'accès internet via la technologie BLR."
        },
        {
            logo: "/images/act2.png",
            name: "GROUPE VIVENDI AFRICA TOGO (GVA TOGO)",
            description: "est un fournisseur d'accès internet (FAI) qui fournit des services d'accès à internet basés sur la fibre optique à domicile (FTTH)."
        },
        {
            logo: "/images/moov.png", // Placeholder
            name: "TEOLIS S.A.",
            description: "est un fournisseur d'accès internet (FAI) qui fournit des services d'accès internet basés sur la technologie LTE."
        }
    ];

    return (
        <section className="bg-[#D6F1F3] px-4 py-16 ">
        <div className="container mx-auto ">
            <h2 className="text-4xl font-bold text-primary mb-4">Opérateurs de Télécommunications</h2>
            <p className="text-lg text-tertiary mb-10">
                Le marché des communications électroniques est essentiellement animé par cinq (5) opérateurs :
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {operators.map((op, index) => (
                    <OperatorCard key={index} {...op} />
                ))}
            </div>
            
        </div>
        </section>
    );
}
