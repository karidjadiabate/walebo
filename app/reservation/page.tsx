"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card } from "@/components/ui/card"
import {
  Plane,
  Car,
  Bus,
  Palmtree,
  Check,
  ArrowRight,
  CalendarIcon,
  User,
  Mail,
  Phone,
  Info,
  Shield,
  Clock,
  Users,
  MapPin,
  Settings,
  AlertCircle,
  ArrowLeft,
} from "lucide-react"

type Service = "aerien" | "covoiturage" | "urbain" | "sejours"

export default function ReservationPage() {
  const searchParams = useSearchParams()
  const [step, setStep] = useState(1)
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  const [formData, setFormData] = useState({
    // Informations personnelles
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",

    // Détails du voyage
    dateDepart: "",
    dateRetour: "",
    villeDepart: "",
    villeArrivee: "",
    nombrePassagers: "1",

    // Préférences spécifiques (aérien)
    classeVoyage: "",
    siegePreference: "",
    bagages: "",
    repas: "",

    // Préférences covoiturage
    pointDepart: "",
    pointArrivee: "",
    heureDepart: "",

    // Préférences urbain
    typeTransport: "",
    dureeLocation: "",

    // Préférences séjours
    typeHebergement: "",
    nombreNuits: "",
    pension: "",

    // Demandes supplémentaires
    demandesSpeciales: "",
  })

  useEffect(() => {
    const service = searchParams?.get("service") as Service
    if (service && ["aerien", "covoiturage", "urbain", "sejours"].includes(service)) {
      setSelectedService(service)
      setStep(2)
    }
  }, [searchParams])

  const services = [
    {
      id: "aerien" as Service,
      title: "Transport Aérien",
      description: "Vols nationaux et internationaux vers toutes destinations",
      icon: Plane,
      gradient: "from-teal-400 to-teal-600",
      iconGradient: "from-teal-500 to-teal-700",
    },
    {
      id: "covoiturage" as Service,
      title: "Covoiturage",
      description: "Solution économique et écologique pour vos trajets",
      icon: Car, // Placeholder, might change to Users if needed for confirmation
      gradient: "from-emerald-400 to-teal-600",
      iconGradient: "from-emerald-500 to-teal-700",
    },
    {
      id: "urbain" as Service,
      title: "Transport Urbain",
      description: "Location de véhicules avec ou sans chauffeur",
      icon: Bus,
      gradient: "from-amber-400 to-orange-600",
      iconGradient: "from-amber-500 to-orange-700",
    },
    {
      id: "sejours" as Service,
      title: "Séjours & Circuits",
      description: "Voyages organisés et circuits touristiques",
      icon: Palmtree,
      gradient: "from-[#0a2342] to-[#009173]",
      iconGradient: "from-[#0a2342] to-[#009173]",
    },
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceSelect = (service: Service) => {
    setSelectedService(service)
    setStep(2)
  }

  const handleBack = () => {
    if (step === 2) {
      setStep(1)
      setSelectedService(null)
    }
  }

  const handleContinue = () => {
    if (step === 2) {
      setStep(3)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", { service: selectedService, ...formData })
    // Handle form submission
  }

  const renderServiceSpecificFields = () => {
    if (!selectedService) return null

    switch (selectedService) {
      case "aerien":
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="classeVoyage" className="text-sm font-medium text-gray-700">
                Classe de voyage
              </Label>
              <Select value={formData.classeVoyage} onValueChange={(value) => handleInputChange("classeVoyage", value)}>
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Sélectionnez la classe" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="economique" className="text-white focus:bg-[#007d63] focus:text-white">
                    Économique
                  </SelectItem>
                  <SelectItem value="premium" className="text-white focus:bg-[#007d63] focus:text-white">
                    Premium Economy
                  </SelectItem>
                  <SelectItem value="affaires" className="text-white focus:bg-[#007d63] focus:text-white">
                    Affaires
                  </SelectItem>
                  <SelectItem value="premiere" className="text-white focus:bg-[#007d63] focus:text-white">
                    Première
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bagages" className="text-sm font-medium text-gray-700">
                Nombre de bagages
              </Label>
              <Select value={formData.bagages} onValueChange={(value) => handleInputChange("bagages", value)}>
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Nombre de bagages" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="0" className="text-white focus:bg-[#007d63] focus:text-white">
                    Bagage à main uniquement
                  </SelectItem>
                  <SelectItem value="1" className="text-white focus:bg-[#007d63] focus:text-white">
                    1 bagage en soute
                  </SelectItem>
                  <SelectItem value="2" className="text-white focus:bg-[#007d63] focus:text-white">
                    2 bagages en soute
                  </SelectItem>
                  <SelectItem value="3" className="text-white focus:bg-[#007d63] focus:text-white">
                    3 bagages ou plus
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="siegePreference" className="text-sm font-medium text-gray-700">
                Préférence de siège
              </Label>
              <Select
                value={formData.siegePreference}
                onValueChange={(value) => handleInputChange("siegePreference", value)}
              >
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Préférence de siège" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="hublot" className="text-white focus:bg-[#007d63] focus:text-white">
                    Hublot
                  </SelectItem>
                  <SelectItem value="couloir" className="text-white focus:bg-[#007d63] focus:text-white">
                    Couloir
                  </SelectItem>
                  <SelectItem value="aucune" className="text-white focus:bg-[#007d63] focus:text-white">
                    Aucune préférence
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="repas" className="text-sm font-medium text-gray-700">
                Préférence repas
              </Label>
              <Select value={formData.repas} onValueChange={(value) => handleInputChange("repas", value)}>
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Type de repas" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="standard" className="text-white focus:bg-[#007d63] focus:text-white">
                    Standard
                  </SelectItem>
                  <SelectItem value="vegetarien" className="text-white focus:bg-[#007d63] focus:text-white">
                    Végétarien
                  </SelectItem>
                  <SelectItem value="halal" className="text-white focus:bg-[#007d63] focus:text-white">
                    Halal
                  </SelectItem>
                  <SelectItem value="casher" className="text-white focus:bg-[#007d63] focus:text-white">
                    Casher
                  </SelectItem>
                  <SelectItem value="diabetique" className="text-white focus:bg-[#007d63] focus:text-white">
                    Diabétique
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      case "covoiturage":
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="pointDepart" className="text-sm font-medium text-gray-700">
                Point de départ précis
              </Label>
              <Input
                id="pointDepart"
                value={formData.pointDepart}
                onChange={(e) => handleInputChange("pointDepart", e.target.value)}
                placeholder="Adresse de départ"
                className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pointArrivee" className="text-sm font-medium text-gray-700">
                Point d'arrivée précis
              </Label>
              <Input
                id="pointArrivee"
                value={formData.pointArrivee}
                onChange={(e) => handleInputChange("pointArrivee", e.target.value)}
                placeholder="Adresse d'arrivée"
                className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="heureDepart" className="text-sm font-medium text-gray-700">
                Heure de départ souhaitée
              </Label>
              <Input
                id="heureDepart"
                type="time"
                value={formData.heureDepart}
                onChange={(e) => handleInputChange("heureDepart", e.target.value)}
                className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
              />
            </div>
          </div>
        )

      case "urbain":
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="typeTransport" className="text-sm font-medium text-gray-700">
                Type de transport
              </Label>
              <Select
                value={formData.typeTransport}
                onValueChange={(value) => handleInputChange("typeTransport", value)}
              >
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Type de véhicule" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="berline" className="text-white focus:bg-[#007d63] focus:text-white">
                    Berline
                  </SelectItem>
                  <SelectItem value="van" className="text-white focus:bg-[#007d63] focus:text-white">
                    Van / Minibus
                  </SelectItem>
                  <SelectItem value="bus" className="text-white focus:bg-[#007d63] focus:text-white">
                    Bus
                  </SelectItem>
                  <SelectItem value="suv" className="text-white focus:bg-[#007d63] focus:text-white">
                    SUV
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="dureeLocation" className="text-sm font-medium text-gray-700">
                Durée de location
              </Label>
              <Select
                value={formData.dureeLocation}
                onValueChange={(value) => handleInputChange("dureeLocation", value)}
              >
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Durée" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="quelques-heures" className="text-white focus:bg-[#007d63] focus:text-white">
                    Quelques heures
                  </SelectItem>
                  <SelectItem value="journee" className="text-white focus:bg-[#007d63] focus:text-white">
                    Journée complète
                  </SelectItem>
                  <SelectItem value="plusieurs-jours" className="text-white focus:bg-[#007d63] focus:text-white">
                    Plusieurs jours
                  </SelectItem>
                  <SelectItem value="semaine" className="text-white focus:bg-[#007d63] focus:text-white">
                    Une semaine ou plus
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      case "sejours":
        return (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="typeHebergement" className="text-sm font-medium text-gray-700">
                Type d'hébergement
              </Label>
              <Select
                value={formData.typeHebergement}
                onValueChange={(value) => handleInputChange("typeHebergement", value)}
              >
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Type d'hébergement" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="hotel-3" className="text-white focus:bg-[#007d63] focus:text-white">
                    Hôtel 3 étoiles
                  </SelectItem>
                  <SelectItem value="hotel-4" className="text-white focus:bg-[#007d63] focus:text-white">
                    Hôtel 4 étoiles
                  </SelectItem>
                  <SelectItem value="hotel-5" className="text-white focus:bg-[#007d63] focus:text-white">
                    Hôtel 5 étoiles
                  </SelectItem>
                  <SelectItem value="resort" className="text-white focus:bg-[#007d63] focus:text-white">
                    Resort / All-inclusive
                  </SelectItem>
                  <SelectItem value="appartement" className="text-white focus:bg-[#007d63] focus:text-white">
                    Appartement
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nombreNuits" className="text-sm font-medium text-gray-700">
                Nombre de nuits
              </Label>
              <Input
                id="nombreNuits"
                type="number"
                min="1"
                value={formData.nombreNuits}
                onChange={(e) => handleInputChange("nombreNuits", e.target.value)}
                placeholder="Nombre de nuits"
                className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="pension" className="text-sm font-medium text-gray-700">
                Type de pension
              </Label>
              <Select value={formData.pension} onValueChange={(value) => handleInputChange("pension", value)}>
                <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                  <SelectValue placeholder="Type de pension" />
                </SelectTrigger>
                <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                  <SelectItem value="petit-dejeuner" className="text-white focus:bg-[#007d63] focus:text-white">
                    Petit déjeuner
                  </SelectItem>
                  <SelectItem value="demi-pension" className="text-white focus:bg-[#007d63] focus:text-white">
                    Demi-pension
                  </SelectItem>
                  <SelectItem value="pension-complete" className="text-white focus:bg-[#007d63] focus:text-white">
                    Pension complète
                  </SelectItem>
                  <SelectItem value="all-inclusive" className="text-white focus:bg-[#007d63] focus:text-white">
                    All-inclusive
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-[#0a2342] via-[#0a2342] to-[#009173] py-16 md:py-20">
        <div className="absolute inset-0 bg-[url('/abstract-modern-pattern.jpg')] opacity-5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h1 className="text-4xl md:text-5xl font-light mb-4">
              Réservez Votre <span className="font-bold text-[#009173]">Voyage</span>
            </h1>
            <p className="text-lg text-gray-200 font-light">Commencez votre aventure en quelques étapes simples</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Progress Indicator */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    s === step
                      ? "bg-gradient-to-br from-[#009173] to-[#00b894] text-white shadow-lg scale-110"
                      : s < step
                        ? "bg-[#009173] text-white"
                        : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {s < step ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-16 md:w-24 h-1 mx-2 transition-all duration-300 ${
                      s < step ? "bg-[#009173]" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-center gap-12 md:gap-24 mt-4">
            <span className={`text-sm font-medium ${step >= 1 ? "text-[#009173]" : "text-gray-400"}`}>Service</span>
            <span className={`text-sm font-medium ${step >= 2 ? "text-[#009173]" : "text-gray-400"}`}>Détails</span>
            <span className={`text-sm font-medium ${step >= 3 ? "text-[#009173]" : "text-gray-400"}`}>
              Confirmation
            </span>
          </div>
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-[#009173]/10 text-[#009173] px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Info className="w-4 h-4" />
                Étape 1 sur 3
              </div>
              <h2 className="text-3xl font-light mb-3">
                Sélectionnez votre <span className="font-bold text-[#009173]">service</span>
              </h2>
              <p className="text-gray-600">Choisissez le type de voyage qui vous convient</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {services.map((service) => {
                const Icon = service.icon
                const isSelected = selectedService === service.id

                return (
                  <Card
                    key={service.id}
                    onClick={() => handleServiceSelect(service.id)}
                    className={`relative overflow-hidden cursor-pointer transition-all duration-300 group hover:shadow-2xl ${
                      isSelected ? "ring-2 ring-[#009173] shadow-xl" : "hover:scale-105"
                    }`}
                  >
                    {/* Background gradient */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-5 group-hover:opacity-10 transition-opacity`}
                    />

                    {/* Animated blob */}
                    <div
                      className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${service.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-all duration-500 group-hover:scale-150`}
                    />

                    <div className="relative p-6 flex flex-col items-center text-center h-full">
                      {/* Icon */}
                      <div
                        className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.iconGradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      {/* Content */}
                      <h3 className="text-xl font-semibold mb-2 text-gray-900">{service.title}</h3>
                      <p className="text-sm text-gray-600 mb-6 flex-grow">{service.description}</p>

                      {/* Selection indicator */}
                      <div
                        className={`w-full h-1 rounded-full transition-all duration-300 ${
                          isSelected ? "bg-[#009173]" : "bg-gray-200 group-hover:bg-gray-300"
                        }`}
                      />

                      {/* Arrow indicator */}
                      <div
                        className={`absolute bottom-4 right-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected
                            ? "bg-[#009173] text-white"
                            : "bg-gray-100 text-gray-400 group-hover:bg-gray-200 group-hover:text-gray-600"
                        }`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </Card>
                )
              })}
            </div>

            {selectedService && (
              <div className="flex justify-center">
                <Button
                  onClick={() => setStep(2)}
                  size="lg"
                  className="bg-gradient-to-r from-[#009173] to-[#00b894] hover:from-[#00b894] hover:to-[#009173] text-white px-12 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Continuer
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Form Details */}
        {step === 2 && selectedService && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-[#009173]/10 text-[#009173] px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Info className="w-4 h-4" />
                Étape 2 sur 3
              </div>
              <h2 className="text-3xl font-light mb-3">
                Complétez vos <span className="font-bold text-[#009173]">informations</span>
              </h2>
              <p className="text-gray-600">Remplissez le formulaire pour finaliser votre réservation</p>
            </div>

            <Card className="relative overflow-hidden shadow-lg">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-[url('/abstract-modern-pattern.jpg')] opacity-[0.02]" />

              <form onSubmit={handleSubmit} className="relative p-8 space-y-8">
                {/* Section: Informations personnelles */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#009173] to-[#00b894] flex items-center justify-center">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900">Informations personnelles</h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="nom" className="text-sm font-medium text-gray-700">
                        Nom *
                      </Label>
                      <Input
                        id="nom"
                        required
                        value={formData.nom}
                        onChange={(e) => handleInputChange("nom", e.target.value)}
                        placeholder="Votre nom"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="prenom" className="text-sm font-medium text-gray-700">
                        Prénom *
                      </Label>
                      <Input
                        id="prenom"
                        required
                        value={formData.prenom}
                        onChange={(e) => handleInputChange("prenom", e.target.value)}
                        placeholder="Votre prénom"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="votre@email.com"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telephone" className="text-sm font-medium text-gray-700">
                        Téléphone *
                      </Label>
                      <Input
                        id="telephone"
                        type="tel"
                        required
                        value={formData.telephone}
                        onChange={(e) => handleInputChange("telephone", e.target.value)}
                        placeholder="+221 XX XXX XX XX"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="adresse" className="text-sm font-medium text-gray-700">
                        Adresse
                      </Label>
                      <Input
                        id="adresse"
                        value={formData.adresse}
                        onChange={(e) => handleInputChange("adresse", e.target.value)}
                        placeholder="Votre adresse complète"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-white text-sm text-gray-500">Détails du voyage</span>
                  </div>
                </div>

                {/* Section: Détails du voyage */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center">
                      <CalendarIcon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 uppercase tracking-tight text-gray-400 text-xs">
                      Détails du voyage
                    </h3>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="dateDepart" className="text-sm font-medium text-gray-700">
                        Date de départ *
                      </Label>
                      <Input
                        id="dateDepart"
                        type="date"
                        required
                        value={formData.dateDepart}
                        onChange={(e) => handleInputChange("dateDepart", e.target.value)}
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="dateRetour" className="text-sm font-medium text-gray-700">
                        Date de retour (optionnel)
                      </Label>
                      <Input
                        id="dateRetour"
                        type="date"
                        value={formData.dateRetour}
                        onChange={(e) => handleInputChange("dateRetour", e.target.value)}
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="villeDepart" className="text-sm font-medium text-gray-700">
                        Ville de départ *
                      </Label>
                      <Input
                        id="villeDepart"
                        required
                        value={formData.villeDepart}
                        onChange={(e) => handleInputChange("villeDepart", e.target.value)}
                        placeholder="Ville de départ"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="villeArrivee" className="text-sm font-medium text-gray-700">
                        Ville d'arrivée *
                      </Label>
                      <Input
                        id="villeArrivee"
                        required
                        value={formData.villeArrivee}
                        onChange={(e) => handleInputChange("villeArrivee", e.target.value)}
                        placeholder="Ville d'arrivée"
                        className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="nombrePassagers" className="text-sm font-medium text-gray-700">
                        Passagers *
                      </Label>
                      <Select
                        value={formData.nombrePassagers}
                        onValueChange={(value) => handleInputChange("nombrePassagers", value)}
                      >
                        <SelectTrigger className="h-12 border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200">
                          <SelectValue placeholder="Nombre de passagers" />
                        </SelectTrigger>
                        <SelectContent position="popper" sideOffset={4} className="bg-[#009173] border-[#009173]">
                          <SelectItem value="1" className="text-white focus:bg-[#007d63] focus:text-white">
                            1 passager
                          </SelectItem>
                          <SelectItem value="2" className="text-white focus:bg-[#007d63] focus:text-white">
                            2 passagers
                          </SelectItem>
                          <SelectItem value="3" className="text-white focus:bg-[#007d63] focus:text-white">
                            3 passagers
                          </SelectItem>
                          <SelectItem value="4" className="text-white focus:bg-[#007d63] focus:text-white">
                            4 passagers
                          </SelectItem>
                          <SelectItem value="5" className="text-white focus:bg-[#007d63] focus:text-white">
                            5 passagers ou plus
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-white text-sm text-gray-500">Préférences spécifiques</span>
                  </div>
                </div>

                {/* Section: Service-specific fields */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0a2342] to-teal-700 flex items-center justify-center">
                      <Info className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 uppercase tracking-tight text-gray-400 text-xs">
                      Préférences spécifiques
                    </h3>
                  </div>

                  {renderServiceSpecificFields()}
                </div>

                {/* Divider */}
                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="px-4 bg-white text-sm text-gray-500">Demandes supplémentaires</span>
                  </div>
                </div>

                {/* Section: Demandes supplémentaires */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 uppercase tracking-tight text-gray-400 text-xs">
                      Demandes supplémentaires
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="demandesSpeciales" className="text-sm font-medium text-gray-700">
                      Demandes spéciales (optionnel)
                    </Label>
                    <Textarea
                      id="demandesSpeciales"
                      value={formData.demandesSpeciales}
                      onChange={(e) => handleInputChange("demandesSpeciales", e.target.value)}
                      placeholder="Besoins spéciaux, allergies, demandes particulières..."
                      rows={4}
                      className="border-0 bg-gray-50/80 shadow-sm hover:shadow-md focus:shadow-lg transition-all duration-200 resize-none"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleBack}
                    className="flex-1 h-12 text-base bg-transparent"
                  >
                    Retour
                  </Button>
                  <Button
                    type="button"
                    onClick={handleContinue}
                    className="flex-1 h-12 bg-gradient-to-r from-[#009173] to-[#00b894] hover:from-[#00b894] hover:to-[#009173] text-white text-base shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Continuer
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        )}

        {/* Step 3: Booking Confirmation Recap */}
        {step === 3 && selectedService && (
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#009173]/10 to-[#00b894]/10 text-[#009173] px-5 py-2.5 rounded-full text-sm font-semibold mb-4 shadow-sm">
                <Check className="w-4 h-4" />
                Réservation complète
              </div>
              <h2 className="text-3xl md:text-4xl font-light mb-2">
                Récapitulatif de <span className="font-bold text-[#009173]">réservation</span>
              </h2>
              <p className="text-gray-600">Vérifiez vos informations avant de confirmer</p>
            </div>

            {/* Booking Receipt Card */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-100 mb-8">
              {/* Header with booking number */}
              <div className="bg-gradient-to-r from-[#0a2342] via-[#009173] to-[#0a2342] p-8 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] bg-repeat" />
                </div>
                <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <p className="text-white/80 text-sm font-medium mb-2">NUMÉRO DE RÉSERVATION</p>
                    <p className="text-3xl font-bold tracking-wider">
                      #WLB-{Math.random().toString(36).substring(2, 8).toUpperCase()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-white/80 text-sm font-medium mb-2">DATE DE RÉSERVATION</p>
                    <p className="text-lg font-semibold">
                      {new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" })}
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="p-8 md:p-10">
                {/* Service Badge */}
                <div className="flex items-center gap-4 mb-8 pb-8 border-b-2 border-dashed border-gray-200">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#009173] to-[#00b894] flex items-center justify-center shadow-lg">
                    {selectedService === "aerien" && <Plane className="w-8 h-8 text-white" />}
                    {selectedService === "urbain" && <Car className="w-8 h-8 text-white" />}
                    {selectedService === "covoiturage" && <Users className="w-8 h-8 text-white" />}
                    {selectedService === "sejours" && <MapPin className="w-8 h-8 text-white" />}
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">SERVICE RÉSERVÉ</p>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {services.find((s) => s.id === selectedService)?.title}
                    </h3>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Left Column */}
                  <div className="space-y-8">
                    {/* Passenger Information */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-[#009173]/10 flex items-center justify-center">
                          <User className="w-4 h-4 text-[#009173]" />
                        </div>
                        <h4 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Passager Principal</h4>
                      </div>
                      <div className="space-y-3 pl-10">
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Nom complet</p>
                          <p className="text-lg font-semibold text-gray-900">
                            {formData.nom} {formData.prenom}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Email</p>
                          <p className="font-medium text-gray-700">{formData.email}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Téléphone</p>
                          <p className="font-medium text-gray-700">{formData.telephone}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Nombre de passagers</p>
                          <p className="font-medium text-gray-700">{formData.nombrePassagers}</p>
                        </div>
                      </div>
                    </div>

                    {/* Travel Route */}
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-[#009173]/10 flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-[#009173]" />
                        </div>
                        <h4 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Itinéraire</h4>
                      </div>
                      <div className="pl-10">
                        <div className="relative">
                          <div className="absolute left-2 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#009173] to-[#00b894]" />
                          <div className="space-y-6">
                            <div className="flex items-start gap-4">
                              <div className="w-5 h-5 rounded-full bg-[#009173] border-4 border-white shadow-md flex-shrink-0 mt-1" />
                              <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Départ</p>
                                <p className="text-lg font-bold text-gray-900">{formData.villeDepart}</p>
                                <p className="text-sm text-gray-600 mt-1">{formData.dateDepart}</p>
                              </div>
                            </div>
                            <div className="flex items-start gap-4">
                              <div className="w-5 h-5 rounded-full bg-[#00b894] border-4 border-white shadow-md flex-shrink-0 mt-1" />
                              <div>
                                <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Arrivée</p>
                                <p className="text-lg font-bold text-gray-900">{formData.villeArrivee}</p>
                                {formData.dateRetour && (
                                  <p className="text-sm text-gray-600 mt-1">Retour: {formData.dateRetour}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-8">
                    {/* Preferences */}
                    {(formData.classeVoyage || formData.bagages || formData.repas) && (
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-8 h-8 rounded-lg bg-[#009173]/10 flex items-center justify-center">
                            <Settings className="w-4 h-4 text-[#009173]" />
                          </div>
                          <h4 className="font-bold text-gray-900 uppercase text-sm tracking-wide">Préférences</h4>
                        </div>
                        <div className="space-y-3 pl-10">
                          {formData.classeVoyage && (
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                              <p className="text-sm text-gray-600">Classe de voyage</p>
                              <p className="font-semibold text-gray-900">{formData.classeVoyage}</p>
                            </div>
                          )}
                          {formData.bagages && (
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                              <p className="text-sm text-gray-600">Bagages</p>
                              <p className="font-semibold text-gray-900">{formData.bagages}</p>
                            </div>
                          )}
                          {formData.repas && (
                            <div className="flex items-center justify-between py-2 border-b border-gray-100">
                              <p className="text-sm text-gray-600">Préférence repas</p>
                              <p className="font-semibold text-gray-900">{formData.repas}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* QR Code Placeholder */}
                    <div className="bg-gray-50 rounded-xl p-6 border-2 border-dashed border-gray-200">
                      <div className="text-center">
                        <div className="w-32 h-32 mx-auto bg-white rounded-lg shadow-inner flex items-center justify-center mb-3">
                          <div className="w-24 h-24 bg-gradient-to-br from-[#009173] to-[#00b894] rounded-lg opacity-20" />
                        </div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">Code QR de réservation</p>
                      </div>
                    </div>

                    {/* Price Summary */}
                    <div className="bg-gradient-to-br from-[#009173]/5 to-[#00b894]/5 rounded-xl p-6 border border-[#009173]/20">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">Prix du service</span>
                          <span className="font-medium text-gray-900">Sur devis</span>
                        </div>
                        <div className="border-t border-[#009173]/20 pt-3">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-gray-900">Total estimé</span>
                            <span className="text-2xl font-bold text-[#009173]">À confirmer</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Special Requests */}
                {formData.demandesSpeciales && (
                  <div className="mt-8 pt-8 border-t-2 border-dashed border-gray-200">
                    <div className="flex items-start gap-3 bg-amber-50/50 border border-amber-200 rounded-xl p-5">
                      <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-amber-900 mb-2 uppercase tracking-wide">
                          Demandes supplémentaires
                        </p>
                        <p className="text-sm text-amber-800 leading-relaxed">{formData.demandesSpeciales}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="bg-gray-50 px-8 md:px-10 py-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 text-center">
                  Cette réservation sera confirmée après validation par notre équipe. Vous recevrez un email de
                  confirmation avec tous les détails.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep(2)}
                className="flex-1 h-14 text-base font-medium border-2 border-gray-300 hover:border-[#009173] hover:text-[#009173] transition-all duration-300"
              >
                <ArrowLeft className="mr-2 w-5 h-5" />
                Modifier
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 h-14 bg-gradient-to-r from-[#009173] to-[#00b894] hover:from-[#00b894] hover:to-[#009173] text-white text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Confirmer la réservation
                  <Check className="ml-2 w-5 h-5" />
                </span>
                <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Info Section */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-10 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-light mb-3">
                Informations <span className="font-bold text-[#009173]">importantes</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-[#009173]/5 to-transparent" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#009173]/10 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-all duration-500" />
                <div className="relative p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[#009173] to-[#00b894] flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">Paiement sécurisé</h3>
                  <p className="text-sm text-gray-600">
                    Vos données sont protégées avec un cryptage SSL de niveau bancaire.
                  </p>
                </div>
              </Card>

              <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-all duration-500" />
                <div className="relative p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-teal-600 to-teal-800 flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">Confirmation rapide</h3>
                  <p className="text-sm text-gray-600">Recevez une confirmation par email sous 24h ouvrées.</p>
                </div>
              </Card>

              <Card className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-500/10 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-all duration-500" />
                <div className="relative p-6">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900">Support 24/7</h3>
                  <p className="text-sm text-gray-600">
                    Notre équipe est disponible pour répondre à toutes vos questions.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
