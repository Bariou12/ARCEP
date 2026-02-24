'use client'

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { resources } from '@/types/resources'

export default function Resources() {

  return (
    <section className="py-16 md:py-24 bg-[#E8F8F9]">
      <div className="container mx-auto">
        <div className="w-full flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3 ml-4">
            <h2 className="text-3xl md:text-5xl font-bold text-[#046F86] mb-6 leading-tight">
              Tout pour mieux comprendre votre réseau
            </h2>
            <p className="text-base md:text-lg text-gray-700">
              Simulez vos coûts, mesurez la performance de votre connexion, consultez la couverture mobile et accédez facilement à nos services numériques.
            </p>
          </div>
          <div className='pr-4 flex flex-col md:flex-row w-full md:w-2/3 gap-6'>
            <div className="w-full md:w-1/2 mt-0 md:mt-24">
              <div className="grid grid-cols-1 gap-6">
                {resources.slice(0, 2).map((resource) => (
                  <Link
                    key={resource.id}
                    href={`/information/resources/${resource.slug}`}
                    className="bg-white rounded-xl px-6 pt-6 shadow-md hover:shadow-lg transition-shadow block cursor-pointer"
                  >
                    <div className='mb-4 text-center'>
                      <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-6 line-clamp-3">
                        {resource.description}
                      </p>
                      <Button
                        variant="outline"
                        className=" border-gray-300 hover:bg-gray-50"
                      >
                        Tester
                      </Button>
                    </div>
                    <div className={`${resource.imageBg} rounded-lg aspect-square flex items-center justify-center overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}>
                      <img
                        src={resource.image}
                        alt={resource.title}
                        className="w-full h-32 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="w-full md:w-1/2 mt-0 md:-mt-12">
              <div className="grid grid-cols-1 gap-6">
                {resources.slice(2, 4).map((resource) => (
                  <Link
                    key={resource.id}
                    href={`/information/resources/${resource.slug}`}
                    className="bg-white rounded-xl px-6 pt-6 shadow-md hover:shadow-lg transition-shadow block cursor-pointer"
                  >
                    <div className='mb-4 text-center'>
                      <h3 className="text-base md:text-lg font-bold text-gray-900 mb-3">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-6 line-clamp-3">
                        {resource.description}
                      </p>
                      <Button
                        variant="outline"
                        className=" border-gray-300 hover:bg-gray-50"
                      >
                        Tester
                      </Button>
                    </div>
                    <div className={`${resource.imageBg} rounded-lg aspect-square flex items-center justify-center overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}>
                      <img
                        src={resource.image}
                        alt={resource.title}
                        className="w-full h-32 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
