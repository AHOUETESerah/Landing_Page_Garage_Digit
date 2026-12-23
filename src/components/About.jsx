
export default function About() {
  return (
    <section id="a-propos" className="px-6 py-15 text-[#211345] ">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
        <div className="px-10">
          <img src="/images/img2.jpeg" alt="Voiture dans un garage automobile" className="h-72 w-full -rotate-5 rounded-2xl object-cover shadow-xl transition-transform duration-300 hover:rotate-0 md:h-[420px]"/>
        </div>

        <div>
          <p className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[#F49220]">
            À propos
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Une nouvelle façon de gérer et de faire évoluer votre garage.
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-700">
            GarageDigit est une solution numérique conçue 
          pour moderniser la gestion des garages automobiles. 
          Elle accompagne les professionnels dans l'organisation 
          et le suivi de leurs activités en leur offrant 
          un outil centralisé, pratique et adapté à leurs besoins. 
          Notre objectif est de simplifier les tâches quotidiennes, 
          d'améliorer le suivi des opérations et de permettre aux 
          responsables de garages de gagner en efficacité afin de mieux se 
          concentrer sur le développement de leur activité.
          </p>
        </div>
      </div>
    </section>
  )
}