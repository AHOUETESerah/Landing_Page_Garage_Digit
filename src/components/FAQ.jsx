import { Plus } from 'lucide-react'

const questions = [
  {
    question: 'À qui s’adresse GarageDigit ?',
    answer:
      'GarageDigit est une application destinée aux garages automobiles pour les accompagner dans la gestion de leurs activités.',
  },
  {
    question: 'Que peut-on gérer avec GarageDigit ?',
    answer:
      'L’application permet notamment de suivre les clients, les véhicules et les réparations, ainsi que de gérer les devis, les factures, le stock et les paiements.',
  },
  {
    question: 'Comment choisir une formule d’abonnement ?',
    answer:
      'Les formules sont établies selon le volume moyen de véhicules enregistrés par mois. Consultez la section Abonnements pour comparer les offres.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="px-6 py-15 text-[#211345] md:px-12">
      <div className="mx-auto max-w-4xl  ">
        <header className="mb-10 text-center">
          <p className="font-semibold uppercase tracking-widest text-[#F49220]">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Vous avez des questions ?
          </h2>

          <p className="leading-7 text-gray-600">
            Retrouvez ici les réponses aux questions les plus fréquentes
            concernant notre plateforme et nos offres.
          </p>
        </header>

        <div className="space-y-4 ">
          {questions.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-[#211345]/15 bg-white/70 p-5 drop-shadow-stone-500   transition hover:shadow-md"
            >  
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold ">
                {item.question}
                <Plus
                  aria-hidden="true"
                  className="shrink-0 text-[#F49220] transition-transform group-open:rotate-45"
                />
              </summary>

              <p className="mt-4 leading-7 text-slate-700">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}