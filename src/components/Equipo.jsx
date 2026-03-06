const team = [
  {
    name: "Jorge Belvisi",
    title: "Abogado Penalista",
    initials: "JB",
    description:
      "Defensa de las garantías de aquellas personas que son denunciadas ante la autoridad judicial o indagadas por la Fiscalía. Amplia trayectoria en el ámbito penal con enfoque en los derechos del imputado.",
  },
  {
    name: "Dr. Gonzalo Acuña",
    title: "Abogado",
    initials: "GA",
    description:
      "Especialista en Violencia Doméstica, Derecho de Familia (divorcios, sucesiones, curatelas, declaraciones de incapacidad y régimen de menores) y Propiedad Horizontal (desalojos).",
  },
];

export default function Equipo() {
  return (
    <section id="equipo" className="scroll-mt-20 py-20 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1a1a1a]">
            Nuestro Equipo
          </h2>
          <div className="w-16 h-1 bg-brand-dark mt-4 mx-auto rounded-full" />
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Profesionales comprometidos con la defensa de sus derechos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {team.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-brand-dark flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#1a1a1a]">
                    {member.name}
                  </h3>
                  <p className="text-brand-dark font-medium text-sm">
                    {member.title}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
