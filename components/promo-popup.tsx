"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Plane, MapPin, Mail } from "lucide-react"

export default function PromoPopup() {
  const [showPopup, setShowPopup] = useState(false)
  const [email, setEmail] = useState("")

  useEffect(() => {
    // Vérifier si le popup a déjà été affiché dans cette session
    const popupShown = sessionStorage.getItem("walebo-promo-shown")

    if (!popupShown) {
      // Afficher le popup après 3 secondes
      const timer = setTimeout(() => {
        setShowPopup(true)
        sessionStorage.setItem("walebo-promo-shown", "true")
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [])

  const handleRevealDeal = () => {
    if (email) {
      // Simuler l'envoi de l'email
      alert(`Félicitations ! Votre code de réduction a été envoyé à ${email}`)
      setShowPopup(false)
    }
  }

  return (
    <Dialog open={showPopup} onOpenChange={setShowPopup}>
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden bg-white border-0 shadow-2xl">
        <div className="relative flex">
          {/* Section gauche - Contenu */}
          <div className="flex-1 p-8 bg-white">
            {/* Logo/Branding */}
            <div className="mb-6">
              <div className="flex flex-col items-start">
                <span className="text-3xl font-bold text-[#009173]">WALÈBO</span>
                <span className="text-sm font-medium text-gray-600">Voyages</span>
              </div>
            </div>

            {/* Titre principal */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-[#0a2342] mb-2">MYSTERY</h2>
              <h3 className="text-3xl font-bold text-[#009173]">DISCOUNT</h3>
            </div>

            {/* Description */}
            <p className="text-gray-600 mb-6 text-lg">
              Obtenez jusqu'à <span className="font-bold text-[#d4af37]">50% de réduction</span> + assistance visa
              gratuite ✈️
            </p>

            {/* Champ email */}
            <div className="mb-6">
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                <Input
                  type="email"
                  placeholder="votre email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 py-3 text-lg border-2 border-gray-200 focus:border-[#009173] rounded-lg"
                />
              </div>
            </div>

            {/* Bouton principal */}
            <Button
              onClick={handleRevealDeal}
              className="w-full bg-[#0a2342] hover:bg-[#0a2342]/90 text-white font-bold py-4 text-lg rounded-lg mb-4 transition-all duration-300 hover:scale-105"
            >
              RÉVÉLER MON OFFRE
            </Button>

            {/* Lien de fermeture */}
            <div className="text-center">
              <button
                onClick={() => setShowPopup(false)}
                className="text-gray-500 hover:text-gray-700 text-sm transition-colors duration-300"
              >
                non, ça va
              </button>
            </div>
          </div>

          {/* Section droite - Image/Visuel */}
          <div className="flex-1 relative bg-gradient-to-br from-[#009173]/10 via-blue-50 to-[#d4af37]/10 flex items-center justify-center">
            {/* Badge de réduction */}
            <div className="absolute top-6 right-6 bg-[#0a2342] text-white px-4 py-2 rounded-full transform rotate-12 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">50%</div>
                <div className="text-xs font-medium">OFF</div>
              </div>
            </div>

            {/* Éléments visuels de voyage */}
            <div className="relative">
              {/* Avion principal */}
              <div className="relative z-10 bg-white rounded-2xl p-6 shadow-xl transform -rotate-6 hover:rotate-0 transition-transform duration-500">
                <Plane className="h-16 w-16 text-[#009173] mb-4" />
                <div className="text-[#0a2342] font-bold text-lg">Billets d'avion</div>
                <div className="text-gray-600 text-sm">Destinations mondiales</div>
              </div>

              {/* Carte de voyage */}
              <div className="absolute -bottom-4 -right-4 bg-[#d4af37] rounded-xl p-4 shadow-lg transform rotate-12 hover:rotate-6 transition-transform duration-500">
                <MapPin className="h-8 w-8 text-white mb-2" />
                <div className="text-white font-bold text-sm">Circuits</div>
                <div className="text-white/80 text-xs">Sur mesure</div>
              </div>

              {/* Éléments décoratifs */}
              <div className="absolute -top-8 -left-8 w-16 h-16 bg-[#009173]/20 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-8 left-8 w-12 h-12 bg-[#d4af37]/20 rounded-full animate-bounce"></div>
              <div className="absolute top-16 -right-12 w-8 h-8 bg-[#0a2342]/20 rounded-full animate-ping"></div>
            </div>

            {/* Éléments flottants */}
            <div className="absolute bottom-1/4 right-8 text-3xl animate-pulse">🌍</div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
