import { Card } from "@/components/ui/card"
import { Globe, Phone, Radio, Server, Smartphone, Wifi } from "lucide-react"

// --- Regulated Services Section ---
export function RegulatedServices() {
    const services = [
        {
            title: 'Services mobiles',
            desc: 'Services de téléphonie mobile 2G, 3G, 4G et 5G',
            tags: ['Voix mobile', 'SMS/MMS', 'Internet mobile', 'Roaming'],
            icon: <Smartphone className="w-6 h-6 text-white" />
        },
        {
            title: 'Services fixes',
            desc: 'Services de téléphonie fixe et accès aux lignes',
            tags: ['Téléphonie fixe', 'ADSL', 'Fibre optique', 'Lignes louées'],
            icon: <Phone className="w-6 h-6 text-white" />
        },
        {
            title: 'Internet haut débit',
            desc: 'Fourniture d\'accès internet fixe et sans fil',
            tags: ['FTTH/FTTX', 'WiMax', 'LTE fixe', 'Câble'],
            icon: <Wifi className="w-6 h-6 text-white" />
        },
        {
            title: 'Services VSAT',
            desc: 'Communications par satellite',
            tags: ['Internet satellite', 'VSAT entreprise', 'Liaisons distantes', 'Télémédecine'],
            icon: <Globe className="w-6 h-6 text-white" />
        },
        {
            title: 'Services à valeur ajoutée',
            desc: 'Services premium et contenus numériques',
            tags: ['SMS+', 'Numéros courts', 'Mobile money', 'USSD'],
            icon: <Radio className="w-6 h-6 text-white" />
        },
        {
            title: 'Infrastructures passives',
            desc: 'Exploitation de tours et infrastructures',
            tags: ['Tours de télécoms', 'Pylônes', 'Sites d\'antennes', 'Fibre noire'],
            icon: <Server className="w-6 h-6 text-white" />
        }
    ]

    return (
        <section id="types-services-regules" className="py-20 bg-[#E8F8F9]">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#00667E] mb-12">Services Régulés</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="p-6 border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-[#00667E] p-3 rounded-lg">
                                    {service.icon}
                                </div>
                                <h3 className="font-bold text-gray-900">{service.title}</h3>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{service.desc}</p>
                            <div className="flex flex-wrap gap-2">
                                {service.tags.map((tag, idx) => (
                                    <span key={idx} className="bg-gray-50 text-[10px] text-gray-600 px-2 py-1 rounded border border-gray-100">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
