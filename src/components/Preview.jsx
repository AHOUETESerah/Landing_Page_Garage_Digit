import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

const screenshots = [
  {
    image: '/images/img8.png',
    alt: 'A',
  },
  {
    image: '/images/img9.png',
    alt: 'Écran de suivi des véhicules dans GarageDigit',
  },
  {
    image: '/images/img10.png',
    alt: 'Écran de suivi des réparations dans GarageDigit',
  },
  {
    image: '/images/img11.png',
    alt: 'Capture de l’application GarageDigit',
  },
  {
    image: '/images/img12.png',
    alt: 'Capture de l’application GarageDigit',
  },
  {
    image: '/images/img16.png',
    alt: 'Capture de l’application GarageDigit',
  },
  {
    image: '/images/img14.png',
    alt: 'Capture de l’application GarageDigit',
  },
  {
    image: '/images/img15.png',
    alt: 'Capture de l’application GarageDigit',
  },
]

export default function Preview() {
  const [selectedIndex, setSelectedIndex] = useState(null)

  useEffect(() => {
    if (selectedIndex === null) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      }

      if (event.key === 'ArrowRight') {
        setSelectedIndex((current) => (current + 1) % screenshots.length)
      }

      if (event.key === 'ArrowLeft') {
        setSelectedIndex(
          (current) => (current - 1 + screenshots.length) % screenshots.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex])

  const selectedScreenshot =
    selectedIndex === null ? null : screenshots[selectedIndex]

  return (
    <section id="apercu" className=" px-6 py-15 ">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-widest text-[#F49220]">
            Aperçu
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#211345] md:text-4xl">
            Découvrez GarageDigit en images
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Explorez les fonctionnalités clés de GarageDigit à travers ces
            captures d’écran.
          </p>
        </div>

        <div className="carousel-scene">
        <div className="carousel-ring">
          {screenshots.map((screenshot, index) => {
          const angle = (360 / screenshots.length) * index

          return (
            <article
                key={screenshot.image}
                className="carousel-card overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg"
                style={{
                transform: `translate(-50%, -50%) rotateY(${angle}deg) translateZ(var(--carousel-radius))`,
              }}>
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`Agrandir : ${screenshot.alt}`}
                className="block w-full cursor-zoom-in">

              <img
                src={screenshot.image}
                alt={screenshot.alt}
                className="aspect-video w-full object-fill "
                loading="lazy"/>

              </button>
            </article>
          )
    })}
  </div>
</div>
      </div>

      {selectedScreenshot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Capture d’écran agrandie"
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            className="relative"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedScreenshot.image}
              alt={selectedScreenshot.alt}
              className="max-h-[85vh] max-w-[90vw] object-contain"
            />

            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Fermer l’aperçu"
              className="absolute -right-3 -top-3 rounded-full bg-white p-2 text-[#211345] shadow hover:bg-gray-200"
            >
              <X aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (current) =>
                    (current - 1 + screenshots.length) % screenshots.length,
                )
              }
              aria-label="Capture précédente"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-3 text-[#211345] shadow hover:bg-gray-200"
            >
              <ArrowLeft aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setSelectedIndex(
                  (current) => (current + 1) % screenshots.length,
                )
              }
              aria-label="Capture suivante"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-3 text-[#211345] shadow hover:bg-gray-200"
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}