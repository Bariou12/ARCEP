import { FileText, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SanctionCardProps {
  company: string
  reason: string
  date: string
  amount: string
  description: string
}

export function SanctionCard({ company, reason, date, amount, description }: SanctionCardProps) {
  return (
    <div className="bg-[#E6F4F7] rounded-xl p-6 shadow-sm">
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 bg-white rounded-full text-[#00667E] shadow-sm shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 30 30" fill="none">
            <path d="M27.117 22.4616L17.1343 4.99175C16.9166 4.60767 16.601 4.2882 16.2195 4.06593C15.8381 3.84367 15.4045 3.72656 14.963 3.72656C14.5216 3.72656 14.088 3.84367 13.7066 4.06593C13.3251 4.2882 13.0095 4.60767 12.7918 4.99175L2.80903 22.4616C2.58901 22.8426 2.47364 23.275 2.47462 23.715C2.47559 24.155 2.59287 24.587 2.81458 24.967C3.03628 25.3471 3.35452 25.6618 3.73704 25.8792C4.11957 26.0966 4.55277 26.2091 4.99276 26.2051H24.9583C25.3961 26.2047 25.8262 26.089 26.2052 25.8698C26.5843 25.6506 26.8989 25.3355 27.1177 24.9562C27.3364 24.5768 27.4515 24.1466 27.4514 23.7088C27.4513 23.2709 27.336 22.8408 27.117 22.4616Z" stroke="#00A5D4" strokeWidth="2.49569" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14.9746 11.2305V16.2218" stroke="#00A5D4" strokeWidth="2.49569" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14.9746 21.2129H14.9864" stroke="#00A5D4" strokeWidth="2.49569" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="flex flex-row items-center justify-between w-full">
          <div>
            <h3 className="text-xl font-bold">{company}</h3>
            <p className="text-sm text-tertiary">{reason}</p>
          </div>
          <div>
              <span className="text-sm">{date}</span>
              <p className="text-xl font-bold text-[#004A5D]">{amount}</p>
            </div>
        </div>
      </div>

      <p className="text-sm text-[#00667E] leading-relaxed mb-6">
        {description}
      </p>

      <div className="flex items-center gap-4">
        <Button className="bg-primary hover:bg-primary-dark text-white px-5 py-2 rounded-md text-sm font-medium">
          Consulter la décision
        </Button>
        <button className="flex items-center px-4 py-2 gap-2 rounded-lg border border-tertiary text-tertiary hover:text-primary-dark text-sm font-medium transition-colors">
          <Download className="w-4 h-4" />
          Télécharger le rapport
        </button>
      </div>
    </div>
  )
}
