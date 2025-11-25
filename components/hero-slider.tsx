"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Slide {
  image: string
  title: string
  subtitle: string
  buttonText: string
  buttonLink: string
}

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState<"right" | "left">("right")

  const slides: Slide[] = [
    {
      image: "/hero/airplane-sunset.jpeg",
      title: "Des destinations d'exception, un service d'élite",
      subtitle:
        "Avec WALEBO Voyages, chaque envol est une promesse de confort, de sécurité et de sérénité. Voyagez l'esprit tranquille, nous nous occupons du reste.",
      buttonText: "Envolez-vous avec nous",
      buttonLink: "/reservation?service=aerien",
    },
    {
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/family-prepares-summer-trip-with-map-luggage-8IClTM9r6xoNrzhaZD8I80OTBR2N2V.jpg",
      title: "Le voyage sur-mesure pour toute la famille",
      subtitle:
        "Peu importe votre destination, notre priorité reste la même : faire de chaque départ un moment inoubliable, pour petits et grands.",
      buttonText: "Préparez votre aventure",
      buttonLink: "/reservation?service=sejours",
    },
    {
      image: "/hero/professional-woman.png",
      title: "Un accompagnement personnalisé à chaque étape",
      subtitle:
        "Notre équipe de professionnels expérimentés vous accompagne personnellement dans tous vos projets de voyage. De la planification à votre retour, vous bénéficiez d'un service sur-mesure et d'une attention particulière.",
      buttonText: "Découvrir notre équipe",
      buttonLink: "/a-propos",
    },
  ]

  const nextSlide = () => {
    setDirection("right")
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
      setIsAnimating(false)
    }, 500)
  }

  const prevSlide = () => {
    setDirection("left")
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
      setIsAnimating(false)
    }, 500)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide()
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative h-[600px] w-full overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={cn(
            "absolute inset-0 transition-transform duration-500 ease-in-out",
            currentSlide === index ? "z-10" : "z-0",
            isAnimating && currentSlide === index
              ? direction === "right"
                ? "-translate-x-full"
                : "translate-x-full"
              : "",
            isAnimating && currentSlide !== index ? (direction === "right" ? "translate-x-0" : "translate-x-0") : "",
            !isAnimating && currentSlide === index ? "translate-x-0" : "",
            !isAnimating && currentSlide !== index
              ? direction === "right"
                ? "translate-x-full"
                : "-translate-x-full"
              : "",
          )}
        >
          {/* Gestion spéciale pour l'image de la femme professionnelle */}
          {slide.image === "/hero/professional-woman.png" ? (
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a2342] via-[#1a3a5c] to-[#0a2342]">
              <div className="absolute inset-0 flex">
                {/* Section gauche - Texte */}
                <div className="flex-1 flex items-center justify-center p-8 pr-4">
                  <div className="text-center text-white max-w-2xl">
                    <div
                      className={cn(
                        "mb-4 transition-all duration-1000",
                        currentSlide === index ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
                      )}
                    >
                      <h1 className="mb-4 text-3xl font-bold md:text-5xl lg:text-6xl">
                        <span className="text-[#d4af37] animate-pulse">WALÈBO</span> Voyages
                      </h1>
                      <h2 className="mb-2 text-xl font-semibold md:text-2xl lg:text-3xl">{slide.title}</h2>
                      <p className="mx-auto mb-6 max-w-2xl text-sm md:text-base lg:text-lg">{slide.subtitle}</p>
                      <Button asChild size="lg" className="bg-[#d4af37] text-black hover:bg-[#d4af37]/90">
                        <Link href={slide.buttonLink}>{slide.buttonText}</Link>
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Section droite - Image de la femme professionnelle collée au bord */}
                <div className="flex-1 relative overflow-hidden">
                  {/* Cercle décoratif en arrière-plan */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-[#d4af37]/20 to-[#009173]/20 rounded-full blur-3xl animate-pulse"></div>

                  {/* Image principale - collée au bord droit */}
                  <div className="absolute top-0 right-0 h-full flex items-end justify-end">
                    <Image
                      src={slide.image || "/placeholder.svg"}
                      alt="Professionnelle WALEBO Voyages"
                      width={450}
                      height={600}
                      className="object-contain object-bottom h-full transition-transform duration-1000 hover:scale-105"
                      style={{
                        transform: "translateX(20px)", // Légèrement décalée vers la droite pour coller au bord
                        maxHeight: "100%",
                      }}
                      priority={index === 0}
                    />
                  </div>

                  {/* Éléments décoratifs flottants */}
                  <div className="absolute top-20 left-20 w-8 h-8 bg-[#d4af37] rounded-full animate-bounce opacity-80"></div>
                  <div className="absolute bottom-32 left-12 w-6 h-6 bg-[#009173] rounded-full animate-ping opacity-60"></div>
                  <div className="absolute top-1/2 left-8 w-4 h-4 bg-white rounded-full animate-pulse opacity-40"></div>
                  <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-[#d4af37] rounded-full animate-bounce opacity-50"></div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <Image
                src={slide.image || "/placeholder.svg"}
                alt={`Slide ${index + 1}`}
                fill
                className="object-cover"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white md:px-10">
                <div
                  className={cn(
                    "mb-4 transition-all duration-1000",
                    currentSlide === index ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0",
                  )}
                >
                  <h1 className="mb-4 text-3xl font-bold md:text-5xl lg:text-6xl">
                    <span className="text-[#d4af37] animate-pulse">WALÈBO</span> Voyages
                  </h1>
                  <h2 className="mb-2 text-xl font-semibold md:text-2xl lg:text-3xl">{slide.title}</h2>
                  <p className="mx-auto mb-6 max-w-2xl text-sm md:text-base lg:text-lg">{slide.subtitle}</p>
                  <Button asChild size="lg" className="bg-[#d4af37] text-black hover:bg-[#d4af37]/90">
                    <Link href={slide.buttonLink}>{slide.buttonText}</Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white transition-all hover:bg-black/50"
        aria-label="Slide précédente"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white transition-all hover:bg-black/50"
        aria-label="Slide suivante"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? "right" : "left")
              setIsAnimating(true)
              setTimeout(() => {
                setCurrentSlide(index)
                setIsAnimating(false)
              }, 500)
            }}
            className={`h-2 w-8 rounded-full transition-all ${currentSlide === index ? "bg-[#d4af37]" : "bg-white/50"}`}
            aria-label={`Aller à la slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
