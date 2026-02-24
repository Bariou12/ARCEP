"use client"

import Container from '@/components/ui/Container'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { DocumentCard } from '@/components/ui/DocumentCard'
import { Pagination } from '@/components/ui/Pagination'

const mockDocuments = [
  {
    id: 1,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
   category: "laws",
    downloads: "1956"
  },
  {
    id: 2,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
   category: "laws",
    downloads: "1956"
  },
  {
    id: 3,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
   category: "orders",
    downloads: "1956"
  },
  {
    id: 4,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
   category: "laws",
    downloads: "1956"
  },
  {
    id: 5,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
    category: "orders",
    downloads: "1956"
  },
  {
    id: 6,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
    category: "laws",
    downloads: "1956"
  },
  {
    id: 7,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
    category: "laws",
    downloads: "1956"
  },
  {
    id: 8,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
    category: "decrees",
    downloads: "1956"
  },
  {
    id: 9,
    title: "Loi n°2023-012 du 19 juillet 2023 de 2023 portant modification de la loi n°2017-007 du 22 juin 2017 relative aux transactions électroniques",
    date: "02/07/2025",
    category: "decrees",
    downloads: "1956"
  }
]

export default function RegulatoryFrameworkPage() {
  const categories = [
    { value: 'all', label: 'Tous' },
    { value: 'laws', label: 'Lois' },
    { value: 'decrees', label: 'Décrets' },
    { value: 'orders', label: 'Arrêtés' },
    { value: 'decisions', label: 'Décisions' },
  ]

  return (

      <section className="py-16 bg-white">
        <Container>
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-white border border-gray-100 shadow-sm h-14 p-1 rounded-lg w-full max-w-4xl justify-between flex">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat.value}
                    value={cat.value}
                    className="flex-1 rounded-md text-base font-medium transition-all data-[state=active]:bg-[#00667E] data-[state=active]:text-white text-[#00667E] hover:bg-gray-50 h-full"
                  >
                    {cat.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {categories.map((cat) => (
              <TabsContent key={cat.value} value={cat.value} className="space-y-4">
                {cat.value === 'all' ? (
                  mockDocuments.map((doc) => (
                    <DocumentCard
                      key={doc.id}
                      title={doc.title}
                      date={doc.date}
                      downloads={doc.downloads}
                    />
                  ))
                ) : (
                  (() => {
                    const filteredDocs = mockDocuments.filter(doc => doc.category === cat.value);
                    return filteredDocs.length > 0 ? (
                      filteredDocs.map((doc) => (
                        <DocumentCard
                          key={doc.id}
                          title={doc.title}
                          date={doc.date}
                          downloads={doc.downloads}
                        />
                      ))
                    ) : (
                      <div className="py-12 text-center text-gray-500 italic">
                        Aucun document trouvé pour la catégorie "{cat.label}".
                      </div>
                    );
                  })()
                )}
              </TabsContent>
            ))}
          </Tabs>

          <Pagination currentPage={1} totalPages={10} className="mt-12" />
        </Container>
      </section>
  )
}
