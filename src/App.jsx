import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SobreNosotros from "./components/SobreNosotros";
import Servicios from "./components/Servicios";
import BeneficioCopol from "./components/BeneficioCopol";
import Equipo from "./components/Equipo";
import Faq from "./components/Faq";
import Contacto from "./components/Contacto";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <div className="font-sans text-[#1a1a1a]">
      <Navbar />
      <main>
        <Hero />
        <SobreNosotros />
        <Servicios />
        <BeneficioCopol />
        <Equipo />
        <Faq />
        <Contacto />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
