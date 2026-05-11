import { motion } from "motion/react";
import { Phone, MapPin, Facebook, Star, Clock, Utensils } from "lucide-react";

const photos = [
  "https://i.postimg.cc/gJgmv1Fk/656839889-1696345091683517-7115737850654335469-n.jpg",
  "https://i.postimg.cc/63MtdFJ2/656986264-1699071464744213-3252848590393124550-n.jpg",
  "https://i.postimg.cc/sXTspbdB/667488192-1709906230327403-5153814615060016884-n.jpg",
  "https://i.postimg.cc/cHF0QPy3/671741194-1715705909747435-7189892762084595359-n.jpg",
  "https://i.postimg.cc/rmfMS7XR/674923417-1721447749173251-6029369048323500426-n.jpg",
  "https://i.postimg.cc/hj2c9NWp/677756355-1722377999080226-4780322680409218492-n.jpg",
  "https://i.postimg.cc/wvwghn8w/681296755-1725894232061936-8880556973570531873-n.jpg",
  "https://i.postimg.cc/d15w8gPH/687039666-1732013774783315-5297492865595260012-n.jpg",
  "https://i.postimg.cc/gJgmv1Ft/690800460-1734562227861803-1691969241795217002-n.jpg"
];

const logoUrl = "https://i.postimg.cc/htYm03nN/617889382-1643433023641391-1606534414038698456-n.jpg";

export default function App() {
  return (
    <div className="min-h-screen paper-texture selection:bg-vintage-gold selection:text-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-vintage-bg/95 backdrop-blur-sm border-b border-vintage-gold/30 py-4 px-6 md:px-12 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center gap-4">
          <img 
            src={logoUrl} 
            alt="Logo" 
            className="w-12 h-12 md:w-16 md:h-16 rounded-full border-2 border-vintage-gold"
          />
          <h1 className="font-serif text-xl md:text-3xl tracking-tight font-semibold text-vintage-ink">
            Wczoraj i Dziś
          </h1>
        </div>
        
        <div className="hidden md:flex gap-8 items-center text-sm uppercase tracking-widest font-medium">
          <a href="#menu" className="hover:text-vintage-accent transition-colors">Menu</a>
          <a href="#gallery" className="hover:text-vintage-accent transition-colors">Galeria</a>
          <a href="#location" className="hover:text-vintage-accent transition-colors">Lokalizacja</a>
          <a 
            href="tel:690256492" 
            className="flex items-center gap-2 bg-vintage-ink text-vintage-bg px-5 py-2.5 rounded-full hover:bg-vintage-accent transition-all transform hover:-translate-y-1 shadow-md"
          >
            <Phone size={14} />
            690 256 492
          </a>
        </div>

        <button className="md:hidden text-vintage-ink">
          <Phone size={24} />
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* New Hero / Start Page Section */}
        <motion.section 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-24 relative min-h-[70vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden"
        >
          {/* Background Decorative Rings */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-vintage-gold/10 rounded-full pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-vintage-gold/5 rounded-full pointer-events-none" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-8"
          >
            <img 
              src={logoUrl} 
              alt="Wczoraj i Dziś Logo" 
              className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-vintage-gold shadow-2xl p-1 bg-white"
            />
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h2 className="font-serif text-5xl md:text-8xl tracking-tight mb-4 text-vintage-ink">
              Wczoraj <span className="italic font-light text-vintage-gold">&</span> Dziś
            </h2>
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-vintage-gold" />
              <p className="uppercase tracking-[0.3em] text-sm md:text-base font-bold text-vintage-accent">Jadłodajnia Krakowska</p>
              <div className="h-px w-12 bg-vintage-gold" />
            </div>
            
            <p className="text-xl md:text-2xl font-body italic text-vintage-ink/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              Tradycyjne smaki, które łączą pokolenia w samym sercu krakowskiego Podgórza.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#menu" 
                className="bg-vintage-ink text-vintage-bg px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-vintage-accent transition-all transform hover:scale-105 shadow-xl"
              >
                Sprawdź Menu
              </a>
              <a 
                href="#location" 
                className="border-2 border-vintage-ink text-vintage-ink px-10 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-vintage-ink hover:text-white transition-all transform hover:scale-105"
              >
                Gdzie jesteśmy?
              </a>
            </div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-vintage-gold"
          >
            <div className="w-px h-12 bg-gradient-to-b from-vintage-gold to-transparent" />
          </motion.div>
        </motion.section>

        {/* Hero / Danie Dnia */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          id="menu"
          className="mb-24 relative"
        >
          <div className="vintage-border p-1">
            <div className="bg-white p-8 md:p-16 text-center shadow-inner relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-24 h-24 border-t-2 border-l-2 border-vintage-gold opacity-50" />
              <div className="absolute bottom-0 right-0 w-24 h-24 border-b-2 border-r-2 border-vintage-gold opacity-50" />
              
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex justify-center mb-6">
                  <Utensils className="text-vintage-gold" size={48} />
                </div>
                <h2 className="font-serif text-4xl md:text-6xl mb-6 italic">Danie Dnia</h2>
                <div className="w-24 h-0.5 bg-vintage-gold mx-auto mb-8" />
                <p className="text-2xl md:text-4xl font-body leading-relaxed max-w-3xl mx-auto">
                  W zestawie dnia dzisiaj:<br/> 
                  <span className="font-serif italic font-medium text-vintage-accent">sznycel wieprzowy z marchewką zasmażaną</span>
                </p>
                <p className="mt-8 text-vintage-ink/60 uppercase tracking-widest text-sm">Codziennie świeże, domowe smaki</p>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Gallery */}
        <section id="gallery" className="mb-24">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h3 className="font-serif text-3xl md:text-5xl mb-2">Nasza Kuchnia</h3>
              <p className="text-lg text-vintage-ink/70">Zajrzyj do naszego świata pełnego tradycji</p>
            </div>
            <div className="w-24 h-px bg-vintage-gold hidden md:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map((src, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="group relative h-80 overflow-hidden shadow-xl vintage-border p-1"
              >
                <img 
                  src={src} 
                  alt={`Potrawa ${idx + 1}`} 
                  className="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="text-white font-serif italic text-xl border border-white/30 p-4">Smacznego!</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Reviews Section */}
        <section className="mb-24 bg-white/50 border border-vintage-gold/20 p-12 md:p-24 rounded-3xl backdrop-blur-md">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="fill-vintage-gold text-vintage-gold" size={24} />
              ))}
            </div>
            <h3 className="font-serif text-3xl md:text-5xl mb-8">Co mówią nasi goście?</h3>
            <p className="text-xl md:text-2xl italic leading-relaxed mb-12">
              &quot;Pyszne domowe jedzenie, solidne porcje i klimat który przypomina niedzielne obiady u babci. Każdy kęs to czysta nostalgia!&quot;
            </p>
            <a 
              href="https://www.facebook.com/wczorajidzis.jadlodajnia/reviews" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border-2 border-vintage-ink px-8 py-4 uppercase tracking-widest font-bold hover:bg-vintage-ink hover:text-white transition-all duration-500"
            >
              Zobacz opinie na Facebooku
            </a>
          </div>
        </section>

        {/* Location & Map */}
        <section id="location" className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="flex flex-col justify-center bg-white p-8 md:p-16 vintage-border shadow-2xl">
            <h3 className="font-serif text-4xl mb-8">Odwiedź nas</h3>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-vintage-gold/10 p-3 rounded-full text-vintage-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-1">Adres</h4>
                  <p className="text-lg">Plac Bohaterów Getta 10,<br />30-547 Kraków, Poland</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-vintage-gold/10 p-3 rounded-full text-vintage-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-1">Telefon</h4>
                  <a href="tel:690256492" className="text-xl hover:text-vintage-accent transition-colors font-medium">690 256 492</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-vintage-gold/10 p-3 rounded-full text-vintage-gold">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider mb-1">Godziny otwarcia</h4>
                  <p className="text-lg">Poniedziałek - Piątek: 11:00 - 18:00<br />Sobota: 11:00 - 16:00</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href="https://www.facebook.com/wczorajidzis.jadlodajnia" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-[#1877F2] text-white w-full py-4 rounded-xl font-bold hover:brightness-110 transition-all shadow-lg"
              >
                <Facebook size={24} />
                Znajdź nas na Facebooku
              </a>
            </div>
          </div>

          <div className="h-[500px] lg:h-full min-h-[400px] border-4 border-white shadow-2xl rounded-2xl overflow-hidden grayscale-[0.3] hover:grayscale-0 transition-all duration-1000">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2562.0905979129575!2d19.952908677012754!3d50.04713411632071!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47165b442d748e09%3A0x2cf0128040ef5bb1!2sPlac%20Bohater%C3%B3w%20Getta%2010%2C%2030-547%20Krak%C3%B3w!5e0!3m2!1spl!2spl!4v1778497224274!5m2!1spl!2spl" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </section>
      </main>

      <footer className="bg-vintage-ink text-vintage-bg py-20 px-6 border-t border-vintage-gold/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="max-w-sm">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
              <img src={logoUrl} alt="Logo" className="w-12 h-12 rounded-full border border-vintage-gold" />
              <span className="font-serif text-2xl">Wczoraj i Dziś</span>
            </div>
            <p className="opacity-70 leading-relaxed italic">
              Z pasją do tradycyjnej kuchni domowej. Serwujemy smaki, które pamiętasz z dzieciństwa. Każde danie przygotowywane jest z najwyższą starannością i świeżych składników.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-6">
            <h5 className="uppercase tracking-widest font-bold text-vintage-gold text-sm">Kontakt</h5>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-vintage-gold" />
                <span>Plac Bohaterów Getta 10, Kraków</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-vintage-gold" />
                <a href="tel:690256492" className="hover:text-vintage-gold transition-colors">690 256 492</a>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <a href="https://www.facebook.com/wczorajidzis.jadlodajnia" className="w-14 h-14 border border-vintage-gold/30 rounded-full flex items-center justify-center hover:bg-vintage-gold hover:text-vintage-ink transition-all duration-500">
              <Facebook size={24} />
            </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center opacity-40 text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} Jadłodajnia Wczoraj i Dziś. Wszystkie prawa zastrzeżone.
        </div>
      </footer>
    </div>
  );
}
