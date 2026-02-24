
// --- Authorized Operators Section ---
export function AuthorizedOperators() {
    const operators = [
        { name: 'Togo Poste', type: 'Service universel postal', licence: 'LIC-POST-001', validity: '2020-2030', status: 'Actif' },
        { name: 'DHL Togo', type: 'Courrier express international', licence: 'LIC-POST-002', validity: '2021-2031', status: 'Actif' },
        { name: 'FedEx Togo', type: 'Messagerie express', licence: 'LIC-POST-003', validity: '2022-2032', status: 'Actif' },
        { name: 'UPS Togo', type: 'Logistique et colis', licence: 'LIC-POST-004', validity: '2021-2031', status: 'Actif' },
        { name: 'Chronopost Togo', type: 'Courrier rapide', licence: 'LIC-POST-005', validity: '2023-2033', status: 'Actif' },
        { name: 'Swift Express', type: 'Distribution locale', licence: 'LIC-POST-006', validity: '2022-2027', status: 'Actif' },
        { name: 'Africa Logistics', type: 'Logistique et distribution', licence: 'LIC-POST-007', validity: '2023-2028', status: 'Actif' },
        { name: 'Togo Express Services', type: 'Messagerie nationale', licence: 'LIC-POST-008', validity: '2021-2026', status: 'Actif' }
    ]

    return (
        <section id="operateurs-autorises" className="py-20 bg-gray-50">
            <div className="container mx-auto px-4">
                <h2 className="text-5xl font-bold text-[#00667E] mb-4">Opérateurs autorisés</h2>
                <p className="text-2xl mb-4">Liste officielle des opérateurs postaux autorisés par l'ARCEP à exercer au Togo.</p>
                
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left border-collapse bg-white">
                        <thead>
                            <tr className="bg-[#00667E] text-white">
                                <th className="p-4 font-semibold text-sm">Nom de l'opérateur</th>
                                <th className="p-4 font-semibold text-sm">Type de service</th>
                                <th className="p-4 font-semibold text-sm">Licence</th>
                                <th className="p-4 font-semibold text-sm">Validité</th>
                                <th className="p-4 font-semibold text-sm">Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            {operators.map((op, index) => (
                                <tr key={index} className="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="p-4 text-sm font-bold text-gray-900">{op.name}</td>
                                    <td className="p-4 text-sm text-gray-600">{op.type}</td>
                                    <td className="p-4 font-mono"> <span className=" text-sm text-primary bg-[#F3F4F6] p-2 rounded ">{op.licence}</span></td>
                                    <td className="p-4 text-sm text-gray-500">{op.validity}</td>
                                    <td className="p-4">
                                        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase">
                                            {op.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}