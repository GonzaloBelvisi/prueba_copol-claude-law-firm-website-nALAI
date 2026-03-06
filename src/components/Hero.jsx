import CopolLogo from './icons/CopolLogo';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="scroll-mt-20 relative bg-brand-dark min-h-[90vh] flex items-center overflow-hidden"
    >
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-dark via-brand-dark to-[#034a28] opacity-90" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left content */}
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Defensa Legal con Compromiso y Humanidad
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-2xl">
              Especialistas en Violencia Doméstica, Derecho Penal y Familia en
              Montevideo, Uruguay
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="https://wa.me/59899134836"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-brand-gold text-[#1a1a1a] px-8 py-3.5 rounded-lg font-bold text-base hover:brightness-110 transition"
              >
                Consultar ahora
              </a>
              <a
                href="#servicios"
                className="inline-block border-2 border-white text-white px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition"
              >
                Conocer servicios
              </a>
            </div>

            <div className="mt-12 inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-full">
              <svg className="w-5 h-5 text-brand-gold" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-white text-sm font-medium">
                Beneficio exclusivo para socios COPOL
              </span>
            </div>
          </div>

          {/* Right branding section */}
          <div className="hidden lg:flex flex-col items-center justify-center h-full">
            <div className="flex flex-col items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-8">
              <span className="font-display text-2xl font-bold text-white">Belvisi & Asociados</span>
              <span className="text-brand-gold font-bold text-3xl">×</span>
              <div className="w-24 h-auto">
                <CopolLogo className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent hidden lg:block" />
    </section>
  );
}
