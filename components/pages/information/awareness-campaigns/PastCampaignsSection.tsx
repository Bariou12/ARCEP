import { Separator } from "@/components/ui/separator";
import DateIcon from "@/public/icons/DateIcon";

interface PastCampaign {
  id: string;
  title: string;
  date: string;
  participants: string;
  impact: string;
}

const pastCampaigns: PastCampaign[] = [
  {
    id: "1",
    title: "Journée Mondiale du Consommateur 2024",
    date: "15 Mars 2024",
    participants: "3,500+",
    impact: "Forte sensibilisation aux droits des consommateurs"
  },
  {
    id: "2",
    title: "Journée Mondiale de la Santé 2024",
    date: "7 Avril 2024",
    participants: "5,000+",
    impact: "Sensibilisation aux enjeux de santé globale"
  },
  {
    id: "3",
    title: "Journée Mondiale de la Terre 2024",
    date: "22 Avril 2024",
    participants: "10,000+",
    impact: "Promotion et durabilité environnementale"
  }
];

export default function PastCampaignsSection() {
  return (
    <section id="campagnes-passees" className="py-16 bg-[#F8FCFF] px-6">
      <div className="container mx-auto">
        <h2 className="md:text-5xl text-3xl text-center md:text-start text-primary font-bold mb-8">
          Campagnes Réalisées
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {pastCampaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="bg-[#E8EDF5] rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
            >
              <h3 className="text-lg font-semibold text-primary mb-4">
                {campaign.title}
              </h3>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-lg">
                  <DateIcon/>
                  <span>{campaign.date}</span>
                </div>

                <Separator/>

                <div className="flex justify-between">
                  <div className="text-lg mb-1">Participants</div>
                  <div className="text-2xl font-bold text-primary">
                    {campaign.participants}
                  </div>
                </div>

                <Separator/>

                <div>
                  <div className="text-lg font-bold text-orange-600 mb-1">Impact</div>
                  <div className="text-lg text-gray-700 leading-relaxed">
                    {campaign.impact}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
