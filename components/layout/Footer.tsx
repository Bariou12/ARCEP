"use client";

import Link from 'next/link'
import { Separator } from '@/components/ui/separator'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Mail } from 'lucide-react'
import FacebookIcon from '../../public/icons/FacebookIcon'
import YoutubeIcon from '../../public/icons/YoutubeIcon'
import InstagramIcon from '../../public/icons/InstagramIcon'
import { useFooterWave } from '@/components/providers/FooterProvider'

export default function Footer() {
  const { waveColor } = useFooterWave();

  const footerLinks = {
    "L'Arcep": {
      links: [
        { label: 'Présentation', href: '/the-arcep' },
        { label: 'Stratégie', href: '/the-arcep/strategy' },
        { label: 'Carrières', href: '/the-arcep/careers' },
        { label: 'Partenariats', href: '/the-arcep/partners' },
      ],
      socials: [
        { icon: <FacebookIcon />, href: 'https://facebook.com' },
        { icon: <YoutubeIcon />, href: 'https://youtube.com' },
        { icon: <InstagramIcon /> }
      ]
    },
    "Régulation": [
      { label: 'Cadre réglementaire', href: '/cadre-reglementaire' },
      { label: 'Secteurs régulés', href: '/secteurs-regules' },
      { label: 'Procédures de sanction', href: '/procedures-sanction' },
      { label: 'Partenariats', href: '/partenariats-regulation' },
    ],
    "E-Consommateurs": [
      { label: 'Droits & recours', href: '/droits-recours' },
      { label: 'Qualité des services (QoS)', href: '/qualite-services' },
      { label: 'Enquêtes & Satisfaction', href: '/enquetes-satisfaction' },
      { label: 'Campagnes de sensibilisation et d\'information', href: '/campagnes' },
      { label: 'Outils mis à disposition des consommateurs', href: '/outils-consommateurs' },
      { label: 'Signaler un problème', href: '/report/contact-channels' },
    ],
    "Observatoire": [
      { label: 'Publications & Rapports', href: '/publications-rapports' },
      { label: 'Indicateurs du marché', href: '/indicateurs-marche' },
      { label: 'Tarifs & Offres', href: '/tarifs-offres' },
    ],
    "Actualités": [
      { label: 'À la une', href: '/a-la-une' },
      { label: 'Marchés publics / Commande publique', href: '/marches-publics' },
      { label: 'Lorem ipsum', href: '/lorem-ipsum' },
    ]
  }

  return (
    <footer className="bg-primary text-white w-full z-50 overflow-hidden">
      <div className="relative overflow-hidden">

        <div className="relative w-full overflow-hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
            className="w-full "
          >
            <path
              fill={waveColor}
              fillOpacity="0.5"
              d="M0,288L120,282.7C240,277,480,267,720,234.7C960,203,1200,149,1320,122.7L1440,96L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"
              style={{ transition: 'fill 0.5s ease' }}
            />
          </svg>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 320"
            className="absolute top-0 left-0 w-full -translate-y-6"
          >
            <path
              fill={waveColor}
              fillOpacity="1"
              d="M0,288L120,282.7C240,277,480,267,720,234.7C960,203,1200,149,1320,122.7L1440,96L1440,0L1320,0C1200,0,960,0,720,0C480,0,240,0,120,0L0,0Z"
              style={{ transition: 'fill 0.5s ease' }}
            />
          </svg>
        </div>

        <div className="container mx-auto mt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10 mx-6">
            {/* Texte */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-lg font-bold mb-4 font-poppins">
                L'Œil du Régulateur, directement chez vous
              </h2>
              <p className="text-lg font-light font-karla">
                Abonnez-vous pour recevoir, tous les six mois, notre revue « L’Œil du Régulateur » : un regard clair et accessible sur l’évolution des services télécoms, les actions de protection des usagers et les avancées du secteur.
              </p>
            </div>

            {/* Formulaire */}
            <div className="lg:w-1/2">
              <div className="flex flex-row justify-end items-center">
                <div className="w-2/3 mr-1 relative">

                  <Input
                    type="email"
                    placeholder="exemple@email.com"
                    className="border-white/30 text-white placeholder:text-white/50 py-6 text-base pr-10"
                  />
                  <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/50" />
                </div>

                <Button
                  className="bg-[#E5E5E5] text-[#FF7300] hover:bg-gray-100 py-6 text-base font-semibold border border-[#FF7300] cursor-pointer"
                >
                  Valider
                </Button>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Liens principaux */}
      <div className="py-16 px-4">
        <div className="container mx-auto md:px-2">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
            {Object.entries(footerLinks).map(([category, data]) => {
              const links = Array.isArray(data) ? data : data.links;
              const socials = !Array.isArray(data) && data.socials;

              return (
                <div key={category}>
                  <span className="font-bold text-lg mb-6 tracking-wide font-poppins block">{category}</span>
                  <ul className="space-y-4 mb-4">
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-white/80 hover:text-white transition-colors text-base leading-relaxed block hover:translate-x-1 transition-transform"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {socials && (
                    <div className="flex items-center gap-3 mt-6">
                      {socials.map((social, index) => (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/80 hover:text-white transition-colors"
                        >
                          {social.icon}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <Separator className="bg-white/20 mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex-1">
              <Image
                src="/images/arcep_logo_footer.png"
                alt="ARCEP"
                width={150}
                height={50}
                className="h-auto"
              />
            </div>

            <div className="text-white/80 text-base">
              Made with ❤️ by Maono, 2025
            </div>
          </div>

          <div className="text-center md:text-right text-white/60 text-sm mt-8 border-t border-white/10">
            Copyright {new Date().getFullYear()} Pvt. Ltd. Tous droits réservés
          </div>
        </div>
      </div>
    </footer>
  )
}