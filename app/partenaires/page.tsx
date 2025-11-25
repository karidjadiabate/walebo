"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plane, Building, Car, MapPin, Star, Users, Globe, Handshake, X, Gift, Clock, Zap } from "lucide-react"

export default function PartenairesPage() {
  const [isVisible, setIsVisible] = useState(false)
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    setIsVisible(true)

    // Afficher le popup après 2 secondes
    const timer = setTimeout(() => {
      setShowPopup(true)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {/* Popup de publicité */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-md p-0 overflow-hidden border-0 bg-gradient-to-br from-[#0a2342] via-[#1a3a5c] to-[#0a2342]">
          <div className="relative">
            {/* Bouton fermer personnalisé */}
            <button
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 z-10 rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Contenu du popup */}
            <div className="text-white p-8 text-center">
              {/* Animation d'icône */}
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#d4af37] animate-ping opacity-30"></div>
                  <div className="relative rounded-full bg-[#d4af37] p-4 animate-bounce">
                    <Gift className="h-8 w-8 text-[#0a2342]" />
                  </div>
                </div>
              </div>

              {/* Titre avec animation */}
              <DialogHeader className="mb-6">
                <DialogTitle className="text-2xl font-bold text-center text-white mb-2 animate-pulse">
                  🎉 Offre Spéciale Partenaires !
                </DialogTitle>
                <Badge className="mx-auto bg-[#d4af37] text-[#0a2342] font-bold animate-bounce">NOUVEAU</Badge>
              </DialogHeader>

              {/* Contenu principal */}
              <div className="space-y-4 mb-6">
                <h3 className="text-xl font-semibold text-[#d4af37]">Rejoignez notre réseau privilégié</h3>
                <p className="text-gray-200 text-sm leading-relaxed">
                  Devenez partenaire WALEBO Voyages et bénéficiez de conditions exceptionnelles pour développer votre
                  activité !
                </p>

                {/* Avantages avec icônes animées */}
                <div className="grid grid-cols-1 gap-3 mt-6">
                  <div className="flex items-center justify-center space-x-2 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition-all duration-300">
                    <Zap className="h-5 w-5 text-[#d4af37] animate-pulse" />
                    <span className="text-sm font-medium">Commission jusqu'à 15%</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition-all duration-300">
                    <Users className="h-5 w-5 text-[#d4af37] animate-pulse" />
                    <span className="text-sm font-medium">Accès clientèle premium</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 bg-white/10 rounded-lg p-3 hover:bg-white/20 transition-all duration-300">
                    <Globe className="h-5 w-5 text-[#d4af37] animate-pulse" />
                    <span className="text-sm font-medium">Support marketing gratuit</span>
                  </div>
                </div>

                {/* Urgence */}
                <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3 mt-4">
                  <div className="flex items-center justify-center space-x-2">
                    <Clock className="h-4 w-4 text-red-300 animate-spin" />
                    <span className="text-red-200 text-sm font-medium">
                      Offre limitée - Seulement 20 places disponibles !
                    </span>
                  </div>
                </div>
              </div>

              {/* Boutons d'action */}
              <div className="space-y-3">
                <Button
                  asChild
                  className="w-full bg-[#d4af37] text-[#0a2342] hover:bg-[#d4af37]/90 font-bold py-3 hover:scale-105 transition-all duration-300"
                  onClick={() => setShowPopup(false)}
                >
                  <Link href="#become-partner">🚀 Devenir Partenaire Maintenant</Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-white/30 text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
                  onClick={() => setShowPopup(false)}
                >
                  📞 Demander plus d'infos
                </Button>
                <button
                  onClick={() => setShowPopup(false)}
                  className="text-gray-300 text-sm hover:text-white transition-colors duration-300 underline"
                >
                  Peut-être plus tard
                </button>
              </div>
            </div>

            {/* Éléments décoratifs animés */}
            <div className="absolute top-4 left-4 w-3 h-3 bg-[#d4af37] rounded-full animate-ping opacity-60"></div>
            <div className="absolute bottom-4 right-8 w-2 h-2 bg-white rounded-full animate-bounce opacity-40"></div>
            <div className="absolute top-1/2 left-2 w-1 h-1 bg-[#d4af37] rounded-full animate-pulse opacity-80"></div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section className="bg-[#0a2342] py-16 text-white md:py-24 overflow-hidden">
        <div className="container px-4 md:px-6">
          <div
            className={`mx-auto max-w-3xl text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-5xl animate-pulse">
              Nos <span className="text-[#d4af37] animate-bounce">Partenaires</span>
            </h1>
            <p
              className={`mb-6 text-lg text-gray-300 transition-all duration-1000 delay-300 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              Découvrez notre réseau de partenaires de confiance qui nous permettent de vous offrir les meilleurs
              services de voyage
            </p>
          </div>
        </div>
        {/* Floating elements animation */}
        <div className="absolute top-20 left-10 w-4 h-4 bg-[#d4af37] rounded-full animate-ping opacity-20"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-white rounded-full animate-pulse opacity-10"></div>
        <div className="absolute bottom-20 left-1/4 w-3 h-3 bg-[#d4af37] rounded-full animate-bounce opacity-30"></div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div
            className={`mb-12 text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Pourquoi nous faire confiance ?</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Notre réseau de partenaires nous permet de vous garantir qualité, sécurité et les meilleurs tarifs
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Globe,
                title: "Réseau International",
                desc: "Plus de 200 partenaires dans le monde entier pour vous servir",
                delay: "delay-100",
              },
              {
                icon: Star,
                title: "Qualité Garantie",
                desc: "Tous nos partenaires sont sélectionnés selon des critères stricts de qualité",
                delay: "delay-200",
              },
              {
                icon: Users,
                title: "Service Client",
                desc: "Support 24/7 grâce à notre réseau de partenaires locaux",
                delay: "delay-300",
              },
              {
                icon: Handshake,
                title: "Tarifs Préférentiels",
                desc: "Bénéficiez de tarifs négociés grâce à nos partenariats privilégiés",
                delay: "delay-500",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className={`text-center group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:scale-105 ${
                  isVisible ? `translate-y-0 opacity-100 ${item.delay}` : "translate-y-10 opacity-0"
                }`}
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-300 group-hover:rotate-12">
                    <item.icon className="h-6 w-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        {/* Background animation */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-primary/5 to-transparent rounded-full animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-l from-[#d4af37]/5 to-transparent rounded-full animate-ping"></div>
        </div>
      </section>

      {/* Partner Categories */}
      <section className="bg-gray-50 py-16 md:py-24 relative">
        <div className="container px-4 md:px-6">
          <div
            className={`mb-12 text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Nos Catégories de Partenaires</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Un écosystème complet pour répondre à tous vos besoins de voyage
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Plane,
                title: "Compagnies Aériennes",
                desc: "Partenariats avec les principales compagnies aériennes internationales et régionales",
                items: ["• Air Côte d'Ivoire", "• Turkish Airlines", "• Royal Air Maroc", "• Air Sénégal"],
              },
              {
                icon: Building,
                title: "Hôtels & Hébergements",
                desc: "Sélection d'hôtels de qualité dans toutes les gammes de prix",
                items: ["• Hôtels de luxe", "• Hôtels d'affaires", "• Résidences", "• Maisons d'hôtes"],
              },
              {
                icon: Car,
                title: "Transport Terrestre",
                desc: "Réseau de transporteurs fiables pour vos déplacements locaux",
                items: [
                  "• Services VTC (Yango)",
                  "• Chauffeurs privés",
                  "• Transport en commun",
                  "• Navettes aéroport",
                ],
              },
              {
                icon: MapPin,
                title: "Guides & Activités",
                desc: "Guides locaux expérimentés et activités authentiques",
                items: ["• Guides touristiques", "• Excursions", "• Activités culturelles", "• Expériences locales"],
              },
            ].map((category, index) => (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-3 hover:rotate-1 ${
                  isVisible ? `translate-y-0 opacity-100 delay-${index * 100}` : "translate-y-10 opacity-0"
                }`}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                    <category.icon className="h-8 w-8 text-primary group-hover:scale-125 transition-transform duration-300" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold group-hover:text-primary transition-colors duration-300">
                    {category.title}
                  </h3>
                  <p className="mb-4 text-muted-foreground">{category.desc}</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {category.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className={`transition-all duration-300 delay-${itemIndex * 50} group-hover:translate-x-1`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div
            className={`mb-12 text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Nos Partenaires Privilégiés</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Découvrez quelques-uns de nos partenaires de confiance
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {featuredPartners.map((partner, index) => (
              <Card
                key={index}
                className={`overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-4 hover:scale-105 cursor-pointer ${
                  isVisible ? `translate-y-0 opacity-100 delay-${index * 100}` : "translate-y-10 opacity-0"
                } ${hoveredCard === index ? "ring-2 ring-primary" : ""}`}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className="relative h-32 bg-gray-100 overflow-hidden">
                  <Image
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    fill
                    className={`object-contain p-4 transition-transform duration-500 ${
                      hoveredCard === index ? "scale-110 rotate-3" : "scale-100"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent transition-opacity duration-300 ${
                      hoveredCard === index ? "opacity-100" : "opacity-0"
                    }`}
                  ></div>
                </div>
                <CardContent className="p-4">
                  <h3
                    className={`mb-1 font-bold transition-colors duration-300 ${
                      hoveredCard === index ? "text-primary" : ""
                    }`}
                  >
                    {partner.name}
                  </h3>
                  <p className="mb-2 text-sm text-muted-foreground">{partner.category}</p>
                  <p
                    className={`text-xs text-muted-foreground transition-all duration-300 ${
                      hoveredCard === index ? "translate-x-2" : ""
                    }`}
                  >
                    {partner.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Testimonials */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div
            className={`mb-12 text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Ce que disent nos partenaires</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Témoignages de nos partenaires sur notre collaboration
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {partnerTestimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:rotate-1 ${
                  isVisible ? `translate-y-0 opacity-100 delay-${index * 200}` : "translate-y-10 opacity-0"
                }`}
              >
                <CardContent className="p-6">
                  <div className="mb-4 flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 fill-[#d4af37] text-[#d4af37] transition-transform duration-300 delay-${i * 50} group-hover:scale-110 group-hover:rotate-12`}
                      />
                    ))}
                  </div>
                  <p className="mb-4 italic text-muted-foreground group-hover:text-gray-700 transition-colors duration-300">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center">
                    <div className="mr-4 h-12 w-12 overflow-hidden rounded-full bg-gray-200 group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="group-hover:translate-x-2 transition-transform duration-300">
                      <p className="font-medium">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Partner */}
      <section id="become-partner" className="py-16 md:py-24 relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div
              className={`flex flex-col justify-center transition-all duration-1000 ${
                isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
              }`}
            >
              <h2 className="mb-4 text-3xl font-bold tracking-tight">Devenez notre partenaire</h2>
              <p className="mb-6 text-muted-foreground">
                Rejoignez notre réseau de partenaires et développez votre activité avec WALEBO Voyages. Nous recherchons
                des partenaires de qualité partageant nos valeurs d'excellence et de service client.
              </p>
              <ul className="mb-8 space-y-3">
                {[
                  "Accès à notre clientèle internationale",
                  "Support marketing et commercial",
                  "Formation et accompagnement",
                  "Conditions commerciales avantageuses",
                ].map((item, index) => (
                  <li
                    key={index}
                    className={`flex items-start transition-all duration-500 delay-${index * 100} hover:translate-x-2 ${
                      isVisible ? "translate-x-0 opacity-100" : "-translate-x-5 opacity-0"
                    }`}
                  >
                    <div className="mr-3 mt-1 h-2 w-2 rounded-full bg-primary animate-pulse"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card
              className={`transition-all duration-1000 hover:shadow-2xl hover:-translate-y-2 ${
                isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
              }`}
            >
              <CardContent className="p-6">
                <h3 className="mb-4 text-xl font-bold">Formulaire de candidature</h3>
                <form className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="company">Nom de l'entreprise</Label>
                      <Input
                        id="company"
                        placeholder="Votre entreprise"
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact">Nom du contact</Label>
                      <Input
                        id="contact"
                        placeholder="Votre nom"
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="contact@entreprise.com"
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone</Label>
                      <Input
                        id="phone"
                        placeholder="+123 456 7890"
                        className="transition-all duration-300 focus:scale-105"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Catégorie de service</Label>
                    <Input
                      id="category"
                      placeholder="Ex: Hôtellerie, Transport, Activités..."
                      className="transition-all duration-300 focus:scale-105"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Présentation de votre entreprise</Label>
                    <Textarea
                      id="message"
                      placeholder="Décrivez votre entreprise et les services que vous proposez..."
                      className="min-h-[100px] transition-all duration-300 focus:scale-105"
                    />
                  </div>
                  <Button type="submit" className="w-full group hover:scale-105 transition-all duration-300">
                    <span className="group-hover:animate-pulse">Envoyer ma candidature</span>
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
        {/* Animated background elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-gradient-to-r from-primary/10 to-transparent rounded-full animate-spin"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-gradient-to-l from-[#d4af37]/10 to-transparent rounded-full animate-bounce"></div>
      </section>

      {/* CTA Section */}
      <section className="navy-bg py-16 text-white md:py-24 relative overflow-hidden">
        <div className="container px-4 md:px-6">
          <div
            className={`mx-auto max-w-3xl text-center transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl animate-pulse">
              Prêt à découvrir nos services ?
            </h2>
            <p className="mb-8 text-lg text-gray-300">
              Grâce à notre réseau de partenaires, nous vous garantissons les meilleurs services pour votre voyage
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
        {/* Floating animation elements */}
        <div className="absolute top-20 left-20 w-6 h-6 bg-[#d4af37] rounded-full animate-ping opacity-30"></div>
        <div className="absolute top-40 right-40 w-4 h-4 bg-white rounded-full animate-bounce opacity-20"></div>
        <div className="absolute bottom-20 left-1/3 w-8 h-8 bg-[#d4af37] rounded-full animate-pulse opacity-25"></div>
        <div className="absolute bottom-40 right-20 w-5 h-5 bg-white rounded-full animate-ping opacity-15"></div>
      </section>
    </>
  )
}

const featuredPartners = [
  {
    name: "Air Côte d'Ivoire",
    category: "Compagnie Aérienne",
    description: "Compagnie nationale de Côte d'Ivoire",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/air.jpg-zEB6rHYDINtud2p4VtcmoyOOcGUI4W.jpeg",
  },
  {
    name: "Radisson Blu",
    category: "Hôtellerie",
    description: "Chaîne hôtelière de luxe internationale",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bleu.jpg-qGlObsyInLG0FNU7L2nqhPKnrBIymo.jpeg",
  },
  {
    name: "Yango",
    category: "Transport urbain",
    description: "Service de VTC et transport à la demande",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/yango-D917VSvsXEDNToA36ATlas4Nlz2PlY.png",
  },
  {
    name: "Royal Air Maroc",
    category: "Compagnie Aérienne",
    description: "Compagnie nationale du Maroc",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Royal-Air-Maroc-SJe2EqvbL5x37BHwtd0eal1WO3N4F6.webp",
  },
  {
    name: "Pullman Hotels",
    category: "Hôtellerie",
    description: "Hôtels haut de gamme pour voyageurs d'affaires",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pullman.jpg-ikNLD9fYCESvm43uuTu5UlrTN7n6eF.jpeg",
  },
  {
    name: "Turkish Airlines",
    category: "Compagnie Aérienne",
    description: "Compagnie aérienne internationale de référence",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/turk.jpg-rcqZqbDpbbKVv2IzcKdUGJUGS66JiQ.jpeg",
  },
  {
    name: "Novotel",
    category: "Hôtellerie",
    description: "Hôtels modernes dans le monde entier",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/novotel-visakhapatnam.jpg-8vutfVGkNlVVeqhhNcwQc1p7YefrUT.jpeg",
  },
  {
    name: "Résidence Abidjan",
    category: "Hébergement",
    description: "Résidences haut de gamme à Abidjan",
    logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/residence.jpg-K3FQJLDIDcein0zMs1GbMGDviuUqlF.jpeg",
  },
]

const partnerTestimonials = [
  {
    name: "Ahmed Benali",
    position: "Directeur Régional",
    company: "Royal Air Maroc",
    text: "Notre partenariat avec WALEBO Voyages nous permet d'atteindre une clientèle qualifiée en Afrique de l'Ouest. Leur professionnalisme est remarquable.",
    avatar: "/testimonials/partner1.jpg",
  },
  {
    name: "Sophie Laurent",
    position: "Responsable Partenariats",
    company: "Radisson Blu",
    text: "WALEBO Voyages est un partenaire de confiance qui nous apporte régulièrement des clients satisfaits. La collaboration est excellente.",
    avatar: "/testimonials/partner2.jpg",
  },
  {
    name: "Mamadou Diallo",
    position: "Gérant",
    company: "Guides du Sénégal",
    text: "Travailler avec WALEBO Voyages nous a permis de développer notre activité. Ils comprennent les besoins de leurs clients et nous font confiance.",
    avatar: "/testimonials/partner3.jpg",
  },
]
