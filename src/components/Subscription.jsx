import { ArrowRight } from 'lucide-react'



const abonnements = [
  {
    nom: "Essentiel",
    vehicules: "Jusqu'à 75 véhicules / mois",
    hebergement: "500 000 FCFA",
    stockage: "10 Go",
    installation: "3 500 000 FCFA",
    annuel: "2 500 000 FCFA",
    mensuel: "208 333 FCFA",
  },
  {
    nom: "Standard",
    vehicules: "75 à 125 véhicules / mois",
    hebergement: "750 000 FCFA",
    stockage: "20 Go",
    installation: "4 500 000 FCFA",
    annuel: "3 500 000 FCFA",
    mensuel: "291 667 FCFA",
  },
  {
    nom: "Pro",
    vehicules: "125 à 200 véhicules / mois",
    hebergement: "1 000 000 FCFA",
    stockage: "30 Go",
    installation: "5 500 000 FCFA",
    annuel: "4 500 000 FCFA",
    mensuel: "375 000 FCFA",
  },
  {
    nom: "Premium",
    vehicules: "200 à 300 véhicules / mois",
    hebergement: "1 250 000 FCFA",
    stockage: "40 Go",
    installation: "6 500 000 FCFA",
    annuel: "5 500 000 FCFA",
    mensuel: "458 333 FCFA",
  },
  {
    nom: "Entreprise",
    vehicules: "400 véhicules / mois et plus",
    hebergement: "1 500 000 FCFA",
    stockage: "50 Go",
    installation: "7 500 000 FCFA",
    annuel: "6 500 000 FCFA",
    mensuel: "541 667 FCFA",
  },
];

function Subscription() {
  return (
    <section id="abonnements" className=" px-6 py-15 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">

        {/* En-tête */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[#F49220]">
            Nos abonnements
          </span>

          <h2 className="mb-5 text-3xl font-bold text-[#211345] md:text-4xl">
            Une formule adaptée à la taille de votre garage
          </h2>

          <p className="leading-7 text-gray-600">
            Découvrez nos différentes formules tarifaires et choisissez
            celle qui correspond au volume d'activité de votre atelier.
            Avec GarageDigit, bénéficiez d'un outil complet pour mieux
            gérer votre activité automobile.
          </p>
        </div>

        {/* Cartes des abonnements */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {abonnements.map((offre) => (
          <div key={offre.nom} className="flex flex-col rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <h3 className="mb-2 text-2xl font-bold text-[#211345]">
                {offre.nom}
              </h3>

              <p className="mb-6 text-sm text-gray-500">
                {offre.vehicules}
              </p>

              <div className="mb-6 border-b border-gray-200 pb-6">
                <p className="text-sm text-gray-500">
                  Abonnement annuel
                </p>

                <p className="mt-1 text-2xl font-bold text-[#211345]">
                  {offre.annuel}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Soit environ {offre.mensuel} / mois
                </p>
              </div>

              <div className="flex-grow space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-gray-600">Hébergement</span>
                  <span className="font-semibold text-gray-800">
                    {offre.hebergement}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-gray-600">Stockage</span>
                  <span className="font-semibold text-gray-800">
                    {offre.stockage}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-gray-600">
                    Installation et mise en service
                  </span>
                  <span className="font-semibold text-gray-800">
                    {offre.installation}
                  </span>
                </div>
              </div>

              <a href="#contact" className="mt-8 flex items-center justify-center gap-2 rounded-xl bg-[#F49220] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#211345]">
                <span>Choisir cette formule</span> <ArrowRight size={18} aria-hidden="true" /></a>
            </div>
          ))}
        </div>

        {/* Réductions */}
        <div className="mt-16 ">
          <h3 className="mb-8 text-center text-2xl font-bold text-[#211345]">
            Profitez de nos réductions
          </h3>

          <div className="grid gap-6 md:grid-cols-2 ">
            <div className="rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <span className="mb-4 inline-block text-3xl font-bold text-[#211345]">
                -5%
              </span>
              <h4 className="mb-2 text-xl font-bold text-[#211345]">
                Paiement annuel anticipé
              </h4>
              <p className="leading-7 text-gray-600">
                Bénéficiez de 5 % de réduction en réglant l'intégralité
                de votre abonnement annuel en une seule fois.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F49220] p-8 text-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <span className="mb-4 inline-block text-3xl font-bold text-white">
                -10%
              </span>
              <h4 className="mb-2 text-xl font-bold">
                Engagement de 3 ans
              </h4>
              <p className="leading-7 text-gray-200">
                Profitez de 10 % de réduction en réglant votre
                engagement de trois années en une seule fois.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Subscription;
