
import {
  Users,
  CarFront,
  Wrench,
  FileText,
  Package,
  CreditCard,
} from "lucide-react";

const services = [
  {
    icon: Users,
    title: "Gestion des clients",
    description:
      "Enregistrez et centralisez les informations de vos clients pour retrouver facilement leurs données.",
  },
  {
    icon: CarFront,
    title: "Suivi des véhicules",
    description:
      "Consultez les informations des véhicules et gardez un historique de leur prise en charge.",
  },
  {
    icon: Wrench,
    title: "Suivi des réparations",
    description:
      "Organisez et suivez les réparations effectuées sur chaque véhicule, de la prise en charge à la fin des travaux.",
  },
  {
    icon: FileText,
    title: "Devis et factures",
    description:
      "Établissez vos devis et factures pour assurer un meilleur suivi de vos prestations.",
  },
  {
    icon: Package,
    title: "Gestion du stock",
    description:
      "Suivez les pièces et les produits disponibles dans votre garage afin de mieux gérer votre stock.",
  },
  {
    icon: CreditCard,
    title: "Suivi des paiements",
    description:
      "Gardez une vue claire sur les paiements effectués et ceux qui restent à régler.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className=" px-6 py-15 md:px-12 lg:px-20    "
    >
      <div className="mx-auto max-w-7xl">

        {/* En-tête */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-[#F49220]">
            Nos services   
          </span>

          <h2 className="mb-5 text-3xl font-bold text-[#211345] md:text-4xl">
            Tous les outils essentiels pour simplifier la gestion de votre garage.
          </h2>

          <p className="text-base leading-7 text-gray-600">
            GarageDigit vous accompagne dans la gestion quotidienne de votre
            activité grâce à des fonctionnalités pensées pour les professionnels
            de l'automobile.
          </p>
        </div>

        {/* Cartes */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              
        <div
          key={index}
            className={`group rounded-2xl p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
            index % 2 === 0 ? "bg-white" : "bg-[#211345]"
            }`}>

            <div className= {`mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#211345]/10 transition-colors duration-300  ${
              index % 2 === 0 ? "bg-[#211345] "  : "bg-white "
            }`}>
              <Icon size={28} />
            </div>

            <h3 className={`mb-3 text-xl font-bold  ${
              index % 2 === 0 ? "text-[#211345]" : "text-white"
            }`}>
              {service.title}
            </h3>

            <p className={`text-sm leading-7 text-gray-600 ${
              index % 2 === 0 ? "text-gray-600" : "text-white"
            }`}>
              {service.description}
            </p>


            
        </div>

            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Services;
