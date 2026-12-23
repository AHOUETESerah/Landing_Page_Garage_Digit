import { ArrowRight } from 'lucide-react'


import About from './components/About.jsx';
import Navbar from './components/Navbar.jsx'
import Services from './components/Services.jsx';
import Testimonials from './components/Testimonials.jsx';
import Preview from './components/Preview.jsx';
import Subscription from './components/Subscription.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';



function App() {
  

  return (
    <>
    <div className="min-h-screen bg-linear-to-r from-[#F49220]/60 via-[#211345]/20 to-[#FFFFFF]/50">  
      <Navbar />

        <main>
          <section id="accueil" className="relative isolate overflow-hidden px-4 py-12 text-[#211345] sm:px-6 sm:py-16 md:py-24">
            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl md:text-6xl">
                Votre garage, mieux organisé. Votre activité, mieux maîtrisée.
              </h2>

              <p className="mt-6 text-lg text-slate-950">
                La solution numérique qui simplifie la gestion quotidienne de
                votre garage automobile.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap  ">
                <a
                  href="#services"
                  className=" inline-flex items-center gap-2 rounded-lg bg-[#F49220] px-5 py-3 font-semibold text-[#211345]  transition-all duration-300 hover:-translate-y-2"
                >
                  Découvrir l’application <ArrowRight size={18} aria-hidden="true" />
                </a>

                <a
                  href="https://wa.me/22940260809?text=Bonjour%2C%20je%20souhaite%20avoir%20une%20d%C3%A9monstration%20de%20GarageDigit."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#211345] px-5 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-2"
                >
                  Demander une démo
                  <ArrowRight size={18} aria-hidden="true" />
                </a>



                
              </div>
            </div>

            <img
              src="/images/Page-acceuil.jpeg"
              alt="Aperçu de GarageDigit"
              className="h-72 w-full rounded-2xl object-cover md:h-[420px]"
            />
          </div>
        </section>
        </main>
      
      <About /> 
      <Services />
      <Preview />
      <Testimonials />
      <Subscription />  
      <FAQ />
      <Contact />
      <Footer/>
    </div>
    </>
  )
}

export default App; 










