interface StatCardProps {
  title: string
  content:string
  value1: string
  value2: string
}

export default function StatCard({ title, value1, value2,content }: StatCardProps) {
  return (
    <div className="">
      {/* Titre */}
      <div className="mb-6 text-center border-b-2 border-[#046F86]/60 pb-2">
        <p className="text-[14px] md:text-[16px] text-[#046F86] font-semibold">
          {title}
        </p>
      </div>
      <div>
        <span className="text-black text-lg">{content}</span>
      </div>

      {/* Valeurs */}
      <div className="flex items-end justify-between px-4 md:px-8">
        <span className="text-xl md:text-5xl leading-none font-bold text-[#5A5A5A]">
          {value1}
        </span>
        <span className="text-xl md:text-5xl leading-none font-bold text-[#FF7A1A]">
          {value2}
        </span>
      </div>
      <div className="mt-6 px-2 md:px-6">
        <div className="relative h-6">
          {/* graduations fines */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[6px] bg-[repeating-linear-gradient(to_right,#A8A8A8_0,#A8A8A8_2px,transparent_2px,transparent_6px)]" />

          {/* marqueurs 2020 / 2025 */}
          <div className="absolute md:left-[20%] left-[8%] top-1/2 h-4 w-[2px] -translate-y-1/2 bg-[#5A5A5A]" />
          <div className="absolute md:right-[20%] right-[8%] top-1/2 h-4 w-[2px] -translate-y-1/2 bg-[#5A5A5A]" />
        </div>
        <div className="mt-2 flex items-center justify-between text-[12px] font-semibold">
          <span className="pl-2 md:pl-14 text-[#747474]">2020</span>
          <span className="pr-2 md:pr-14 text-[#CB5B00]">2025</span>
        </div>
      </div>
    </div>
  )
}
