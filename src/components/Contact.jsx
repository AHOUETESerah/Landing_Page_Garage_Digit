import { useState } from 'react'
import { ArrowRight, Mail, MapPin, Phone, Send, } from 'lucide-react'
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa'

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    telephone: '',
    sujet: '',
    message: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const subject = encodeURIComponent(
      `GarageDigit - ${formData.sujet}`,
    )

    const body = encodeURIComponent(
      `Nom : ${formData.nom}\n` +
      `E-mail : ${formData.email}\n` +
      `Téléphone : ${formData.telephone || 'Non renseigné'}\n` +
      `Sujet : ${formData.sujet}\n\n` +
      `Message :\n${formData.message}`,
    )

    window.location.href =
      `mailto:contact@dadigitall.com?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="px-6 py-15 text-[#211345] ">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#F49220]">
            Contact
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Parlons de votre garage !
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-gray-600">
            Vous souhaitez moderniser la gestion de votre garage automobile ?
            Notre équipe est disponible pour répondre à vos questions et vous
            accompagner dans la découverte de GarageDigit.
          </p>
        </div>

        <div className="grid items-stretch gap-10 lg:grid-cols-2">

          <div className="flex flex-col justify-between rounded-3xl bg-[#F49220] p-8 text-white md:p-10">

            <div>

              <h3 className="mb-4 text-2xl font-bold">
                Restons en contact
              </h3>

              <p className="mb-10 leading-relaxed text-white/75">
                Une question, un besoin d'information ou une demande de
                démonstration ? N'hésitez pas à nous contacter.
              </p>

              <div className="space-y-7">

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white/10 p-3">
                    <Mail size={22} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-sm text-white/60">Adresse e-mail</p>
                    <a href="mailto:contact@dadigitall.com" className="font-medium transition hover:text-[#211345]">
                      contact@dadigitall.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-white/10 p-3 transition group-hover:bg-white/20">
                    <Phone size={22} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-sm text-white/60">Téléphone</p>
                    <a href="tel:2290167086534" className="font-medium transition hover:text-[#211345]">
                      +229 01 67 08 65 34
                    </a>
                  </div>
                </div>
                

                <div className="flex items-start gap-4">
                
                  <div className="rounded-xl bg-white/10 p-3 transition group-hover:bg-white/20 ">
                    <MapPin size={22} aria-hidden="true" />
                  </div>

                  <div>
                    <p className="text-sm text-white/60">Adresse</p>
                    <p className="leading-relaxed">
                      1360, Rue 12.052 — Les Cocotiers
                      <br />
                      Cotonou, Bénin
                    </p>
                  </div>

                </div>
  
              </div>

            </div>

            <div className="mt-12">

              <p className="mb-4 font-semibold">
                Retrouvez-nous sur les réseaux sociaux
              </p>
              
              <div className="flex items-center gap-4">
              
                <a
                  href="https://www.facebook.com/profile.php?id=61593534561089"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook DA DIGIT ALL"
                  className="group flex items-center gap-4"
                >
                <div className="rounded-xl bg-white/10 p-3 transition group-hover:bg-white/20">
                  <FaFacebookF size={20} aria-hidden="true" />
                </div>
                
                </a>

                <a
                  href="https://wa.me/2290167086534"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4"
                >
                <div className="rounded-xl bg-white/10 p-3 transition group-hover:bg-white/20">
                  <FaWhatsapp size={20} aria-hidden="true" />
                </div> 
                </a>

              </div>

            </div>

          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm md:p-10">

            <h3 className="mb-3 text-2xl font-bold text-[#211345]">
              Envoyez-nous un message
            </h3>

            <p className="mb-8 text-sm text-gray-500">
              Remplissez le formulaire ci-dessous.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div>
                <label htmlFor="nom" className="mb-2 block text-sm font-semibold text-gray-700">
                  Nom complet
                </label>
                <input
                  id="nom"
                  type="text"
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Votre nom complet"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#F49220] focus:ring-2 focus:ring-[#F49220]/20"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                    Adresse e-mail
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="exemple@email.com"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#F49220] focus:ring-2 focus:ring-[#F49220]/20"
                  />
                </div>

                <div>
                  <label htmlFor="telephone" className="mb-2 block text-sm font-semibold text-gray-700">
                    Téléphone
                  </label>
                  <input
                    id="telephone"
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    placeholder="+229 ..."
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#F49220] focus:ring-2 focus:ring-[#F49220]/20"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sujet" className="mb-2 block text-sm font-semibold text-gray-700">
                  Sujet
                </label>
                <select
                  id="sujet"
                  name="sujet"
                  value={formData.sujet}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#F49220] focus:ring-2 focus:ring-[#F49220]/20"
                > 
                  <option value="">Choisissez un sujet</option>
                  <option value="Demande de démonstration">
                    Demande de démonstration
                  </option>
                  <option value="Informations sur les abonnements">
                    Informations sur les abonnements
                  </option>
                  <option value="Informations générales">
                    Informations générales
                  </option>
                  <option value="Autre demande">
                    Autre demande
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-700">
                  Votre message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  placeholder="Écrivez votre message ici..."
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#F49220] focus:ring-2 focus:ring-[#F49220]/20"
                />
              </div>

              <button type="submit" className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#211345] px-6 py-4 font-semibold text-white transition hover:bg-[#F49220] hover:text-[#211345]">
                Envoyer le message
                <Send size={18} aria-hidden="true" />
              </button>

            </form>

          </div>

        </div>

        
      </div>

    </section>
  )
}