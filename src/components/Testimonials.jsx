import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Jean Dupont',
    role: 'Propriétaire de garage',
    image: '/images/img6.jpeg',
    rating: 5,
    message:
      'GarageDigit nous permet de mieux organiser les activités quotidiennes de notre garage.',
  },
  {
    name: 'Paul Martin',
    role: 'Responsable de garage',
    image: '/images/img5.jpeg',
    rating: 4,
    message:
      "Grâce à GarageDigit, le suivi des véhicules et des réparations est devenu plus simple.",
  },
  {
    name: 'Marc Bernard',
    role: 'Gérant de garage',
    image: '/images/img7.jpeg',
    rating: 4,
    message:
      'Une plateforme pratique qui nous fait gagner du temps au quotidien.',
  },
  {
    name: 'Sophie Durand',
    role: 'Gérante de garage',
    image: '/images/S_temoignages.jpeg',
    rating: 4,
    message:
      "Une solution simple et adaptée aux besoins des professionnels de l'automobile.",
  },
]

export default function Testimonials() {
  const trackRef = useRef(null)
  const groupRef = useRef(null)
  const offsetRef = useRef(0)
  const pendingShiftRef = useRef(0)
  const pausedRef = useRef(false)

  useEffect(() => {
    const track = trackRef.current
    const group = groupRef.current

    if (!track || !group) return

    let groupWidth = group.getBoundingClientRect().width
    let previousTime = 0
    let animationFrame

    function animate(time) {
      if (!previousTime) previousTime = time

      const elapsed = Math.min((time - previousTime) / 1000, 0.05)
      previousTime = time

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      let movement = 0

      if (!pausedRef.current && !prefersReducedMotion) {
        movement += 24 * elapsed
      }

      const pendingShift = pendingShiftRef.current
      const manualMovement =
        Math.sign(pendingShift) *
        Math.min(Math.abs(pendingShift), 500 * elapsed)

      pendingShiftRef.current -= manualMovement
      movement += manualMovement
      offsetRef.current += movement

      if (groupWidth > 0) {
        offsetRef.current =
          ((offsetRef.current % groupWidth) + groupWidth) % groupWidth
      }

      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`
      animationFrame = window.requestAnimationFrame(animate)
    }

    const resizeObserver = new ResizeObserver(() => {
      groupWidth = group.getBoundingClientRect().width
    })

    resizeObserver.observe(group)
    animationFrame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      resizeObserver.disconnect()
    }
  }, [])

  function moveByCard(direction) {
    const group = groupRef.current
    const card = group?.querySelector('[data-testimonial-card]')

    if (!group || !card) return

    const gap = Number.parseFloat(window.getComputedStyle(group).columnGap) || 0
    pendingShiftRef.current +=
      direction * (card.getBoundingClientRect().width + gap)
  }

  return (
    <section id="temoignages" className="px-6 py-15 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#F49220]">
            Témoignages
          </p>

          <h2 className="text-3xl font-bold text-[#211345] md:text-4xl">
            Ils nous font confiance
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Découvrez les expériences des professionnels qui utilisent
            GarageDigit au quotidien.
          </p>
        </header>

        <div
          className="relative mx-auto max-w-7xl"
          onPointerEnter={() => {
            pausedRef.current = true
          }}
          onPointerLeave={() => {
            pausedRef.current = false
          }}
        >
          <button
            type="button"
            onClick={() => moveByCard(-1)}
            aria-label="Témoignage précédent"
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 text-white shadow-lg transition hover:bg-[#F49220] sm:p-3"
          >
            <ChevronLeft aria-hidden="true" className="text-[#211345]" />
          </button>

          <div className="overflow-x-hidden ">
            <div ref={trackRef} className="flex w-max will-change-transform">
              {[0, 1].map((groupIndex) => (
                <div
                  key={groupIndex}
                  ref={groupIndex === 0 ? groupRef : null}
                  aria-hidden={groupIndex === 1}
                  className="flex shrink-0 gap-6 pr-6"
                >
                  {testimonials.map((testimonial) => (
                    <article
                      key={`${groupIndex}-${testimonial.name}`}
                      data-testimonial-card
                      className="flex aspect-square w-[200px] shrink-0 flex-col items-center justify-center rounded-full bg-[#211345] px-5 py-4 text-center text-white shadow-lg sm:w-[250px] sm:px-8 sm:py-6 lg:w-[280px]"
                    >
                      <img
                        src={testimonial.image}
                        alt={groupIndex === 0 ? `Portrait de ${testimonial.name}` : ''}
                        className="h-10 w-10 rounded-full object-cover sm:h-14 sm:w-14"
                        loading="lazy"
                      />

                      <h3 className="mt-2 text-sm font-bold sm:mt-3 sm:text-base">
                        {testimonial.name}
                      </h3>
                      <p className="text-xs text-white/75 sm:text-sm">
                        {testimonial.role}
                      </p>

                      <blockquote className="mt-2 max-w-[9rem] text-xs leading-4 sm:mt-4 sm:max-w-[14rem] sm:text-sm sm:leading-5">
                        “{testimonial.message}”
                      </blockquote>

                      <div
                        className="mt-2 flex gap-1 sm:mt-4"
                        role="img"
                        aria-label={`Note : ${testimonial.rating} étoiles sur 5`}
                      >
                        {Array.from({ length: 5 }, (_, starIndex) => (
                          <Star
                            key={starIndex}
                            aria-hidden="true"
                            size={16}
                            className={
                              starIndex < testimonial.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-white/40'
                            }
                          />
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => moveByCard(1)}
            aria-label="Témoignage suivant"
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white p-2 text-white shadow-lg transition hover:bg-[#F49220] sm:p-3"
          >
            <ChevronRight aria-hidden="true" className="text-[#211345]" />
          </button>
        </div>
      </div>
    </section>
  )
}