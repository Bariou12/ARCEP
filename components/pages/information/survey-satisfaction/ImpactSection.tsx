interface ImpactStat {
  value: string;
  label: string;
}

const stats: ImpactStat[] = [
  {
    value: "95%",
    label: "Des recommandations mises en œuvre"
  },
  {
    value: "15+",
    label: "Améliorations depuis 2023"
  },
  {
    value: "12K+",
    label: "Participants aux enquêtes"
  }
];

export default function ImpactSection() {
  return (
    <section id="syntheses-tendances" className="py-24 bg-[#D3E9EE] px-4">
      <div className="container mx-auto">
        <h2 className="md:text-4xl text-3xl font-bold text-center text-primary mb-12">
          Impact de Vos Retours
        </h2>

        <div className="bg-primary text-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold text-white mb-3">
                  {stat.value}
                </div>
                <div className="text-lg text-white">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
