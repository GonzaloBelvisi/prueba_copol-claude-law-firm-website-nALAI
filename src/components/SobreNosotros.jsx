const stats = [
  { value: "15+", label: "Años de experiencia" },
  { value: "500+", label: "Casos resueltos" },
  { value: "2", label: "Abogados especializados" },
];

export default function SobreNosotros() {
  return (
    <section id="nosotros" className="scroll-mt-20 py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1a1a1a]">
              Sobre Nosotros
            </h2>
            <div className="w-16 h-1 bg-brand-dark mt-4 mb-6 rounded-full" />
            <p className="text-gray-600 leading-relaxed text-lg">
              Somos un equipo de abogados en Montevideo comprometidos con la
              justicia y el bienestar de nuestros clientes. Con una sólida
              trayectoria en la defensa penal y familiar, nos especializamos en
              la atención de casos de violencia doméstica y otros conflictos
              legales.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed text-lg">
              Nuestro compromiso es brindar un servicio profesional, cercano y
              humano, entendiendo que cada caso representa una historia de vida
              que merece ser escuchada y defendida con la mayor dedicación.
            </p>
          </div>

          {/* Right column - quote */}
          <div className="bg-brand-dark rounded-2xl p-8 lg:p-10">
            <svg
              className="w-10 h-10 text-brand-gold mb-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151C7.546 6.068 5.983 8.789 5.983 11H10v10H0z" />
            </svg>
            <blockquote className="text-white text-xl lg:text-2xl font-display leading-relaxed">
              Defendemos sus derechos con profesionalismo, cercanía y compromiso
              humano. Cada caso es una prioridad.
            </blockquote>
            <p className="mt-6 text-brand-gold font-semibold">
              — Estudio Jurídico Belvisi
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl bg-[#f5f5f5]"
            >
              <p className="font-display text-4xl font-bold text-brand-dark">
                {stat.value}
              </p>
              <p className="mt-2 text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
