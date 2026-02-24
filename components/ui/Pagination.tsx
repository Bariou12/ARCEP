import { cn } from "@/lib/utils"

interface PaginationProps {
  currentPage: number
  totalPages: number
  className?: string
}

export function Pagination({ currentPage, totalPages, className }: PaginationProps) {
  return (
    <div className={cn("flex items-center justify-center gap-2 mt-8", className)}>
      <button
        className={cn(
          "w-10 h-10 flex items-center justify-center rounded bg-[#FDF2E9] text-[#78350F] font-medium transition-colors",
          currentPage === 1 && "bg-[#FDF2E9]"
        )}
      >
        1
      </button>
      <button className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 font-medium transition-colors">
        2
      </button>
      <button className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 font-medium transition-colors">
        3
      </button>
      <span className="px-2 text-gray-400">-</span>
      <button className="w-10 h-10 flex items-center justify-center rounded hover:bg-gray-100 font-medium transition-colors">
        10
      </button>
    </div>
  )
}
