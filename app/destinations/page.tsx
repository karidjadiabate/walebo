"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, MapPin, ArrowRight, Star, Plane } from "lucide-react"

export default function DestinationsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedContinent, setSelectedContinent] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedBudget, setSelectedBudget] = useState("all")
  const [hoveredDestination, setHoveredDestination] = useState<number | null>(null)

  const filteredDestinations = allDestinations.filter((destination) => {
    const matchesSearch =
      destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesContinent = selectedContinent === "all" || destination.continent === selectedContinent
    const matchesType = selectedType === "all" || destination.type === selectedType
    const matchesBudget = selectedBudget === "all" || destination.budget === selectedBudget

    return matchesSearch && matchesContinent && matchesType && matchesBudget
  })

  const filteredFeatured = featuredDestinations.filter((destination) => {
    const matchesSearch =
      destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      destination.country.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesSearch
  })

  return (
    <>
      <section className="relative bg-[#0a2342] py-16 text-white overflow-hidden md:py-20">
        <div className="container relative px-4 md:px-6 mx-auto max-w-[1600px]">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl leading-tight">
              Nos <span className="text-[#009173]">Destinations</span>
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed">
              Des expériences uniques vous attendent dans les quatre coins du monde
            </p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="container px-4 md:px-6 mx-auto max-w-[1600px]">
          <Card className="border shadow-sm">
            <CardContent className="p-6">
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <Label htmlFor="search" className="text-sm font-medium text-gray-700">
                    Rechercher
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-[#009173]" />
                    <Input
                      id="search"
                      placeholder="Destination ou pays..."
                      className="pl-10 border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="continent" className="text-sm font-medium text-gray-700">
                    Continent
                  </Label>
                  <Select value={selectedContinent} onValueChange={setSelectedContinent}>
                    <SelectTrigger
                      id="continent"
                      className="border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                    >
                      <SelectValue placeholder="Tous les continents" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les continents</SelectItem>
                      <SelectItem value="africa">Afrique</SelectItem>
                      <SelectItem value="europe">Europe</SelectItem>
                      <SelectItem value="asia">Asie</SelectItem>
                      <SelectItem value="america">Amérique</SelectItem>
                      <SelectItem value="oceania">Océanie</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type" className="text-sm font-medium text-gray-700">
                    Type de voyage
                  </Label>
                  <Select value={selectedType} onValueChange={setSelectedType}>
                    <SelectTrigger id="type" className="border-gray-300 focus:border-[#009173] focus:ring-[#009173]">
                      <SelectValue placeholder="Tous les types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les types</SelectItem>
                      <SelectItem value="culture">Culture</SelectItem>
                      <SelectItem value="beach">Plage</SelectItem>
                      <SelectItem value="adventure">Aventure</SelectItem>
                      <SelectItem value="business">Affaires</SelectItem>
                      <SelectItem value="gastronomy">Gastronomie</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget" className="text-sm font-medium text-gray-700">
                    Budget
                  </Label>
                  <Select value={selectedBudget} onValueChange={setSelectedBudget}>
                    <SelectTrigger id="budget" className="border-gray-300 focus:border-[#009173] focus:ring-[#009173]">
                      <SelectValue placeholder="Tous les budgets" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tous les budgets</SelectItem>
                      <SelectItem value="low">Économique</SelectItem>
                      <SelectItem value="medium">Intermédiaire</SelectItem>
                      <SelectItem value="high">Premium</SelectItem>
                      <SelectItem value="luxury">Luxe</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container px-4 md:px-6 mx-auto max-w-[1600px]">
          <div className="mb-6">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">Destinations en Vedette</h2>
            <p className="text-gray-600">Nos coups de cœur pour vous</p>
          </div>

          <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {filteredFeatured[0] && (
              <Link
                href={`/destinations/${filteredFeatured[0].slug}`}
                className="group relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-full min-h-[400px] md:min-h-[500px] w-full overflow-hidden">
                  <Image
                    src={filteredFeatured[0].image || "/placeholder.svg"}
                    alt={filteredFeatured[0].name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-1.5 rounded-full bg-[#009173] px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      <span>Vedette</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="mb-3 flex items-center gap-2 text-white/90">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm font-medium">{filteredFeatured[0].country}</span>
                    </div>
                    <h3 className="mb-3 text-3xl md:text-4xl font-bold text-white leading-tight">
                      {filteredFeatured[0].name}
                    </h3>
                    <p className="text-sm text-gray-200 mb-4 line-clamp-2">{filteredFeatured[0].description}</p>
                    <div className="inline-flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all">
                      <span>Découvrir</span>
                      <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {filteredFeatured.slice(1, 3).map((destination, index) => (
              <Link
                key={index}
                href={`/destinations/${destination.slug}`}
                className="group relative overflow-hidden rounded-2xl md:col-span-2 shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative h-full min-h-[240px] w-full overflow-hidden">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

                  <div className="absolute top-4 right-4">
                    <div className="flex items-center gap-1.5 rounded-full bg-[#009173]/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white">
                      <Star className="h-3 w-3 fill-current" />
                      <span>Vedette</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="mb-2 flex items-center gap-2 text-white/90">
                      <MapPin className="h-3.5 w-3.5" />
                      <span className="text-xs font-medium">{destination.country}</span>
                    </div>
                    <h3 className="mb-2 text-2xl font-bold text-white">{destination.name}</h3>
                    <p className="text-xs text-gray-200 line-clamp-2">{destination.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-10">
        <div className="container px-4 md:px-6 mx-auto max-w-[1600px]">
          <div className="mb-6">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">Toutes les Destinations</h2>
            <p className="text-gray-600">{filteredDestinations.length} destinations disponibles</p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDestinations.map((destination, index) => (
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
                      <span>{destination.country}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#d4af37]">
                    {destination.name}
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

          {filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-200">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-lg font-semibold text-gray-700">Aucune destination trouvée</p>
              <p className="text-sm text-gray-500 mt-1">Essayez de modifier vos filtres</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-10 bg-white">
        <div className="container px-4 md:px-6 mx-auto max-w-[1600px]">
          <div className="mb-6 text-center">
            <h2 className="mb-2 text-3xl font-bold tracking-tight text-gray-900">Inspirations de Voyage</h2>
            <p className="text-gray-600">Découvrez nos suggestions de voyages thématiques</p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Voyages culturels",
                description:
                  "Immergez-vous dans l'histoire et la culture des destinations les plus fascinantes du monde.",
                image: "/images/puppets-street-city.jpeg",
                link: "/destinations?type=culture",
              },
              {
                title: "Séjours balnéaires",
                description: "Détendez-vous sur les plus belles plages du monde avec nos séjours tout compris.",
                image: "/images/close-up-woman-with-laptop-putting-label-bottle-inside-winery.jpeg",
                link: "/destinations?type=beach",
              },
              {
                title: "Voyages d'affaires",
                description: "Des solutions sur mesure pour vos déplacements professionnels internationaux.",
                image:
                  "/images/businessman-airport-passenger-assistant-pointing-traveler-departure-flight-time-information-black-male-with-service-agent-helping-travel-directions-faq-airline.jpeg",
                link: "/destinations?type=business",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="group overflow-hidden border-0 shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                  <div className="absolute top-4 left-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                      <Plane className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-bold mb-1">{item.title}</h3>
                  </div>
                </div>
                <CardContent className="p-5">
                  <p className="mb-4 text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  <Button
                    asChild
                    className="w-full bg-[#009173] text-white hover:bg-[#007d61] transition-all duration-300 font-semibold"
                  >
                    <Link href={item.link} className="flex items-center justify-center gap-2">
                      <span>Explorer</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-[#0a2342] py-16 text-white">
        <div className="container px-4 md:px-6 mx-auto max-w-[1600px]">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-3 text-4xl font-bold tracking-tight">Prêt à explorer le monde ?</h2>
            <p className="mb-8 text-lg text-gray-300">
              Contactez-nous dès aujourd'hui pour planifier votre prochain voyage
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-[#009173] text-white hover:bg-[#007d61] transition-all duration-300 px-8"
              >
                <Link href="/reservation" className="flex items-center gap-2">
                  <span>Réserver maintenant</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#0a2342] transition-all duration-300 px-8"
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

const featuredDestinations = [
  {
    name: "Paris",
    country: "France",
    description: "La ville de l'amour et de la lumière",
    image: "/paris-eiffel-tower-at-sunset.jpg",
    slug: "paris-france",
  },
  {
    name: "Marrakech",
    country: "Maroc",
    description: "Couleurs et saveurs d'Orient",
    image: "/marrakech-morocco-colorful-market.jpg",
    slug: "marrakech-maroc",
  },
  {
    name: "Dakar",
    country: "Sénégal",
    description: "Perle de l'Afrique de l'Ouest",
    image: "/images/dakar.jpeg",
    slug: "dakar-senegal",
  },
]

const allDestinations = [
  {
    name: "Paris",
    country: "France",
    description: "La ville de l'amour et de la lumière",
    image: "/paris-france-eiffel-tower.jpg",
    slug: "paris-france",
    continent: "europe",
    type: "culture",
    budget: "high",
  },
  {
    name: "Marrakech",
    country: "Maroc",
    description: "Couleurs et saveurs d'Orient",
    image: "/marrakech-medina.png",
    slug: "marrakech-maroc",
    continent: "africa",
    type: "culture",
    budget: "medium",
  },
  {
    name: "Dakar",
    country: "Sénégal",
    description: "Perle de l'Afrique de l'Ouest",
    image: "/images/dakar.jpeg",
    slug: "dakar-senegal",
    continent: "africa",
    type: "culture",
    budget: "medium",
  },
  {
    name: "Abidjan",
    country: "Côte d'Ivoire",
    description: "La perle des lagunes",
    image: "/abidjan-ivory-coast-skyline.jpg",
    slug: "abidjan-cote-ivoire",
    continent: "africa",
    type: "business",
    budget: "medium",
  },
  {
    name: "Dubaï",
    country: "Émirats Arabes Unis",
    description: "Luxe et modernité au cœur du désert",
    image: "/images/dubai-skyline-with-large-building-foreground-city.jpeg",
    slug: "dubai-eau",
    continent: "asia",
    type: "luxury",
    budget: "luxury",
  },
  {
    name: "Kinshasa",
    country: "RDC",
    description: "Vibrance et culture au bord du fleuve Congo",
    image: "/images/kinkasha.jpeg",
    slug: "kinshasa-rdc",
    continent: "africa",
    type: "culture",
    budget: "low",
  },
  {
    name: "Londres",
    country: "Royaume-Uni",
    description: "Tradition et modernité dans la capitale britannique",
    image: "/images/famous-tower-bridge-evening-london-england.jpeg",
    slug: "londres-royaume-uni",
    continent: "europe",
    type: "culture",
    budget: "high",
  },
  {
    name: "New York",
    country: "États-Unis",
    description: "La ville qui ne dort jamais",
    image: "/images/statue-liberty-with-manhattan-city-skyline-background-landmarks-new-york-city-usa.jpeg",
    slug: "newyork-etats-unis",
    continent: "america",
    type: "business",
    budget: "high",
  },
  {
    name: "Tokyo",
    country: "Japon",
    description: "Harmonie parfaite entre tradition et technologie",
    image: "/tokyo-japan-skyline-mount-fuji.jpg",
    slug: "tokyo-japon",
    continent: "asia",
    type: "culture",
    budget: "high",
  },
]
