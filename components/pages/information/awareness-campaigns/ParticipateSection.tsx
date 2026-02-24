export default function ParticipateSection() {
  return (
    <section id="participer" className="pt-32 bg-[#005E77] px-6">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="md:text-5xl text-3xl text-center md:text-start text-black font-bold mb-8">
          Participez à Nos Campagnes
        </h2>
        <p className="text-3xl text-white mb-8 leading-relaxed">
          Votre engagement fait la différence ! Rejoignez nos campagnes de sensibilisation et devenez acteur du changement.
        </p>
        <button className="bg-orange-500 text-white cursor-pointer px-8 py-4 rounded-lg font-bold text-lg hover:bg-orange-600 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
          S'inscrire aux campagnes
        </button>
      </div>
    </section>
  );
}
