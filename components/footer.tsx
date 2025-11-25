import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-[#0a2342] text-white">
      <div className="container px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <div className="flex flex-col items-start">
                <span className="text-3xl font-bold text-white">WALÈBO</span>
                <span className="text-sm font-medium text-gray-300">Voyages</span>
              </div>
            </Link>
            <p className="text-sm text-gray-300">
              Votre partenaire de confiance pour tous vos voyages. Transport aérien, co-voiturage interurbain et
              circuits touristiques.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-300 hover:text-white">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
            </div>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-medium">Liens rapides</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-white">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Nos services
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-white">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/reservation" className="hover:text-white">
                  Réservation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-medium">Services</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href="/services#aerien" className="hover:text-white">
                  Transport aérien
                </Link>
              </li>
              <li>
                <Link href="/services#covoiturage" className="hover:text-white">
                  Co-voiturage interurbain
                </Link>
              </li>
              <li>
                <Link href="/services#urbain" className="hover:text-white">
                  Transport urbain
                </Link>
              </li>
              <li>
                <Link href="/services#sejours" className="hover:text-white">
                  Séjours & Circuits
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-medium">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start">
                <MapPin className="mr-2 h-5 w-5 shrink-0 text-[#d4af37]" />
                <span>123 Avenue Principale, Ville, Pays</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-2 h-5 w-5 shrink-0 text-[#d4af37]" />
                <span>+123 456 7890</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-5 w-5 shrink-0 text-[#d4af37]" />
                <span>contact@walebo-voyages.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-700 pt-8 text-center text-sm text-gray-300">
          <p>&copy; {new Date().getFullYear()} WALEBO Voyages. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
