"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Plane,
  Car,
  MapPin,
  Building,
  CheckCircle,
  Sparkles,
  Globe,
  Zap,
  Shield,
  FileText,
  Hotel,
  CarIcon,
  Map,
  PartyPopper,
} from "lucide-react"

export default function ServicesPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [hoveredAdditional, setHoveredAdditional] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#0a2342] py-16 text-white md:py-24 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-10 w-4 h-4 bg-[#d4af37] rounded-full animate-ping opacity-30"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-white rounded-full animate-pulse opacity-20"></div>
          <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-[#d4af37] rounded-full animate-bounce opacity-40"></div>
          <Sparkles className="absolute top-1/2 right-1/4 h-8 w-8 text-[#d4af37] animate-spin opacity-20" />
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`mx-auto max-w-3xl text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-5xl animate-pulse">
              Nos <span className="text-[#d4af37] animate-bounce">Services</span>
            </h1>
            <p
              className={`mb-6 text-lg text-gray-300 transition-all duration-1000 delay-300 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              Des solutions de transport et de voyage adaptées à tous vos besoins, que ce soit pour affaires ou loisirs
            </p>
          </div>
        </div>
      </section>

      {/* Transport Aérien */}
      <section id="aerien" className="py-16 md:py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-500/10 to-transparent rounded-full animate-pulse"></div>
          <Plane className="absolute top-10 right-10 h-24 w-24 text-blue-500 opacity-5 animate-bounce" />
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`grid gap-12 lg:grid-cols-2 group transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            onMouseEnter={() => setHoveredService(0)}
            onMouseLeave={() => setHoveredService(null)}
          >
            <div className="flex flex-col justify-center group-hover:translate-x-2 transition-transform duration-500">
              <div className="mb-4 inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-sm text-blue-700 animate-bounce">
                <Plane className="mr-2 h-4 w-4 animate-pulse" />
                Transport Aérien
              </div>
              <h2
                className={`mb-4 text-3xl font-bold tracking-tight transition-colors duration-300 ${
                  hoveredService === 0 ? "text-blue-600" : ""
                }`}
              >
                Voyagez en toute sérénité
              </h2>
              <p className="mb-6 text-muted-foreground group-hover:translate-x-1 transition-transform duration-300">
                Notre service de transport aérien vous offre une assistance complète pour vos voyages en avion, de la
                réservation de billets jusqu'à l'embarquement.
              </p>
              <ul className="mb-8 space-y-3">
                {[
                  "Réservation de billets aux meilleurs tarifs",
                  "Assistance pour les formalités d'immigration et de visa",
                  "Visa à la demande pour toutes destinations",
                  "Accompagnement jusqu'à l'embarquement",
                  "Gestion des bagages et des correspondances",
                  "Service VIP disponible sur demande",
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-start hover:translate-x-2 transition-transform duration-300 delay-${
                      index * 100
                    }`}
                  >
                    <CheckCircle
                      className={`mr-2 h-5 w-5 text-primary transition-all duration-300 ${
                        hoveredService === 0 ? "scale-125 rotate-12" : ""
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`w-fit hover:scale-110 transition-all duration-300 ${
                  hoveredService === 0 ? "bg-blue-600 hover:bg-blue-700" : ""
                }`}
              >
                <Link href="/reservation?service=aerien">Réserver maintenant</Link>
              </Button>
            </div>
            <div
              className={`relative h-[400px] overflow-hidden rounded-lg lg:h-auto transition-all duration-700 ${
                hoveredService === 0 ? "scale-105 rotate-1 shadow-2xl" : ""
              }`}
            >
              <Image
                src="/services/air-transport.jpeg"
                alt="Transport Aérien"
                fill
                className={`object-cover transition-transform duration-700 ${hoveredService === 0 ? "scale-110" : ""}`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent transition-opacity duration-500 ${
                  hoveredService === 0 ? "opacity-100" : "opacity-0"
                }`}
              ></div>

              {/* Floating elements */}
              {hoveredService === 0 && (
                <>
                  <div className="absolute top-4 right-4 w-3 h-3 bg-[#d4af37] rounded-full animate-ping"></div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full animate-bounce"></div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Co-voiturage Interurbain */}
      <section id="covoiturage" className="bg-gray-50 py-16 md:py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute bottom-1/4 right-1/4 w-28 h-28 bg-gradient-to-l from-green-500/10 to-transparent rounded-full animate-ping"></div>
          <Car className="absolute bottom-10 left-10 h-20 w-20 text-green-500 opacity-5 animate-pulse" />
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`grid gap-12 lg:grid-cols-2 group transition-all duration-1000 delay-300 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            onMouseEnter={() => setHoveredService(1)}
            onMouseLeave={() => setHoveredService(null)}
          >
            <div
              className={`order-2 relative h-[400px] overflow-hidden rounded-lg lg:order-1 lg:h-auto transition-all duration-700 ${
                hoveredService === 1 ? "scale-105 -rotate-1 shadow-2xl" : ""
              }`}
            >
              <Image
                src="/services/carpooling.jpeg"
                alt="Co-voiturage Interurbain"
                fill
                className={`object-cover transition-transform duration-700 ${hoveredService === 1 ? "scale-110" : ""}`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-green-600/20 to-transparent transition-opacity duration-500 ${
                  hoveredService === 1 ? "opacity-100" : "opacity-0"
                }`}
              ></div>

              {/* Floating elements */}
              {hoveredService === 1 && (
                <>
                  <div className="absolute top-4 left-4 w-3 h-3 bg-green-500 rounded-full animate-ping"></div>
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-[#d4af37] rounded-full animate-bounce"></div>
                </>
              )}
            </div>
            <div className="order-1 flex flex-col justify-center lg:order-2 group-hover:-translate-x-2 transition-transform duration-500">
              <div className="mb-4 inline-flex items-center rounded-full bg-green-100 px-4 py-2 text-sm text-green-700 animate-bounce">
                <Car className="mr-2 h-4 w-4 animate-pulse" />
                Co-voiturage Interurbain
              </div>
              <h2
                className={`mb-4 text-3xl font-bold tracking-tight transition-colors duration-300 ${
                  hoveredService === 1 ? "text-green-600" : ""
                }`}
              >
                Économique et écologique
              </h2>
              <p className="mb-6 text-muted-foreground group-hover:-translate-x-1 transition-transform duration-300">
                Notre service de co-voiturage interurbain vous permet de voyager entre les villes de manière conviviale
                et économique, dans un esprit de partage et de sécurité maximale.
              </p>
              <ul className="mb-8 space-y-3">
                {[
                  "Convivialité : Voyagez dans une ambiance chaleureuse",
                  "Économique : Tarifs avantageux pour tous",
                  "Sécurité : Véhicules contrôlés et chauffeurs certifiés",
                  "Partage : Rencontrez d'autres voyageurs",
                  "Horaires flexibles adaptés à vos besoins",
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-start hover:-translate-x-2 transition-transform duration-300 delay-${
                      index * 100
                    }`}
                  >
                    <CheckCircle
                      className={`mr-2 h-5 w-5 text-primary transition-all duration-300 ${
                        hoveredService === 1 ? "scale-125 rotate-12" : ""
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`w-fit hover:scale-110 transition-all duration-300 ${
                  hoveredService === 1 ? "bg-green-600 hover:bg-green-700" : ""
                }`}
              >
                <Link href="/reservation?service=covoiturage">Réserver maintenant</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Transport Urbain */}
      <section id="urbain" className="py-16 md:py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/3 right-1/3 w-36 h-36 bg-gradient-to-r from-purple-500/10 to-transparent rounded-full animate-pulse"></div>
          <Building className="absolute top-20 left-20 h-16 w-16 text-purple-500 opacity-5 animate-bounce" />
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`grid gap-12 lg:grid-cols-2 group transition-all duration-1000 delay-600 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            onMouseEnter={() => setHoveredService(2)}
            onMouseLeave={() => setHoveredService(null)}
          >
            <div className="flex flex-col justify-center group-hover:translate-x-2 transition-transform duration-500">
              <div className="mb-4 inline-flex items-center rounded-full bg-purple-100 px-4 py-2 text-sm text-purple-700 animate-bounce">
                <Building className="mr-2 h-4 w-4 animate-pulse" />
                Transport Urbain
              </div>
              <h2
                className={`mb-4 text-3xl font-bold tracking-tight transition-colors duration-300 ${
                  hoveredService === 2 ? "text-purple-600" : ""
                }`}
              >
                Déplacements locaux simplifiés
              </h2>
              <p className="mb-6 text-muted-foreground group-hover:translate-x-1 transition-transform duration-300">
                Notre service de transport urbain vous permet de vous déplacer facilement dans la ville avec nos
                déplacements VIP, disponibles 24h/24 de 4h du matin à minuit.
              </p>
              <ul className="mb-8 space-y-3">
                {[
                  "Service de navette depuis/vers l'aéroport",
                  "Déplacements VIP avec véhicules de luxe",
                  "Disponible de 4h à 24h tous les jours",
                  "Location de véhicules avec chauffeur",
                  "Circuits touristiques dans la ville",
                  "Transport pour événements spéciaux",
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-start hover:translate-x-2 transition-transform duration-300 delay-${
                      index * 100
                    }`}
                  >
                    <CheckCircle
                      className={`mr-2 h-5 w-5 text-primary transition-all duration-300 ${
                        hoveredService === 2 ? "scale-125 rotate-12" : ""
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`w-fit hover:scale-110 transition-all duration-300 ${
                  hoveredService === 2 ? "bg-purple-600 hover:bg-purple-700" : ""
                }`}
              >
                <Link href="/reservation?service=urbain">Réserver maintenant</Link>
              </Button>
            </div>
            <div
              className={`relative h-[400px] overflow-hidden rounded-lg lg:h-auto transition-all duration-700 ${
                hoveredService === 2 ? "scale-105 rotate-1 shadow-2xl" : ""
              }`}
            >
              <Image
                src="/services/urban-transport.jpeg"
                alt="Transport Urbain"
                fill
                className={`object-cover transition-transform duration-700 ${hoveredService === 2 ? "scale-110" : ""}`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent transition-opacity duration-500 ${
                  hoveredService === 2 ? "opacity-100" : "opacity-0"
                }`}
              ></div>

              {/* Floating elements */}
              {hoveredService === 2 && (
                <>
                  <div className="absolute top-4 right-4 w-3 h-3 bg-purple-500 rounded-full animate-ping"></div>
                  <div className="absolute bottom-4 left-4 w-2 h-2 bg-[#d4af37] rounded-full animate-bounce"></div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Séjours & Circuits */}
      <section id="sejours" className="bg-gray-50 py-16 md:py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute bottom-1/3 left-1/3 w-40 h-40 bg-gradient-to-r from-orange-500/10 to-transparent rounded-full animate-ping"></div>
          <MapPin className="absolute bottom-20 right-20 h-18 w-18 text-orange-500 opacity-5 animate-pulse" />
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`grid gap-12 lg:grid-cols-2 group transition-all duration-1000 delay-900 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
            onMouseEnter={() => setHoveredService(3)}
            onMouseLeave={() => setHoveredService(null)}
          >
            <div
              className={`order-2 relative h-[400px] overflow-hidden rounded-lg lg:order-1 lg:h-auto transition-all duration-700 ${
                hoveredService === 3 ? "scale-105 -rotate-1 shadow-2xl" : ""
              }`}
            >
              <Image
                src="/services/tours.jpeg"
                alt="Séjours & Circuits"
                fill
                className={`object-cover transition-transform duration-700 ${hoveredService === 3 ? "scale-110" : ""}`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-orange-600/20 to-transparent transition-opacity duration-500 ${
                  hoveredService === 3 ? "opacity-100" : "opacity-0"
                }`}
              ></div>

              {/* Floating elements */}
              {hoveredService === 3 && (
                <>
                  <div className="absolute top-4 left-4 w-3 h-3 bg-orange-500 rounded-full animate-ping"></div>
                  <div className="absolute bottom-4 right-4 w-2 h-2 bg-[#d4af37] rounded-full animate-bounce"></div>
                </>
              )}
            </div>
            <div className="order-1 flex flex-col justify-center lg:order-2 group-hover:-translate-x-2 transition-transform duration-500">
              <div className="mb-4 inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm text-orange-700 animate-bounce">
                <MapPin className="mr-2 h-4 w-4 animate-pulse" />
                Séjours & Circuits
              </div>
              <h2
                className={`mb-4 text-3xl font-bold tracking-tight transition-colors duration-300 ${
                  hoveredService === 3 ? "text-orange-600" : ""
                }`}
              >
                Expériences de voyage sur mesure
              </h2>
              <p className="mb-6 text-muted-foreground group-hover:-translate-x-1 transition-transform duration-300">
                Nos séjours et circuits touristiques sont conçus pour vous offrir des expériences authentiques et
                mémorables, adaptées à vos intérêts et à votre budget.
              </p>
              <ul className="mb-8 space-y-3">
                {[
                  "Circuits culturels et historiques",
                  "Voyages d'affaires organisés",
                  "Découvertes culinaires et gastronomiques",
                  "Séjours balnéaires et de détente",
                  "Excursions et activités personnalisées",
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-start hover:-translate-x-2 transition-transform duration-300 delay-${
                      index * 100
                    }`}
                  >
                    <CheckCircle
                      className={`mr-2 h-5 w-5 text-primary transition-all duration-300 ${
                        hoveredService === 3 ? "scale-125 rotate-12" : ""
                      }`}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`w-fit hover:scale-110 transition-all duration-300 ${
                  hoveredService === 3 ? "bg-orange-600 hover:bg-orange-700" : ""
                }`}
              >
                <Link href="/reservation?service=sejours">Réserver maintenant</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Vedette: Dubai */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <Globe className="absolute top-1/4 right-1/4 h-40 w-40 text-[#d4af37] opacity-5 animate-spin" />
          <Zap className="absolute bottom-1/4 left-1/4 h-12 w-12 text-[#009173] opacity-10 animate-pulse" />
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`mb-12 text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl animate-pulse">
              Destination Vedette: <span className="text-[#d4af37]">Dubaï</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Découvrez le luxe et la modernité de cette destination exceptionnelle
            </p>
          </div>
          <div
            className={`relative mx-auto h-[500px] max-w-5xl overflow-hidden rounded-lg group transition-all duration-1000 delay-500 hover:scale-105 hover:shadow-2xl ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <Image
              src="/destinations/dubai.jpeg"
              alt="Dubai"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent group-hover:from-black/80 transition-all duration-500"></div>

            {/* Floating elements on hover */}
            <div className="absolute top-4 right-4 w-4 h-4 bg-[#d4af37] rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
            <div className="absolute top-8 right-8 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-200"></div>

            <div className="absolute bottom-0 left-0 p-8 text-white group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="mb-2 text-3xl font-bold group-hover:text-[#d4af37] transition-colors duration-300">
                Dubaï, Émirats Arabes Unis
              </h3>
              <p className="mb-4 max-w-2xl text-lg group-hover:translate-x-2 transition-transform duration-300">
                Luxe et modernité au cœur du désert. Découvrez les gratte-ciels impressionnants, les centres commerciaux
                gigantesques et les expériences uniques que cette ville futuriste a à offrir.
              </p>
              <Button
                asChild
                className="bg-[#d4af37] text-black hover:bg-[#d4af37]/90 hover:scale-110 transition-all duration-300 hover:rotate-1"
              >
                <Link href="/destinations/dubai-eau">Explorer cette destination</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Additionnels */}
      <section className="bg-gray-50 py-16 md:py-24 relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/3 left-1/3 w-44 h-44 bg-gradient-to-r from-[#009173]/5 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/3 w-32 h-32 bg-gradient-to-l from-[#d4af37]/5 to-transparent rounded-full animate-pulse"></div>
        </div>

        <div className="container px-4 md:px-6 relative z-10 max-w-[1400px] mx-auto">
          <div
            className={`mb-12 text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">
              Services <span className="text-[#009173] animate-pulse">Additionnels</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Pour rendre votre voyage encore plus agréable et sans souci
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
            {[
              {
                title: "Assurance Voyage",
                desc: "Voyagez l'esprit tranquille avec nos offres d'assurance voyage complètes, couvrant les annulations, les soins médicaux et les bagages.",
                link: "/services/assurance",
                icon: Shield,
                color: "border-[#009173]",
                bgColor: "bg-[#009173]/10",
              },
              {
                title: "Assistance Visa",
                desc: "Nous vous aidons à obtenir les visas nécessaires pour vos destinations, en simplifiant les démarches administratives.",
                link: "/services/visa",
                icon: FileText,
                color: "border-[#009173]",
                bgColor: "bg-[#009173]/10",
              },
              {
                title: "Hébergement",
                desc: "Nous sélectionnons les meilleurs hôtels et hébergements pour votre séjour, adaptés à votre budget et à vos préférences.",
                link: "/services/hebergement",
                icon: Hotel,
                color: "border-[#009173]",
                bgColor: "bg-[#009173]/10",
              },
              {
                title: "Location de Voiture",
                desc: "Profitez de notre service de location de voiture pour explorer votre destination à votre rythme.",
                link: "/services/location",
                icon: CarIcon,
                color: "border-[#009173]",
                bgColor: "bg-[#009173]/10",
              },
              {
                title: "Guides Touristiques",
                desc: "Nos guides expérimentés vous font découvrir les trésors cachés et l'histoire de chaque destination.",
                link: "/services/guides",
                icon: Map,
                color: "border-[#009173]",
                bgColor: "bg-[#009173]/10",
              },
              {
                title: "Événements Spéciaux",
                desc: "Organisation de voyages pour événements spéciaux : mariages, conférences, séminaires d'entreprise.",
                link: "/services/evenements",
                icon: PartyPopper,
                color: "border-[#009173]",
                bgColor: "bg-[#009173]/10",
              },
            ].map((service, index) => (
              <div
                key={index}
                className={`group bg-white border-l-4 ${service.color} rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-x-2 cursor-pointer ${
                  isVisible ? `translate-y-0 opacity-100 delay-${index * 100}` : "translate-y-10 opacity-0"
                }`}
                onMouseEnter={() => setHoveredAdditional(index)}
                onMouseLeave={() => setHoveredAdditional(null)}
              >
                <div className="p-6 flex gap-6">
                  {/* Icon section */}
                  <div
                    className={`flex-shrink-0 w-16 h-16 ${service.bgColor} rounded-lg flex items-center justify-center transition-all duration-300 ${
                      hoveredAdditional === index ? "scale-110 rotate-6" : ""
                    }`}
                  >
                    <service.icon className="w-8 h-8 text-[#009173]" strokeWidth={1.5} />
                  </div>

                  {/* Content section */}
                  <div className="flex-1">
                    <h3
                      className={`mb-2 text-xl font-bold transition-colors duration-300 ${
                        hoveredAdditional === index ? "text-[#009173]" : "text-gray-900"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">{service.desc}</p>
                    <Link
                      href={service.link}
                      className={`inline-flex items-center text-sm font-medium text-[#009173] hover:text-[#007a60] transition-all duration-300 ${
                        hoveredAdditional === index ? "translate-x-2" : ""
                      }`}
                    >
                      En savoir plus
                      <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="navy-bg py-16 text-white md:py-24 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-20 w-6 h-6 bg-[#d4af37] rounded-full animate-ping opacity-30"></div>
          <div className="absolute top-40 right-40 w-4 h-4 bg-white rounded-full animate-bounce opacity-20"></div>
          <div className="absolute bottom-20 left-1/3 w-8 h-8 bg-[#d4af37] rounded-full animate-pulse opacity-25"></div>
          <div className="absolute bottom-40 right-20 w-5 h-5 bg-white rounded-full animate-ping opacity-15"></div>
        </div>

        <div className="container px-4 md:px-6 relative z-10">
          <div
            className={`mx-auto max-w-3xl text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl animate-pulse">
              Prêt à réserver votre prochain voyage ?
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Contactez-nous dès aujourd'hui pour bénéficier de nos services personnalisés
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-[#d4af37] text-black hover:bg-[#d4af37]/90 hover:scale-110 transition-all duration-300 hover:rotate-1"
              >
                <Link href="/reservation">Réserver maintenant</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white bg-transparent text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 hover:-rotate-1"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
