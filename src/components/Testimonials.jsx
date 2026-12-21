import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Jean Dupont',
    role: 'Propriétaire de garage',
    image: '/images/img6.jpeg',
    rating: 5,
    message:
      'GarageDigit nous aide à mieux organiser les activités de notre garage et à suivre plus facilement nos opérations.',
  },
  {
    name: 'Paul Martin',
    role: 'Responsable de garage',
    image: '/images/img5.jpeg',
    rating: 4,
    message:
      "Grâce à GarageDigit, nous disposons d'un meilleur suivi de nos clients, de nos véhicules et de nos réparations.",
  },
  {
    name: 'Marc Bernard',
    role: 'Gérant de garage',
    image: '/images/img7.jpeg',
    rating: 4,
    message:
      'Une solution pratique qui facilite la gestion quotidienne de notre activité.',
  },

  {
    name: 'Sophie Durand',
    role: 'Gérante de garage',
    image: '/images/S_temoignages.jpeg',
    rating: 4,
    message:
      'Une solution pratique qui facilite la gestion quotidienne de notre activité.',
  }
]

export default function Testimonials() {
  return (
    <section
      id="temoignages"
      className=" md:px-12 lg:px-20  px-6 py-15   "
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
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
        </div>

        <div className="grid gap-5 md:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <article
  key={testimonial.name}
  className={`mx-auto flex aspect-square w-full max-w-sm flex-col items-center justify-center rounded-full px-10 py-8 text-center shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
    index % 2 === 0 ? 'bg-[#211345] text-white' : 'bg-[#211345] text-white'
  }`}
>
  <img
    src={testimonial.image}
    alt={`Portrait de ${testimonial.name}`}
    className="h-14 w-14 rounded-full object-cover"
    loading="lazy"
  />

  <h3 className="mt-3 font-bold ">{testimonial.name}</h3>
  <p className="text-sm ">{testimonial.role}</p>

  <blockquote className="mt-4 max-w-[16rem] text-sm leading-5 ">
    “{testimonial.message}”
  </blockquote>

  <div
    className="mt-4 flex gap-1"
    role="img"
    aria-label={`Note : ${testimonial.rating} étoiles sur 5`}
  >
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        aria-hidden="true"
        size={18}
        className={
          star <= testimonial.rating
            ? 'fill-yellow-500 text-yellow-500'
            : 'text-gray-300'
        }
      />
    ))}
  </div>
</article>
          ))}
        </div>
      </div>
    </section>
  )
}