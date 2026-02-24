import { Card } from "@/components/ui/card"
import { Download, FileText } from "lucide-react"

// --- Sector Reports Section ---
export function SectorReports() {
    const reports = [
        {
            title: 'Rapport Annuel du Secteur Postal 2023',
            desc: 'Analyse complète des activités postales au Togo',
            date: 'Janvier 2024',
            pages: '156 pages',
            type: 'Rapport'
        },
        {
            title: 'Étude de Marché - Services Postaux',
            desc: 'Analyse du marché et perspectives de développement',
            date: 'Novembre 2023',
            pages: '56 pages',
            type: 'Étude'
        },
        {
            title: 'Statistiques Trimestrielles Q4 2023',
            desc: 'Données statistiques du quatrième trimestre 2023',
            date: 'Janvier 2024',
            pages: '24 pages',
            type: 'Statistiques'
        }
    ]

    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#00667E] mb-4">Rapports Sectoriels</h2>
                <p className="text-gray-600 mb-12">Consultez les derniers rapports et études sur le secteur postal.</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reports.map((report, index) => (
                        <Card key={index} className="p-8 flex flex-col hover:shadow-lg transition-shadow">
                            <div className="bg-[#FF7300] w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                                <FileText className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{report.title}</h3>
                            <p className="text-sm text-gray-500 mb-6 flex-1">{report.desc}</p>
                            <div className="flex items-center gap-4 text-[10px] font-bold text-gray-400 mb-8 border-t border-gray-100 pt-4 uppercase tracking-wider">
                                <span className="bg-primary/10 text-primary px-2 py-0.5 rounded">{report.type}</span>
                                <span>{report.date}</span>
                                <span>{report.pages}</span>
                            </div>
                            <button className="w-full bg-primary text-white py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#005569] transition-all">
                                <Download className="w-4 h-4" />
                                Télécharger le rapport
                            </button>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
