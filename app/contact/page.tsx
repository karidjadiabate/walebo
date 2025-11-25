"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, subject: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(formData)
    alert("Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.")
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    })
  }

  return (
    <>
      <section className="relative bg-gradient-to-br from-[#0a2342] via-[#0d2d52] to-[#0a2342] py-24 md:py-32">
        <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-5" />
        <div className="container relative px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-[#009173]">Contact</p>
            <h1 className="mb-6 text-4xl font-light tracking-tight text-white md:text-6xl">
              Parlons de votre <span className="font-bold text-[#009173]">projet</span>
            </h1>
            <p className="text-lg leading-relaxed text-gray-300">
              Prêt à transformer vos rêves de voyage en réalité ? Notre équipe d'experts est à votre disposition pour
              vous accompagner.
            </p>
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24">
        <div className="absolute inset-0">
          <img src="/abstract-geometric-pattern.png" alt="Background pattern" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-white/95" />
        </div>

        <div className="container relative mx-auto max-w-[1400px] px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
            <div className="lg:col-span-2">
              <h2 className="mb-8 text-3xl font-light tracking-tight">
                Restons en <span className="font-bold text-[#009173]">contact</span>
              </h2>
              <p className="mb-10 text-gray-600 leading-relaxed">
                Notre équipe est disponible pour répondre à toutes vos questions. N'hésitez pas à nous contacter par le
                moyen qui vous convient le mieux.
              </p>

              <div className="space-y-8">
                <div className="group flex items-start gap-4 transition-all hover:translate-x-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]/10 transition-colors group-hover:bg-[#009173]">
                    <MapPin className="h-5 w-5 text-[#009173] transition-colors group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-[#0a2342]">Notre adresse</h3>
                    <p className="text-sm text-gray-600">123 Avenue Principale</p>
                    <p className="text-sm text-gray-600">Kinshasa, RDC</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 transition-all hover:translate-x-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]/10 transition-colors group-hover:bg-[#009173]">
                    <Phone className="h-5 w-5 text-[#009173] transition-colors group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-[#0a2342]">Téléphone</h3>
                    <p className="text-sm text-gray-600">+243 123 456 789</p>
                    <p className="text-sm text-gray-600">+243 987 654 321</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 transition-all hover:translate-x-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]/10 transition-colors group-hover:bg-[#009173]">
                    <Mail className="h-5 w-5 text-[#009173] transition-colors group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-[#0a2342]">Email</h3>
                    <p className="text-sm text-gray-600">contact@walebo-voyages.com</p>
                    <p className="text-sm text-gray-600">reservation@walebo-voyages.com</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 transition-all hover:translate-x-2">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]/10 transition-colors group-hover:bg-[#009173]">
                    <Clock className="h-5 w-5 text-[#009173] transition-colors group-hover:text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-medium text-[#0a2342]">Heures d'ouverture</h3>
                    <p className="text-sm text-gray-600">Lun - Ven: 8h00 - 18h00</p>
                    <p className="text-sm text-gray-600">Samedi: 9h00 - 15h00</p>
                    <p className="text-sm text-gray-600">Dimanche: Fermé</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 rounded-2xl bg-gradient-to-br from-[#009173]/5 to-[#009173]/10 p-6 border border-[#009173]/20">
                <h3 className="mb-4 text-lg font-medium text-[#0a2342]">Pourquoi nous choisir ?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#009173] mt-0.5" />
                    <span className="text-sm text-gray-600">Réponse garantie sous 24h</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#009173] mt-0.5" />
                    <span className="text-sm text-gray-600">Experts en voyages personnalisés</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#009173] mt-0.5" />
                    <span className="text-sm text-gray-600">Support multilingue</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#009173] mt-0.5" />
                    <span className="text-sm text-gray-600">Tarifs transparents</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-xl shadow-[#009173]/5 md:p-10">
                <div className="mb-8">
                  <h2 className="mb-2 text-2xl font-light tracking-tight text-[#0a2342]">
                    Envoyez-nous un <span className="font-bold text-[#009173]">message</span>
                  </h2>
                  <p className="text-sm text-gray-600">
                    Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-sm font-medium text-[#0a2342]">
                        Prénom
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        placeholder="Jean"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="h-12 border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-sm font-medium text-[#0a2342]">
                        Nom
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        placeholder="Dupont"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="h-12 border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-[#0a2342]">
                        Email
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="jean.dupont@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="h-12 border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-sm font-medium text-[#0a2342]">
                        Téléphone
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+243 123 456 789"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="h-12 border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-sm font-medium text-[#0a2342]">
                      Sujet de votre demande
                    </Label>
                    <Select value={formData.subject} onValueChange={handleSelectChange} required>
                      <SelectTrigger className="h-12 border-gray-300 focus:border-[#009173] focus:ring-[#009173]">
                        <SelectValue placeholder="Sélectionnez un sujet" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="information">Demande d'information</SelectItem>
                        <SelectItem value="reservation">Nouvelle réservation</SelectItem>
                        <SelectItem value="modification">Modification de réservation</SelectItem>
                        <SelectItem value="reclamation">Réclamation</SelectItem>
                        <SelectItem value="partenariat">Opportunité de partenariat</SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium text-[#0a2342]">
                      Votre message
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Décrivez votre projet de voyage ou posez-nous vos questions..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="min-h-[160px] resize-none border-gray-300 focus:border-[#009173] focus:ring-[#009173]"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="h-12 w-full bg-[#009173] text-white hover:bg-[#007a5e] transition-all duration-300 hover:shadow-lg hover:shadow-[#009173]/30"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Envoyer le message
                  </Button>

                  <p className="text-center text-xs text-gray-500">
                    En soumettant ce formulaire, vous acceptez notre politique de confidentialité et nos conditions
                    d'utilisation.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920&h=600&fit=crop"
            alt="Carte du monde"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a2342]/95 via-[#0d2d52]/90 to-[#0a2342]/95" />
        </div>

        <div className="container relative mx-auto max-w-[1400px] px-4 md:px-6">
          <div className="mb-12 text-center">
            <p className="mb-4 text-sm font-medium uppercase tracking-wider text-[#009173]">Localisation</p>
            <h2 className="text-3xl font-light tracking-tight text-white md:text-4xl">
              Où nous <span className="font-bold text-[#009173]">trouver</span>
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-8">
              <h3 className="mb-6 text-2xl font-light text-white">
                Notre <span className="font-bold text-[#009173]">agence</span>
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-white">Adresse principale</h4>
                    <p className="text-sm text-gray-300">123 Avenue Principale</p>
                    <p className="text-sm text-gray-300">Kinshasa, RDC</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-white">Horaires d'ouverture</h4>
                    <p className="text-sm text-gray-300">Lundi - Vendredi: 8h00 - 18h00</p>
                    <p className="text-sm text-gray-300">Samedi: 9h00 - 15h00</p>
                    <p className="text-sm text-gray-300">Dimanche: Fermé</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#009173]">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="mb-1 font-medium text-white">Contactez-nous</h4>
                    <p className="text-sm text-gray-300">+243 123 456 789</p>
                    <p className="text-sm text-gray-300">contact@walebo-voyages.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127459.17734217846!2d15.226179!3d-4.322447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1a6a33c7d5b3c6ab%3A0x3b2e6b1d4e5f6c7d!2sKinshasa%2C%20RDC!5e0!3m2!1sfr!2sfr!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-gradient-to-b from-white to-gray-50 py-16 md:py-24">
        <div className="absolute inset-0">
          <img src="/abstract-geometric-pattern.png" alt="Background pattern" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-white/95" />
        </div>

        <div className="container relative mx-auto max-w-4xl px-4 md:px-6">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-medium uppercase tracking-wider text-[#009173]">FAQ</p>
            <h2 className="text-3xl font-light tracking-tight text-[#0a2342] md:text-4xl">
              Questions <span className="font-bold">fréquentes</span>
            </h2>
          </div>

          <div className="space-y-4">
            <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#009173] hover:shadow-lg">
              <h3 className="mb-3 text-lg font-medium text-[#0a2342] group-hover:text-[#009173]">
                Comment puis-je réserver un voyage ?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Vous pouvez réserver directement en ligne via notre formulaire de réservation, nous contacter par
                téléphone ou email, ou visiter notre agence. Notre équipe vous accompagne à chaque étape.
              </p>
            </div>

            <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#009173] hover:shadow-lg">
              <h3 className="mb-3 text-lg font-medium text-[#0a2342] group-hover:text-[#009173]">
                Quels sont les modes de paiement acceptés ?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Nous acceptons les paiements par carte bancaire (Visa, Mastercard), virement bancaire, et paiement
                mobile (M-Pesa, Orange Money, Airtel Money).
              </p>
            </div>

            <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#009173] hover:shadow-lg">
              <h3 className="mb-3 text-lg font-medium text-[#0a2342] group-hover:text-[#009173]">
                Quelle est votre politique d'annulation ?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Annulation gratuite jusqu'à 14 jours avant le départ. Entre 7 et 14 jours, des frais de 30%
                s'appliquent. Moins de 7 jours, les frais sont de 50%. Consultez nos CGV pour plus de détails.
              </p>
            </div>

            <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#009173] hover:shadow-lg">
              <h3 className="mb-3 text-lg font-medium text-[#0a2342] group-hover:text-[#009173]">
                Proposez-vous des assurances voyage ?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Oui, nous proposons plusieurs formules d'assurance voyage couvrant l'annulation, l'assistance médicale,
                la perte de bagages et le rapatriement. Nos conseillers vous aideront à choisir la formule adaptée.
              </p>
            </div>

            <div className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-[#009173] hover:shadow-lg">
              <h3 className="mb-3 text-lg font-medium text-[#0a2342] group-hover:text-[#009173]">
                Puis-je personnaliser mon voyage ?
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Absolument ! Nous sommes spécialisés dans les voyages sur mesure. Partagez-nous vos envies, votre budget
                et vos contraintes, et nous créerons un itinéraire unique qui vous ressemble.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#0a2342] to-[#0d2d52] py-16 text-white md:py-20">
        <div className="container mx-auto max-w-4xl px-4 text-center md:px-6">
          <h2 className="mb-4 text-3xl font-light tracking-tight md:text-4xl">
            Prêt à commencer votre <span className="font-bold text-[#009173]">aventure</span> ?
          </h2>
          <p className="mb-8 text-lg text-gray-300">
            Notre équipe d'experts est impatiente de vous aider à créer des souvenirs inoubliables.
          </p>
          <Button
            size="lg"
            className="h-12 bg-[#009173] px-8 text-white hover:bg-[#007a5e] transition-all duration-300 hover:shadow-lg hover:shadow-[#009173]/30"
          >
            Planifier mon voyage
          </Button>
        </div>
      </section>
    </>
  )
}
