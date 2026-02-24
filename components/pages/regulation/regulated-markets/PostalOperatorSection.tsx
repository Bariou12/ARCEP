import { PostalOperatorCard } from "./PostalOperatorCard";

export function PostalOperatorSection() {
    const postalOperators = [
        {
            name: "La Société des Postes du Togo (SPT)",
            description: "Est un opérateur privé de réseau mobile et d'internet qui fournit des services 2G, 3G, et 4G. La licence pour l'établissement et l'exploitation de réseaux de communications électroniques mobiles a été renouvelée en 2018."
        },
        {
            name: "DHL International Togo",
            description: "Est un opérateur privé de réseau mobile et d'internet qui fournit des services 2G, 3G, et 4G. La licence pour l'établissement et l'exploitation de réseaux de communications électroniques mobiles a été renouvelée en 2018."
        },
        {
            name: "Pako Agency Ltd (Pako FedEx)",
            description: "est un opérateur privé qui fournit des services d'accès internet via la technologie BLR."
        },
        {
            name: "Top Chrono",
            description: "est un fournisseur d'accès internet (FAI) qui fournit des services d'accès internet basés sur la technologie LTE."
        },
        {
            name: "Afrique Express Holding Company",
            description: "est un fournisseur d'accès internet (FAI) qui fournit des services d'accès à internet basés sur la fibre optique à domicile (FTTH)."
        },
        {
            name: "Bolloré Transport & Logistics",
            description: "est un fournisseur d'accès internet (FAI) qui fournit des services d'accès à internet basés sur la fibre optique à domicile (FTTH)."
        }
    ];

    return (
        <section className="bg-[#D3E9EE] px-4 py-16">
            <div className="container mx-auto">
            <h2 className="text-5xl font-bold text-primary mb-4">Opérateurs Postaux</h2>
            <p className="text-lg text-black mb-10">
                Six (6) opérateurs offrent, entre autres, les services de courrier express national et international, le courrier ordinaire national et international, les services financiers notamment les mandats express internationaux, les chèques postaux et les services de l'épargne. Les sociétés qui partagent le marché des services postaux au Togo sont :
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {postalOperators.map((op, index) => (
                    <PostalOperatorCard key={index} {...op} />
                ))}
            </div>
            </div>
        </section>
    );
}
