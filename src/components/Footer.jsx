import { ArrowRight } from 'lucide-react'







export default function Footer() {
  return (
    <footer className="left-0 top-0 z-50 w-full bg-[#211345] text-white">
      

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center gap-3 border-t border-white/15 px-4 pt-6 pb-6 text-center text-sm text-gray-400 sm:mt-12 sm:flex-row sm:justify-between sm:px-6 sm:text-left">
        <p>© {new Date().getFullYear()} GarageDigit. Tous droits réservés.</p>

        <a
          href="#accueil"
          className="inline-flex items-center gap-2 transition hover:text-[#F49220]"
        >
          Retour en haut
          <ArrowRight size={16} aria-hidden="true" className="-rotate-90" />
        </a>
      </div>
    </footer>
  )
}