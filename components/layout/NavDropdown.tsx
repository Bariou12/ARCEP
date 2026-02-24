import { ArrowRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'

type DropdownItem = {
  label: string
  href?: string
}

export type DropdownSection = {
  title: string
  href: string
  description?: string
  items?: DropdownItem[]
}

interface NavDropdownProps {
  label: string
  sections: DropdownSection[]
}

export function NavDropdown({ label, sections }: NavDropdownProps) {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const firstColumn = sections.slice(0, 6)
  const secondColumn = sections.slice(6)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  return (
    <div
      ref={dropdownRef}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="text-white font-normal flex items-center gap-1 focus:outline-none cursor-pointer hover:opacity-80 transition-opacity"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {label}
        <span className={`text-xs transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>▾</span>
      </button>

      {open && (
        <div className="absolute top-full -mt-3 rounded-3xl bg-white text-black shadow-2xl border border-slate-100 z-50 flex justify-center items-center px-6 py-4">
          <div className="flex flex-col md:flex-row gap-12 text-[#7A7A7A] mr-4">
            <div className="flex flex-col ">
              {firstColumn.map((section) => (
                <div key={section.title} className="text-sm max-w-md px-3 py-1 rounded hover:bg-[#F3F9FA]">
                  <Link
                    onClick={() => setOpen(false)}
                    href={section.href}
                    className="text-[#7A7A7A] text-base font-semibold inline-block transition-colors hover:text-primary"
                  >
                    {section.title}
                  </Link>
                  <div className='ml-2'>
                  {section.description && (
                    <p className="text-[#A1A1A1] text-[12px] leading">
                      {section.description}
                    </p>
                  )}
                  <div className="ml-2">
                  {section.items && section.items.length > 0 && (
                    <ul className="">
                      {section.items.map((item) => (
                        <li key={item.label} className="list-none">
                          <Link
                            onClick={() => setOpen(false)}
                            href={item.href || '#'}
                            className="text-black/40 text-[12px] font-semibold inline-block transition-colors hover:text-primary"
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  </div>
                  </div>
                </div>
              ))}
            </div>

            {secondColumn.length > 0 && (
              <div className="flex flex-col ">
                {secondColumn.map((section) => (
                  <div key={section.title} className="text-sm max-w-md p-1 rounded hover:bg-[#F3F9FA]">
                    <Link
                      onClick={() => setOpen(false)}
                      href={section.href}
                      className="text-[#7A7A7A] text-base font-semibold inline-block transition-colors hover:text-primary"
                    >
                      {section.title}
                    </Link>
                    <div className="ml-2">
                    {section.description && (
                      <p className="text-[#A1A1A1] text-[12px] leading">
                        {section.description}
                      </p>
                    )}
                    <div className="ml-2">
                    {section.items && section.items.length > 0 && (
                        <ul className="space-y-2">
                          {section.items.map((item) => (
                            <Link
                            key={item.label}
                            onClick={() => setOpen(false)}
                            href={item.href || '#'}
                            className="text-black/40 text-[12px] font-semibold inline-block transition-colors hover:text-primary"
                          >
                            {item.label}
                          </Link>
                          ))}
                      </ul>
                    )}
                    </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="hidden xl:flex items-center justify-center ml-auto">
            <Image src="/images/Picture.png" alt="Featured" width={220} height={350} className="rounded-xl object-contain" />
          </div>
        </div>
      )}
    </div>
  )
}


