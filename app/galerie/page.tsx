import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function GalleryPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-[#0a2342] py-16 text-white md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-4 text-3xl font-bold tracking-tight md:text-5xl">
              Notre <span className="text-[#d4af37]">Galerie</span>
            </h1>
            <p className="mb-6 text-lg text-gray-300">
              Découvrez nos destinations à travers des images captivantes et laissez-vous inspirer pour votre prochain
              voyage
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Tabs */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="all" className="w-full">
            <div className="mb-8 flex justify-center">
              <TabsList>
                <TabsTrigger value="all">Toutes les photos</TabsTrigger>
                <TabsTrigger value="destinations">Destinations</TabsTrigger>
                <TabsTrigger value="experiences">Expériences</TabsTrigger>
                <TabsTrigger value="transport">Transport</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {allPhotos.map((photo, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square w-full overflow-hidden">
                        <Image
                          src={photo.src || "/placeholder.svg"}
                          alt={photo.alt}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="destinations" className="mt-0">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {destinationPhotos.map((photo, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square w-full overflow-hidden">
                        <Image
                          src={photo.src || "/placeholder.svg"}
                          alt={photo.alt}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="experiences" className="mt-0">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {experiencePhotos.map((photo, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square w-full overflow-hidden">
                        <Image
                          src={photo.src || "/placeholder.svg"}
                          alt={photo.alt}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="transport" className="mt-0">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {transportPhotos.map((photo, index) => (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative aspect-square w-full overflow-hidden">
                        <Image
                          src={photo.src || "/placeholder.svg"}
                          alt={photo.alt}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Video Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Nos Vidéos</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Découvrez nos destinations à travers des vidéos immersives
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-16 w-16 rounded-full bg-white/20 text-white backdrop-blur-sm"
                      >
                        <svg
                          className="h-8 w-8"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                        <span className="sr-only">Play</span>
                      </Button>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="mb-1 text-lg font-bold">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">{video.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Photos */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">Photos de nos clients</h2>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Partagez vos moments de voyage avec nous en utilisant le hashtag #WALEBOVoyages
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {clientPhotos.map((photo, index) => (
              <div key={index} className="relative aspect-square overflow-hidden rounded-md">
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="navy-bg py-16 text-white md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">Partagez vos souvenirs de voyage</h2>
            <p className="mb-8 text-lg text-gray-300">
              Envoyez-nous vos photos et vidéos de voyage pour qu'elles apparaissent dans notre galerie
            </p>
            <Button size="lg" className="bg-[#d4af37] text-black hover:bg-[#d4af37]/90">
              Partager mes photos
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

const allPhotos = [
  { src: "/gallery/all-1.jpg", alt: "Paris, France" },
  { src: "/gallery/all-2.jpg", alt: "Marrakech, Maroc" },
  { src: "/gallery/all-3.jpg", alt: "Dakar, Sénégal" },
  { src: "/gallery/all-4.jpg", alt: "Abidjan, Côte d'Ivoire" },
  { src: "/gallery/all-5.jpg", alt: "Dubaï, Émirats Arabes Unis" },
  { src: "/gallery/all-6.jpg", alt: "Kinshasa, RDC" },
  { src: "/gallery/all-7.jpg", alt: "Transport aérien" },
  { src: "/gallery/all-8.jpg", alt: "Co-voiturage" },
  { src: "/gallery/all-9.jpg", alt: "Circuit touristique" },
  { src: "/gallery/all-10.jpg", alt: "Expérience culinaire" },
  { src: "/gallery/all-11.jpg", alt: "Plage" },
  { src: "/gallery/all-12.jpg", alt: "Safari" },
]

const destinationPhotos = [
  { src: "/gallery/destination-1.jpg", alt: "Paris, France" },
  { src: "/gallery/destination-2.jpg", alt: "Marrakech, Maroc" },
  { src: "/gallery/destination-3.jpg", alt: "Dakar, Sénégal" },
  { src: "/gallery/destination-4.jpg", alt: "Abidjan, Côte d'Ivoire" },
  { src: "/gallery/destination-5.jpg", alt: "Dubaï, Émirats Arabes Unis" },
  { src: "/gallery/destination-6.jpg", alt: "Kinshasa, RDC" },
  { src: "/gallery/destination-7.jpg", alt: "Londres, Royaume-Uni" },
  { src: "/gallery/destination-8.jpg", alt: "New York, États-Unis" },
]

const experiencePhotos = [
  { src: "/gallery/experience-1.jpg", alt: "Circuit touristique" },
  { src: "/gallery/experience-2.jpg", alt: "Expérience culinaire" },
  { src: "/gallery/experience-3.jpg", alt: "Plage" },
  { src: "/gallery/experience-4.jpg", alt: "Safari" },
  { src: "/gallery/experience-5.jpg", alt: "Visite culturelle" },
  { src: "/gallery/experience-6.jpg", alt: "Randonnée" },
  { src: "/gallery/experience-7.jpg", alt: "Shopping" },
  { src: "/gallery/experience-8.jpg", alt: "Événement spécial" },
]

const transportPhotos = [
  { src: "/gallery/transport-1.jpg", alt: "Transport aérien" },
  { src: "/gallery/transport-2.jpg", alt: "Co-voiturage" },
  { src: "/gallery/transport-3.jpg", alt: "Transport urbain" },
  { src: "/gallery/transport-4.jpg", alt: "Navette aéroport" },
  { src: "/gallery/transport-5.jpg", alt: "Location de voiture" },
  { src: "/gallery/transport-6.jpg", alt: "Transport VIP" },
  { src: "/gallery/transport-7.jpg", alt: "Transfert hôtel" },
  { src: "/gallery/transport-8.jpg", alt: "Transport de groupe" },
]

const videos = [
  {
    title: "Découvrez Paris",
    description: "Une visite guidée des plus beaux monuments de Paris",
    thumbnail: "/videos/paris.jpg",
  },
  {
    title: "Aventure au Maroc",
    description: "Exploration des souks et du désert marocain",
    thumbnail: "/videos/morocco.jpg",
  },
  {
    title: "Plages du Sénégal",
    description: "Les plus belles plages de la côte sénégalaise",
    thumbnail: "/videos/senegal.jpg",
  },
]

const clientPhotos = [
  { src: "/gallery/client-1.jpg", alt: "Client à Paris" },
  { src: "/gallery/client-2.jpg", alt: "Client à Marrakech" },
  { src: "/gallery/client-3.jpg", alt: "Client à Dakar" },
  { src: "/gallery/client-4.jpg", alt: "Client à Abidjan" },
  { src: "/gallery/client-5.jpg", alt: "Client à Dubaï" },
  { src: "/gallery/client-6.jpg", alt: "Client à Kinshasa" },
  { src: "/gallery/client-7.jpg", alt: "Client à Londres" },
  { src: "/gallery/client-8.jpg", alt: "Client à New York" },
  { src: "/gallery/client-9.jpg", alt: "Client en safari" },
  { src: "/gallery/client-10.jpg", alt: "Client à la plage" },
  { src: "/gallery/client-11.jpg", alt: "Client en randonnée" },
  { src: "/gallery/client-12.jpg", alt: "Client en croisière" },
]
