import { useEffect, useState } from 'react'

const links = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Services', href: '#services' },
  { label: 'Aperçu', href: '#apercu' },
  { label: 'Témoignages', href: '#temoignages' },
  { label: 'Abonnements', href: '#abonnements' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [activeHref, setActiveHref] = useState('#accueil')

  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          )[0]

        if (visibleSection) {
          setActiveHref(`#${visibleSection.target.id}`)
        }
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed left-0 top-0 z-50 w-full bg-[#211345] text-white">
      <nav aria-label="Navigation principale" className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
      <h1 className="text-4xl font-bold text-white">
        Garage<span className="text-[#F49220]">Digit</span>
      </h1>

      <div className="flex flex-wrap gap-4">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActiveHref(link.href)}
            aria-current={activeHref === link.href ? 'location' : undefined}
            className={`transition-colors hover:text-[#F49220] ${
              activeHref === link.href
                ? 'font-semibold text-[#F49220]'
                : 'text-white'
              }`}
          >
              {link.label}
          </a>
          ))}
      </div>
      </nav>
    </header>
  )
}