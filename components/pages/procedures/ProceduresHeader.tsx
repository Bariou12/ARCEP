import Image from "next/image";
import Link from "next/link";

export default function ProceduresHeader() {
    return (
        <section id="guides" className="bg-[#E0F7FA] pt-20 pb-20 px-4 relative overflow-hidden">
            <div className="container mx-auto">
                <div className="text-xs font-bold text-[#004E5F] mb-4 uppercase tracking-wider">
                    Accueil &gt; Plaintes
                </div>
                <div className="text-center mb-16">

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#004E5F] mb-4 leading-tight">
                        Procédures d'autorisations<br />
                        et de renouvellement
                    </h1>
                    <div className="text-4xl md:text-5xl lg:text-6xl font-black">
                        <span className="text-[#FF7300]">Télécoms</span> <span className="text-[#004E5F]">et</span> <span className="text-[#FF7300]">Postal</span>
                    </div>
                    <p className="mt-6 text-[#004E5F] max-w-3xl mx-auto text-center text-sm md:text-base font-medium">
                        Retrouvez ici toutes les procédures d'autorisations et de renouvellement de licences pour les opérateurs de télécommunications et les opérateurs postaux.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {/* Telecoms Card */}
                    <div className="bg-white rounded-2xl p-8 md:p-10 relative overflow-hidden group shadow-lg min-h-[300px] flex flex-col justify-center">
                        <div className="absolute right-0 top-0 h-full w-1/2 transition-opacity">
                            {/* Placeholder for Telecom Image */}
                            <Image
                                src="/images/autorisation.png"
                                alt="Télécoms"
                                fill
                                className="object-contain object-right"
                            />
                        </div>
                        <div className="relative z-10 max-w-[60%]">
                            <h2 className="text-2xl font-bold text-[#004E5F] mb-4">
                                Tout Savoir sur<br />
                                les procédures<br />
                                relatives aux<br />
                                télécoms
                            </h2>
                            <div className="flex flex-col gap-3">
                                <Link href="/professionnel/procedures-demande-services/autorisations/telecoms" className="inline-flex items-center justify-center px-6 py-3 bg-[#00667E] text-white rounded-md font-medium hover:bg-[#004E5F] transition-colors w-fit text-sm">
                                    Voir les Procédures
                                </Link>
                                <Link href="/professionnel/procedures-demande-services/renouvellements/telecoms" className="inline-flex items-center justify-center px-6 py-3 bg-white border border-[#00667E] text-[#00667E] rounded-md font-medium hover:bg-gray-50 transition-colors w-fit text-sm">
                                    Faire une demande
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Postal Card */}
                    <div className="bg-[#004E5F] rounded-2xl p-8 md:p-10 relative overflow-hidden group shadow-lg min-h-[300px] flex flex-col justify-center">
                        <div className="absolute right-0 top-0 h-full w-1/2 opacity-20 group-hover:opacity-30 transition-opacity">
                            {/* Placeholder for Postal Image */}
                            <Image
                                src="/images/ope.jpg"
                                alt="Postal"
                                fill
                                className="object-cover object-center mix-blend-overlay"
                            />
                        </div>
                        <div className="relative z-10 max-w-[60%]">
                            <h2 className="text-2xl font-bold text-white mb-4">
                                Tout Savoir sur<br />
                                les procédures<br />
                                relatives aux<br />
                                services postaux
                            </h2>
                            <div className="flex flex-col gap-3">
                                <Link href="/professionnel/procedures-demande-services/autorisations/services-postaux" className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#004E5F] rounded-md font-medium hover:bg-gray-100 transition-colors w-fit text-sm">
                                    Voir les Procédures
                                </Link>
                                <Link href="/professionnel/procedures-demande-services/renouvellements/services-postaux" className="inline-flex items-center justify-center px-6 py-3 border border-white text-white rounded-md font-medium hover:bg-white/10 transition-colors w-fit text-sm">
                                    Faire une demande
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
