import CopolLogo from "./icons/CopolLogo";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Servicios", href: "#servicios" },
  { label: "Equipo", href: "#equipo" },
  { label: "Socios COPOL", href: "#copol" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  "Violencia Doméstica",
  "Derecho de Familia",
  "Derecho Penal",
  "Propiedad Horizontal",
  "Asesoría Legal Integral",
  "Delitos Económicos",
];

export default function Footer() {
  return (
    <footer className="bg-[#022d1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo & description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <span className="font-display text-2xl font-bold">
              Belvisi & Asociados
            </span>
            <p className="mt-4 text-white/60 text-sm leading-relaxed">
              Estudio jurídico en Montevideo, Uruguay. Defensa legal con
              compromiso y humanidad.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <CopolLogo className="h-10 w-auto" />
              <span className="text-white/50 text-xs">
                En alianza con COPOL
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-brand-gold mb-4">Navegación</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-brand-gold mb-4">Servicios</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#servicios"
                    className="text-white/60 hover:text-white text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-brand-gold mb-4">Contacto</h3>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>Zelmar Michelini 1321</li>
              <li>Montevideo, Uruguay</li>
              <li>+598 99 134 836</li>
              <li>jorgebelvisi@hotmail.com</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm text-center sm:text-left">
            &copy; 2025 Estudio Jurídico Belvisi. Todos los derechos reservados.
          </p>
          <p className="text-white/40 text-sm">
            Diseñado por{" "}
            <span className="text-white/60 font-medium">StatikUY</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
