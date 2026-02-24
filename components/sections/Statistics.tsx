"use client";

import StatCard from '@/components/ui/StatCard';

export default function Statistics() {
    const stats = [
        { title: 'Taux de couverture réseau mobile (2G/3G/4G/5G)', value1: '40%', value2: '43%', content: '' },
        { title: 'Taux moyen de réussite des appels', value1: '81%', value2: '83%', content: '' },
        { title: 'Taux de couverture 4G', value1: '81%', value2: '81%', content: '' },
        { title: "Taux d'accessibilité mobile", value1: '84%', value2: '84%', content: '' },
        { title: 'Nombre de réclamations traitées', value1: '6.56M', value2: '6.56M', content: '' },
        { title: "Nombre d'appels reçus", value1: '7.12M', value2: '7.12M', content: '' },
        { title: 'Nombre de sites 5G déployés', value1: '28k', value2: '28k', content: '' },
        { title: 'Nombre de communes couvertes', value1: '107k', value2: '107k', content: '' },
        { title: 'Nombre de départements équipés', value1: '59', value2: '59', content: '' }
    ]



    return (
        <section className="bg-[#E8F8F9] min-h-screen">
            <div className="container mx-auto">
                <div className="w-full flex flex-col xl:flex-row">
                    {/* Left side - Sticky header */}
                    <div className="relative w-full xl:w-1/2 xl:sticky xl:top-0 h-auto xl:h-screen flex items-center py-16 xl:py-0">
                        <div
                            className="absolute inset-0 bg-[url('/images/patern1.png')] bg-contain bg-no-repeat bg-center opacity-40"></div>

                        <div className="absolute inset-0 bg-[#E8F8F9]/60"></div>
                        <div className="relative z-10 flex flex-col text-start px-6 md:px-16">
                            <p className="text-4xl md:text-5xl xl:text-6xl font-bold leading-tight">
                                Ce que disent <br />
                                les <span className="text-[#046F86]">chiffres</span>
                            </p>

                            <p className="mt-6 text-start text-base md:text-lg text-gray-700 max-w-lg">
                                Ces données illustrent comment les réseaux évoluent, comment les services
                                s&#39;améliorent et comment l&#39;ARCEP agit au quotidien pour garantir une
                                meilleure expérience aux utilisateurs partout au Togo.
                            </p>
                        </div>
                    </div>

                    {/* Right side - Scrollable timeline */}
                    <div className="w-full xl:w-1/2 flex justify-center py-12 xl:py-32">
                        <div className="relative w-full max-w-2xl px-6 md:px-8">
                            {/* Stats cards */}
                            <div className="relative space-y-16 md:space-y-32">
                                {stats.map((stat, index) => (
                                    <div key={index} className="relative">
                                        {/* Line connecting to next card */}
                                        {index < stats.length - 1 && (
                                            <div
                                                className="absolute left-1/2 -translate-x-1/2 top-full w-[2px] h-16 md:h-32"
                                                style={{
                                                    background: 'linear-gradient(to bottom, #00000000, #21BEE5, #181B1C, #F58C72, #66666633)'
                                                }}
                                            />
                                        )}

                                        {/* Card */}
                                        <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 w-full">
                                            <StatCard
                                                title={stat.title}
                                                value1={stat.value1}
                                                value2={stat.value2}
                                                content={stat.content}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </section>
    )
}
