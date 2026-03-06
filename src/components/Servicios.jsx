import { featuredServices, otherServices } from "../data/services";

function ShieldIcon() {
  return (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  );
}

function FamilyIcon() {
  return (
    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
    </svg>
  );
}

export default function Servicios() {
  return (
    <section id="servicios" className="scroll-mt-20 py-20 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Nuestros Servicios
          </h2>
          <div className="w-16 h-1 bg-brand-gold mt-4 mx-auto rounded-full" />
          <p className="mt-4 text-white/70 text-lg max-w-2xl mx-auto">
            Brindamos asistencia legal integral con especialización en las áreas
            más sensibles del derecho
          </p>
        </div>

        {/* Featured services */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {featuredServices.map((service, i) => (
            <div
              key={service.title}
              className={`bg-white rounded-2xl p-8 lg:p-10 ${
                i === 0 ? "ring-2 ring-brand-gold" : ""
              }`}
            >
              <div className="flex flex-col items-start gap-3 mb-6">
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${
                    i === 0
                      ? "bg-brand-gold/20 text-brand-gold"
                      : "bg-brand-dark/10 text-brand-dark"
                  }`}
                >
                  {i === 0 ? <ShieldIcon /> : <FamilyIcon />}
                </div>
                {i === 0 && (
                  <span className="inline-block bg-brand-gold text-[#1a1a1a] text-xs font-bold px-3 py-1 rounded-full">
                    SERVICIO DESTACADO
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#1a1a1a] mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Other services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherServices.map((service) => (
            <div
              key={service.title}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/15 transition-colors"
            >
              <h3 className="font-semibold text-white text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
