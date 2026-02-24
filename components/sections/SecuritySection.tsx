import Container from '@/components/ui/Container'
import SectionTitle from '@/components/shared/SectionTitle'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function SecuritySection() {
  const articles = [
    {
      id: 1,
      title: 'Comment protéger vos données personnelles en ligne',
      excerpt: 'Conseils pratiques pour sécuriser vos informations sur internet',
      category: 'Sécurité',
      image: '🔒',
      date: '10 Mars 2024'
    },
    {
      id: 2,
      title: 'Reconnaître et éviter les arnaques téléphoniques',
      excerpt: 'Les techniques courantes utilisées par les fraudeurs',
      category: 'Prévention',
      image: '⚠️',
      date: '8 Mars 2024'
    },
    {
      id: 3,
      title: 'Vos droits face aux démarchages abusifs',
      excerpt: 'Ce que dit la loi et comment vous protéger',
      category: 'Réglementation',
      image: '📞',
      date: '5 Mars 2024'
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <Container>
        <SectionTitle>Infos et conseils pour votre sécurité numérique</SectionTitle>
        
        <div className="space-y-6 mb-8">
          {articles.map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0 w-full md:w-32 h-32 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-lg flex items-center justify-center text-5xl">
                    {article.image}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge>{article.category}</Badge>
                      <span className="text-sm text-text/60">{article.date}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-text mb-2">{article.title}</h3>
                    <p className="text-text/70 mb-4">{article.excerpt}</p>
                    <Button variant="link" className="p-0 text-secondary">
                      Lire l'article →
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button className="bg-secondary hover:bg-secondary/90 text-textWhite">
            Voir plus de conseils
          </Button>
        </div>
      </Container>
    </section>
  )
}
