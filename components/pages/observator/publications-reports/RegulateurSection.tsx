export const RegulateurSection = () => {
  return (
    <section className="py-16 bg-[#D6F1F3]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold mb-4 text-primary">
              L'Œil du régulateur
            </h2>
            <p className="text-2xl mb-6">
              La donnée au cœur de la régulation des communications électroniques
            </p>
            <button
              className="px-8 py-3 text-lg text-white font-medium rounded transition-opacity hover:opacity-90 bg-[#00A5D4]"
            >
              Télécharger
            </button>
          </div>

          <div className="grid grid-cols-2">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="aspect-[3/4] relative">

                <div
                  className="w-full h-full flex items-center justify-center bg-[url('/images/regulator-image.png')] bg-cover bg-center"
                >
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="aspect-[3/4] relative">
                <div
                  className="w-full h-full flex items-center justify-center bg-[url('/images/Picture.png')] bg-cover bg-center"
                >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
