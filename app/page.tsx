"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Plane, Bus, Building2, MapPin } from "lucide-react"
import HeroSlider from "@/components/hero-slider"
import PromoPopup from "@/components/promo-popup"

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [hoveredDestination, setHoveredDestination] = useState<number | null>(null)

  return (
    <>
      <PromoPopup />

      <div className="relative overflow-hidden">
        <HeroSlider />
        <div className="absolute top-20 left-10 w-4 h-4 bg-[#d4af37] rounded-full animate-ping opacity-30"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-white rounded-full animate-pulse opacity-20"></div>
        <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-[#d4af37] rounded-full animate-bounce opacity-40"></div>
      </div>

      <section className="py-12 bg-white">
        <div className="container px-2 md:px-4 max-w-[1600px]">
          <div className="mb-16 text-center">
            <h2 className="text-[2.75rem] font-bold tracking-tight leading-tight mb-4">
              Nos <span className="text-[#009173]">Services</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Des solutions de transport et de voyage adaptées à tous vos besoins
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Plane,
                title: "Transport Aérien",
                desc: "Voyagez en toute sérénité avec notre assistance complète pour vos vols internationaux et domestiques.",
                image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80",
              },
              {
                icon: Bus,
                title: "Co-voiturage Interurbain",
                desc: "Économique et convivial, voyagez entre les villes dans un esprit de partage et de sécurité.",
                image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
              },
              {
                icon: Building2,
                title: "Transport Urbain",
                desc: "Déplacements VIP dans la ville, disponibles de 4h à 24h pour tous vos besoins locaux.",
                image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
              },
              {
                icon: MapPin,
                title: "Séjours & Circuits",
                desc: "Expériences de voyage sur mesure, circuits culturels et découvertes authentiques.",
                image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="relative h-[520px] overflow-visible transition-all duration-300 group"
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className="relative h-[330px] overflow-hidden rounded-t-xl">
                  <Image
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <div className="absolute bottom-6 left-6 right-6 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] flex flex-col items-center justify-start px-8 py-8 min-h-[220px] max-h-[220px]">
                  <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                    <div className="w-[80px] h-[80px] rounded-full bg-[#009173] flex items-center justify-center shadow-lg">
                      <service.icon className="h-9 w-9 text-white" strokeWidth={2} />
                    </div>
                  </div>

                  <div className="text-center pt-2 w-full">
                    <h3 className="mb-3 text-[1.3rem] font-bold text-[#2c4058] tracking-tight leading-tight h-[3rem] line-clamp-2">
                      {service.title}
                    </h3>
                    <p className="text-[0.9rem] text-gray-600 leading-relaxed h-[4.05rem] line-clamp-3 overflow-hidden mb-4">
                      {service.desc}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-[#009173] text-[#009173] hover:bg-[#009173] hover:text-white transition-all duration-300 bg-transparent"
                    >
                      En savoir plus
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-gray-50 via-white to-gray-50 py-12 md:py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-10 right-10 w-8 h-8 bg-[#009173] opacity-10 rounded-full animate-ping"></div>
          <div className="absolute bottom-10 left-10 w-6 h-6 bg-[#d4af37] opacity-15 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-[#009173] opacity-8 rounded-full animate-bounce"></div>
        </div>

        <div className="container px-4 md:px-6 mx-auto max-w-[1600px] relative z-10">
          <div className="mb-16 text-center relative">
            <div className="inline-block relative">
              <h2 className="mb-3 text-4xl md:text-5xl font-bold tracking-tight">
                Destinations{" "}
                <span className="text-[#009173] relative">
                  Populaires
                  <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#009173] to-[#d4af37] rounded-full"></div>
                </span>
              </h2>
            </div>
            <p className="mx-auto max-w-2xl text-gray-600 text-lg mt-4">
              Découvrez nos destinations les plus prisées et laissez-vous inspirer pour votre prochain voyage
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mx-auto">
            {destinations.map((destination, index) => (
              <Link
                key={index}
                href={`/destinations/${destination.slug}`}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
                onMouseEnter={() => setHoveredDestination(index)}
                onMouseLeave={() => setHoveredDestination(null)}
              >
                {/* Image container */}
                <div className="relative h-80 w-full overflow-hidden">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />

                  {/* Corner accent */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-[#d4af37] opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"></div>

                  {/* Floating elements on hover */}
                  {hoveredDestination === index && (
                    <>
                      <div className="absolute top-6 right-6 w-2 h-2 bg-[#d4af37] rounded-full animate-ping"></div>
                      <div className="absolute bottom-6 left-6 w-3 h-3 bg-white rounded-full animate-pulse opacity-60"></div>
                    </>
                  )}
                </div>

                {/* Content overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  {/* Location badge */}
                  <div className="mb-3 inline-flex items-center self-start">
                    <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-1.5 text-white text-sm font-medium transition-all duration-300 group-hover:bg-[#009173] group-hover:border-[#009173]">
                      <MapPin className="inline-block w-3.5 h-3.5 mr-1.5" />
                      <span>{destination.name.split(",")[1]?.trim() || "Destination"}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#d4af37]">
                    {destination.name.split(",")[0]}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-200 text-sm md:text-base mb-4 transition-all duration-300 group-hover:translate-x-2 opacity-90">
                    {destination.description}
                  </p>

                  {/* Action button */}
                  <div className="flex items-center text-white font-medium text-sm transition-all duration-300 group-hover:translate-x-3">
                    <span className="mr-2">Explorer</span>
                    <div className="w-8 h-8 rounded-full bg-[#d4af37] flex items-center justify-center transition-all duration-300 group-hover:w-10 group-hover:h-10">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Decorative border on hover */}
                <div className="absolute inset-0 border-2 border-[#009173] opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-500 pointer-events-none"></div>
              </Link>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Button
              asChild
              size="lg"
              className="bg-[#009173] text-white hover:bg-[#007a5f] hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl px-8 py-6 text-base rounded-xl relative overflow-hidden group"
            >
              <Link href="/destinations">
                <span className="relative z-10">Voir toutes les destinations</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#d4af37] to-[#009173] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-8 w-20 h-20 bg-[#009173] opacity-5 rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 right-8 w-16 h-16 bg-[#d4af37] opacity-5 rounded-full animate-bounce"></div>
        </div>

        <div className="container px-4 md:px-6 mx-auto max-w-[1600px] relative z-10">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">
              Ce que disent nos <span className="text-[#009173]">clients</span>
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Découvrez les expériences de voyage de nos clients satisfaits
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mx-auto justify-items-center max-w-5xl">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="testimonial-card transition-all duration-700 hover:shadow-2xl hover:-translate-y-3 hover:rotate-1 hover:bg-transparent group max-w-xs w-full"
              >
                <CardContent className="p-6 relative overflow-hidden">
                  <div className="mb-4 flex relative z-10">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 fill-[#d4af37] text-[#d4af37] transition-all duration-300 delay-${i * 100} group-hover:scale-125 group-hover:rotate-12`}
                      />
                    ))}
                  </div>
                  <p className="mb-4 italic text-muted-foreground group-hover:text-gray-700 transition-colors duration-300 relative z-10">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center relative z-10">
                    <div className="mr-4 h-10 w-10 overflow-hidden rounded-full bg-gray-200 group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="group-hover:translate-x-2 transition-transform duration-300">
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="navy-bg py-12 text-white md:py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-20 left-20 w-6 h-6 bg-[#d4af37] rounded-full animate-ping opacity-30"></div>
          <div className="absolute top-40 right-40 w-4 h-4 bg-white rounded-full animate-bounce opacity-20"></div>
          <div className="absolute bottom-20 left-1/3 w-8 h-8 bg-[#d4af37] rounded-full animate-pulse opacity-25"></div>
          <div className="absolute bottom-40 right-20 w-5 h-5 bg-white rounded-full animate-ping opacity-15"></div>
        </div>

        <div className="container px-4 md:px-6 mx-auto max-w-[1600px] relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Prêt à vivre une expérience de voyage inoubliable ?
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Contactez-nous dès aujourd'hui pour planifier votre prochain voyage avec WALEBO Voyages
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

const destinations = [
  {
    name: "Paris, France",
    description: "La ville de l'amour et de la lumière",
    image: "/destinations/paris.jpg",
    slug: "paris-france",
  },
  {
    name: "Marrakech, Maroc",
    description: "Couleurs et saveurs d'Orient",
    image: "/destinations/marrakech.jpg",
    slug: "marrakech-maroc",
  },
  {
    name: "Dakar, Sénégal",
    description: "Perle de l'Afrique de l'Ouest",
    image: "/destinations/dakar.png",
    slug: "dakar-senegal",
  },
  {
    name: "Abidjan, Côte d'Ivoire",
    description: "La perle des lagunes",
    image: "/destinations/abidjan.jpg",
    slug: "abidjan-cote-ivoire",
  },
  {
    name: "Dubaï, Émirats Arabes Unis",
    description: "Luxe et modernité au cœur du désert",
    image: "/images/dubai-skyline-with-large-building-foreground-city.jpeg",
    slug: "dubai-eau",
  },
  {
    name: "Kinshasa, RDC",
    description: "Vibrance et culture au bord du fleuve Congo",
    image: "/images/kinkasha.jpeg",
    slug: "kinshasa-rdc",
  },
]

const testimonials = [
  {
    name: "Sophie M.",
    location: "Paris, France",
    text: "Mon voyage à Marrakech organisé par WALEBO Voyages a été parfait du début à la fin. L'assistance pour les billets d'avion et l'accueil sur place étaient impeccables.",
    avatar:
      "/images/fashionable-positive-young-african-woman-model-stylish-red-suit-jacket-with-cup-coffee-walks-near-vintage-building-city-trendy-cheerful-black-girl-with-cute-smile-enjoys-drink-walk.jpeg",
  },
  {
    name: "Jean K.",
    location: "Abidjan, Côte d'Ivoire",
    text: "Le service de co-voiturage interurbain est très pratique et économique. Les chauffeurs sont professionnels et les véhicules confortables.",
    avatar: "/images/portrait-handsome-african-businessman-outdoors-wearing-suit.jpeg",
  },
  {
    name: "Aminata D.",
    location: "Dakar, Sénégal",
    text: "Notre circuit touristique au Maroc était parfaitement organisé. Les guides étaient compétents et les hébergements de qualité. Je recommande vivement !",
    avatar: "/images/portrait-young-modern-muslim-afro-beauty-wearing-traditional-islamic-clothes-plastic-pink.jpeg",
  },
]
