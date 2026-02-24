
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function LatestNews() {
  const news = [
    {
      id: 1,
      videoLink: "https://www.youtube.com/embed/7217QmjfR3c",
      title: 'Lancement de la 5G dans:',
      content: 'Le déploiement se poursuit à travers le territoire',
      category: 'Actualité',
      date: '14 Mars 2024'
    },
    {
      id: 2,
      videoLink: "https://www.youtube.com/embed/0gmg59kfxuE",
      title: 'Nouveau baromètre de la qualité:',
      content: 'Les résultats du premier trimestre 2024',
      category: 'Rapport',
      date: '13 Mars 22024'
    },
    {
      id: 3,
      videoLink: "https://www.youtube.com/embed/TVsVjXUX6Ec",
      title: 'Réglementation:',
      content: ' nouvelles obligations pour les opérateurs',
      category: 'Réglementation',
      date: '11 Mars 2024'
    }
  ]

  return (
    <section className="py-8 md:py-24 px-4">
      <div className="container mx-auto flex flex-col items-center justify-center ">
        <div className='text-black font-bold text-2xl md:text-5xl max-w-4xl mx-2 text-center mb-8'>
          <span className='text-primary'>Infos</span> et <span className='text-[#FF7300]'>conseils</span> pour votre sécurité numerique
        </div>
        <div className='mb-16 mx-2 max-w-4xl text-center'>
          <span className='text-sm md:text-lg font-light'>Retrouvez nos messages de prévention sur la sécurité numérique, la lutte contre la fraude, l’inclusion digitale, ainsi que nos vidéos explicatives pour vous accompagner au quotidien.</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-16">
          {news.map((item) => (
            <Card key={item.id} className="bg-[#E8F8F9] overflow-hidden rounded-[6px] transition-shadow transition-transform duration-300 hover:scale-105">

              {/* Vidéo */}
              <div className="relative w-full aspect-video bg-black">
                <iframe
                  src={item.videoLink}
                  title={item.title}
                  className="absolute inset-0 h-full w-full"
                  allowFullScreen
                />
              </div>

              <CardHeader className="">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#E7E7E7] px-2 md:px-4 py-1 text-[#6E6E6E] rounded text-xs md:text-sm">{item.category}</div>
                </div>
                <h3 className="text-base md:text-xl font-semibold text-text">
                  {item.title} <span className="text-sm md:text-lg font-normal">{item.content}</span>
                </h3>
              </CardHeader>
            </Card>

          ))}
        </div>

        <div className="text-center">
          <Button className="bg-secondary hover:bg-secondary/90 text-white text-sm md:text-lg px-4 md:px-[25px] py-2">
            Voir plus de vidéos
          </Button>
        </div>
      </div>
    </section>
  )
}
