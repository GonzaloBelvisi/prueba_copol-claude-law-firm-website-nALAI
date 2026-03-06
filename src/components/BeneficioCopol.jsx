import CopolLogo from "./icons/CopolLogo";

export default function BeneficioCopol() {
  return (
    <section id="copol" className="scroll-mt-20 py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-2 border-brand-dark/20 rounded-2xl p-8 lg:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Content */}
            <div>
              <span className="inline-block bg-brand-dark/10 text-brand-dark text-sm font-bold px-4 py-1.5 rounded-full mb-6">
                ALIANZA ESTRATÉGICA
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1a1a1a]">
                Beneficio Exclusivo para Socios COPOL
              </h2>
              <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                Si sos socio de COPOL, accedés a asesoramiento jurídico
                especializado con condiciones preferenciales. Nuestro equipo
                está disponible para atenderte de forma prioritaria.
              </p>
              <p className="mt-4 text-gray-600 leading-relaxed">
                La alianza entre el Estudio Jurídico Belvisi y la Cooperativa
                Policial de Uruguay busca brindar a cada socio y su familia la
                tranquilidad de contar con respaldo legal profesional cuando más
                lo necesiten.
              </p>
              <a
                href="https://wa.me/59899134836?text=Hola%2C%20soy%20socio%20de%20COPOL%20y%20quiero%20consultar%20sobre%20el%20beneficio%20jur%C3%ADdico"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-8 bg-brand-gold text-[#1a1a1a] px-8 py-3.5 rounded-lg font-bold hover:brightness-110 transition"
              >
                Consultar mi beneficio
              </a>
            </div>

            {/* Logos */}
            <div className="flex flex-col items-center gap-8">
              <div className="flex items-center gap-6 flex-wrap justify-center">
                <div className="text-center">
                  <div className="bg-[#f5f5f5] rounded-2xl p-6 inline-block">
                    <span className="font-display text-2xl font-bold text-brand-dark block">
                      Belvisi
                    </span>
                    <span className="font-display text-sm text-brand-dark/70">
                      & Asociados
                    </span>
                  </div>
                </div>
                <span className="text-3xl text-brand-dark/30 font-light">+</span>
                <div className="text-center">
                  <div className="bg-[#f5f5f5] rounded-2xl p-6 inline-block">
                    <CopolLogo className="h-16 w-auto" />
                  </div>
                </div>
              </div>
              <p className="text-gray-500 text-sm font-medium text-center">
                En alianza con la Cooperativa Policial de Uruguay
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
