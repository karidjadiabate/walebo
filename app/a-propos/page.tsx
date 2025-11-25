"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield, Users, Globe, ThumbsUp, Utensils, ArrowRight } from "lucide-react"

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredValue, setHoveredValue] = useState<number | null>(null)
  const [hoveredTeamMember, setHoveredTeamMember] = useState<number | null>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a2342] py-24 md:py-32">
        <div className="container mx-auto max-w-[1600px] px-4 md:px-6">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-5xl font-light tracking-tight text-white md:text-7xl">
              À propos de <span className="font-bold text-[#009173]">WALEBO</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300 md:text-xl">
              Votre partenaire de confiance pour tous vos voyages depuis plus de 10 ans
            </p>
          </div>
        </div>

        {/* Subtle decorative elements */}
        <div className="absolute top-1/4 right-10 h-32 w-32 rounded-full bg-[#009173]/5"></div>
        <div className="absolute bottom-1/4 left-10 h-24 w-24 rounded-full bg-[#d4af37]/5"></div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto max-w-[1600px] px-4 md:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="relative h-[500px] overflow-hidden rounded-lg">
              <Image src="/about/history.jpeg" alt="Histoire de WALEBO Voyages" fill className="object-cover" />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl">
                Notre <span className="font-bold text-[#009173]">Histoire</span>
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                <p>
                  Fondée par d'anciens élèves et étudiants de l'INP HB de Yamoussoukro, WALEBO Voyages est votre agence
                  spécialisée dans l'organisation de voyages et de séjours touristiques sur mesure.
                </p>
                <p>
                  Que ce soit en Transport Urbain, Co-voiturage Inter-Urbain ou Transport Aérien, WALEBO Voyages vous
                  accompagne pas à pas et met un point d'honneur à offrir des expériences inoubliables, alliant Culture,
                  Confort, Sécurité, Découverte Culinaire et Sérénité.
                </p>
                <p>
                  Vous planifiez des escapades locales, des circuits « découverte » ou des séjours d'affaires
                  internationaux, nous concevons des itinéraires adaptés à vos besoins et à vos budgets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20 md:py-24 mt-8">
        <div className="container mx-auto max-w-[1600px] px-4 md:px-6">
          <div className="relative mx-auto flex min-h-[900px] max-w-6xl items-center justify-center py-16">
            {/* Center Circle */}
            <div className="absolute left-1/2 top-1/2 z-10 flex h-48 w-48 -translate-x-1/2 -translate-y-1/2 transform items-center justify-center rounded-full bg-gradient-to-br from-[#009173] to-[#007a5e] shadow-2xl">
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">WALEBO</h3>
                <p className="mt-1 text-sm text-white/90">Nos Valeurs</p>
              </div>
            </div>

            {/* Orbital Circles */}
            {[
              {
                icon: Shield,
                title: "Sécurité",
                desc: "La sécurité de nos clients est notre priorité absolue.",
                angle: 0,
              },
              {
                icon: Users,
                title: "Confort",
                desc: "Service personnalisé et attentif à chaque client.",
                angle: 72,
              },
              {
                icon: Globe,
                title: "Culture",
                desc: "Valorisation de la diversité culturelle et tourisme responsable.",
                angle: 144,
              },
              {
                icon: Utensils,
                title: "Découverte",
                desc: "La gastronomie comme fenêtre sur les cultures locales.",
                angle: 216,
              },
              {
                icon: ThumbsUp,
                title: "Sérénité",
                desc: "Des expériences de voyage sans stress.",
                angle: 288,
              },
            ].map((value, index) => {
              const radius = 300
              const angleInRadians = (value.angle * Math.PI) / 180
              const x = Math.cos(angleInRadians) * radius
              const y = Math.sin(angleInRadians) * radius

              const textRadius = radius + 180
              const textX = Math.cos(angleInRadians) * textRadius
              const textY = Math.sin(angleInRadians) * textRadius

              return (
                <div key={index}>
                  {/* Value Circle */}
                  <div
                    className="group absolute left-1/2 top-1/2 cursor-pointer"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                    }}
                    onMouseEnter={() => setHoveredValue(index)}
                    onMouseLeave={() => setHoveredValue(null)}
                  >
                    {/* Connecting Line */}
                    <div
                      className="absolute left-1/2 top-1/2 h-0.5 origin-left bg-gradient-to-r from-[#009173]/30 to-transparent transition-all duration-500 group-hover:from-[#009173]"
                      style={{
                        width: `${radius - 96}px`,
                        transform: `rotate(${value.angle + 180}deg)`,
                      }}
                    />

                    <div className="relative">
                      <div
                        className={`flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 bg-gradient-to-br from-white to-gray-50 shadow-xl transition-all duration-500 ${
                          hoveredValue === index
                            ? "scale-125 border-[#FF6B35] bg-gradient-to-br from-[#FF6B35] to-[#e55a28]"
                            : "border-white"
                        }`}
                      >
                        <value.icon
                          className={`h-10 w-10 transition-all duration-500 ${
                            hoveredValue === index ? "rotate-12 text-white" : "text-[#009173]"
                          }`}
                          strokeWidth={1.5}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Text label positioned next to circle */}
                  <div
                    className="absolute left-1/2 top-1/2 w-56"
                    style={{
                      transform: `translate(calc(-50% + ${textX}px), calc(-50% + ${textY}px))`,
                    }}
                  >
                    <div
                      className={`rounded-lg border border-gray-200 bg-white p-4 shadow-md transition-all duration-300 ${
                        hoveredValue === index ? "scale-105 border-[#FF6B35] shadow-lg" : ""
                      }`}
                    >
                      <h4
                        className={`mb-2 text-center text-lg font-bold transition-colors duration-300 ${
                          hoveredValue === index ? "text-[#FF6B35]" : "text-[#0a2342]"
                        }`}
                      >
                        {value.title}
                      </h4>
                      <p className="text-center text-sm leading-relaxed text-gray-600">{value.desc}</p>
                    </div>
                  </div>
                </div>
              )
            })}

            {/* Orbital Ring */}
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 transform rounded-full border-2 border-dashed border-gray-200"></div>
          </div>
        </div>
      </section>

      {/* Our Services in Detail */}
      <section className="py-16 md:py-20 mt-8 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-[#009173]/10 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-l from-[#d4af37]/10 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-[#d4af37] rounded-full animate-bounce opacity-20"></div>
          </div>
        </div>

        <div className="container mx-auto max-w-[1600px] px-4 md:px-6 relative z-10">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-4xl font-light tracking-tight md:text-5xl">
              Nos <span className="font-bold text-[#009173]">Services</span>
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-gray-600">
              Découvrez comment nous rendons chaque voyage exceptionnel
            </p>
          </div>

          {/* Transport International */}
          <div className="mb-20 grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit items-center rounded-full border border-[#009173]/20 bg-[#009173]/5 px-4 py-2 text-sm font-medium text-[#009173]">
                Transport International
              </div>
              <h3 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
                Voyagez <span className="font-bold">Sans Souci</span>
              </h3>
              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                <p>Au-delà du Ticket d'avion, WALEBO Voyages est à vos côtés jusqu'à l'embarquement.</p>
                <p>
                  Grâce à un réseau de partenaires variés, WALEBO Voyages vous garantit une assistance permanente sur
                  mesure, une planification minutieuse, des hébergements de qualité pour que chaque déplacement à
                  l'étranger soit une expérience fluide et rassurante.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] overflow-hidden rounded-lg lg:h-[500px]">
              <Image
                src="/services/air-transport.jpeg"
                alt="Transport International"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2342]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Floating elements on hover */}
              <div className="absolute top-4 right-4 w-3 h-3 bg-[#d4af37] rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
              <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-200"></div>
            </div>
          </div>

          {/* Co-voiturage Interurbain */}
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="relative h-[400px] overflow-hidden rounded-lg lg:h-[500px] lg:order-1">
              <Image
                src="/services/carpooling.jpeg"
                alt="Co-voiturage Interurbain"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a2342]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Floating elements on hover */}
              <div className="absolute top-4 left-4 w-3 h-3 bg-[#009173] rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all duration-500"></div>
              <div className="absolute bottom-4 right-4 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-bounce transition-all duration-500 delay-200"></div>
            </div>
            <div className="flex flex-col justify-center lg:order-2">
              <div className="mb-4 inline-flex w-fit items-center rounded-full border border-[#009173]/20 bg-[#009173]/5 px-4 py-2 text-sm font-medium text-[#009173]">
                Co-voiturage Interurbain
              </div>
              <h3 className="mb-6 text-3xl font-light tracking-tight md:text-4xl">
                Déplacez-vous <span className="font-bold">En Toute Liberté</span>
              </h3>
              <div className="space-y-4 text-lg leading-relaxed text-gray-600">
                <p>Faites-nous confiance et laissez-nous vous conduire vers votre prochaine destination !</p>
                <p>
                  Besoin de vous déplacer entre les villes en toute flexibilité ? Avec nous, vous partez quand vous
                  voulez, à l'heure qui vous convient, sans stress ni contraintes. Sécurité, fiabilité et confort sont
                  au cœur de notre engagement, pour que chaque trajet Inter-urbain soit une expérience agréable et
                  paisible.
                </p>
              </div>

              {/* Animated features list */}
              <ul className="mt-6 space-y-3">
                {[
                  "Flexibilité totale des horaires",
                  "Équipe de professionnels passionnés",
                  "Sécurité et fiabilité garanties",
                  "Confort pour tous les trajets",
                ].map((feature, index) => (
                  <li
                    key={index}
                    className={`flex items-center space-x-3 hover:translate-x-2 transition-transform duration-300 delay-${index * 100}`}
                  >
                    <div className="w-2 h-2 bg-[#009173] rounded-full animate-pulse"></div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="container mx-auto max-w-[1600px] px-4 md:px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
            <div className="flex flex-col justify-center">
              <h2 className="mb-8 text-4xl font-light tracking-tight md:text-5xl">
                Pourquoi <span className="font-bold text-[#009173]">WALEBO</span> ?
              </h2>
              <ul className="space-y-6">
                {[
                  {
                    title: "Expertise locale et internationale",
                    desc: "Notre équipe possède une connaissance approfondie des destinations que nous proposons.",
                  },
                  {
                    title: "Service personnalisé",
                    desc: "Nous créons des expériences de voyage sur mesure adaptées à vos besoins et préférences.",
                  },
                  {
                    title: "Assistance 24/7",
                    desc: "Notre équipe est disponible à tout moment pour vous assister pendant votre voyage.",
                  },
                  {
                    title: "Fondée par des anciens de l'INP HB",
                    desc: "Notre équipe est composée d'anciens élèves et étudiants de l'INP HB de Yamoussoukro, apportant expertise et rigueur à nos services.",
                  },
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#009173]">
                      <svg
                        className="h-4 w-4 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <div>
                      <h3 className="mb-1 text-xl font-semibold">{item.title}</h3>
                      <p className="leading-relaxed text-gray-600">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { src: "/about/why-choose-1.jpeg", alt: "Service client" },
                { src: "/about/why-choose-2.jpeg", alt: "Destinations" },
                { src: "/about/why-choose-3.jpeg", alt: "Transport" },
                { src: "/about/why-choose-4.jpeg", alt: "Expérience" },
              ].map((image, index) => (
                <div key={index} className="relative h-[250px] overflow-hidden rounded-lg">
                  <Image
                    src={image.src || "/placeholder.svg"}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#0a2342] py-16 text-white md:py-20">
        <div className="container mx-auto max-w-[1600px] px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-4xl font-light tracking-tight md:text-5xl">
              Prêt à <span className="font-bold text-[#009173]">Partir</span> ?
            </h2>
            <p className="mb-10 text-lg text-gray-300">
              Contactez-nous dès aujourd'hui pour planifier votre prochain voyage avec WALEBO Voyages
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group bg-[#009173] px-8 py-6 text-base text-white transition-all duration-300 hover:bg-[#009173]/90"
              >
                <Link href="/services" className="flex items-center gap-2">
                  Découvrir nos services
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white bg-transparent px-8 py-6 text-base text-white transition-all duration-300 hover:bg-white hover:text-[#0a2342]"
              >
                <Link href="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CSS for floating animations */}
      <style jsx>{`
        @keyframes float1 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(1deg);
          }
        }

        @keyframes float2 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-15px) rotate(-1deg);
          }
        }

        @keyframes float3 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-8px) rotate(1.5deg);
          }
        }

        @keyframes float4 {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-12px) rotate(-0.5deg);
          }
        }

        .float-1 {
          animation: float1 4s ease-in-out infinite;
          animation-delay: 0s;
        }

        .float-2 {
          animation: float2 3.5s ease-in-out infinite;
          animation-delay: 0.5s;
        }

        .float-3 {
          animation: float3 4.2s ease-in-out infinite;
          animation-delay: 1s;
        }

        .float-4 {
          animation: float4 3.8s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
    </>
  )
}

const team = [
  {
    name: "Jean Dupont",
    position: "Fondateur & Directeur",
    bio: "Ancien élève de l'INP HB de Yamoussoukro avec plus de 15 ans d'expérience dans le secteur du tourisme et des voyages.",
    image:
      "/images/happy-satisfied-young-african-american-man-entrepreneur-home-office-doing-video-call-with-employee-successful-online-business-meeting-business-concept-technology-concept.jpeg",
  },
  {
    name: "Sophie Diallo",
    position: "Responsable Circuits Touristiques",
    bio: "Créatrice de voyages sur mesure et d'expériences culturelles uniques. Diplômée de l'INP HB.",
    image:
      "/images/smiling-young-african-american-businesswoman-successful-posing-confidently-with-crossed-arms-camera-generative-ai.jpeg",
  },
  {
    name: "Marie Koné",
    position: "Responsable Transport Aérien",
    bio: "Experte en réservation de vols et relations avec les compagnies aériennes. Diplômée de l'INP HB.",
    image: "/images/doing-business-with-smile-cropped-portrait-young-businesswoman-sitting-her-office.jpeg",
  },
  {
    name: "Paul Mbengue",
    position: "Responsable Co-voiturage",
    bio: "Passionné par les solutions de transport écologiques et économiques. Ancien de l'INP HB.",
    image: "/images/happy-african-businessman-giving-thumb-up-inside-new-car.jpeg",
  },
]
