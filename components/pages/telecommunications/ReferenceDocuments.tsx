import { Card } from '@/components/ui/card'
import NotesIcon from '@/public/icons/NotesIcon'
import { Download } from 'lucide-react'
import React from 'react'

// --- Reference Documents Section ---
export function ReferenceDocuments() {
    const documents = [
        { title: 'Code des Communications Électroniques_2024', format: 'PDF - 2.5 MB' },
        { title: 'Cahier des Charges Type - Licence I_2024', format: 'DOCX - 150 KB' },
        { title: 'Grille Tarifaire des Redevances_2024', format: 'PDF - 1.8 MB' },
        { title: 'Normes Techniques de Qualité_2024', format: 'PDF - 1.6 MB' }
    ]

    return (
        <section id="documents-reference" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-[#00667E] mb-12">Documents de Référence</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {documents.map((doc, index) => (
                        <Card key={index} className="p-6 flex flex-col items-center text-center">
                            <div className="bg-[#FF7300] p-4 rounded-lg mb-4">
                                <NotesIcon />
                            </div>
                            <h3 className="text-sm font-bold text-gray-900 mb-2 min-h-[40px]">{doc.title}</h3>
                            <p className="text-xs text-gray-500 mb-6">{doc.format}</p>
                            <button className="mt-auto w-full bg-[#00667E] text-white py-2 rounded-md text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#005569] transition-colors">
                                <Download className="w-4 h-4" />
                                Télécharger
                            </button>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
