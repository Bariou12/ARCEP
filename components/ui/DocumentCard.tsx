import { Gavel, Download } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface DocumentCardProps {
  title: string
  date: string
  downloads: string
}

export function DocumentCard({ title, date, downloads }: DocumentCardProps) {
  return (
    <div className="flex items-center justify-between p-6 bg-[#E6F4F7] rounded-lg shadow-sm mb-4">
      <div className="flex items-center gap-6 flex-1">
        <div className="p-3 bg-white rounded-full text-secondary shadow-sm shrink-0">
          <Gavel className="w-6 h-6" />
        </div>
        <div className="space-y-2 flex-1">
          <h3 className="font-semibold text-[#004A5D] leading-snug">
            {title}
          </h3>
          <div className="flex gap-6 text-sm text-[#00667E]">
            <span className="flex items-center gap-1">
              Date de publication: {date}
            </span>
            <span className="flex items-center gap-1">
              Nombres de téléchargement: {downloads}
            </span>
          </div>
        </div>
      </div>
      <div className="ml-6">
        <Button className="bg-[#00667E] hover:bg-[#004A5D] text-white flex items-center gap-2 px-6 py-5 rounded-md text-sm font-medium">
          <Download className="w-4 h-4" />
          Télécharger
        </Button>
      </div>
    </div>
  )
}
