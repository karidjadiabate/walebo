"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  console.log("[v0] Header component loaded, current path:", pathname)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const navItems = [
    { name: "Accueil", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Destinations", href: "/destinations" },
    { name: "À Propos", href: "/a-propos" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <div className="w-48">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-teal-600">WALÈBO</span>
              <span className="text-sm font-medium text-black">Voyages</span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex gap-6 absolute left-1/2 transform -translate-x-1/2">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-all relative pb-1 ${
                pathname === item.href
                  ? "text-teal-600 after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-teal-600"
                  : "text-muted-foreground hover:text-teal-600 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-600 hover:after:w-full after:transition-all after:duration-300"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex w-48 justify-end">
          <Button asChild variant="default" className="bg-yellow-600 hover:bg-yellow-700 text-white">
            <Link href="/reservation">Réserver maintenant</Link>
          </Button>
        </div>

        <button className="md:hidden ml-auto" onClick={toggleMenu}>
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </button>
      </div>
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white md:hidden">
          <div className="container flex h-16 items-center justify-between px-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-bold text-teal-600">WALÈBO</span>
                <span className="text-sm font-medium text-black">Voyages</span>
              </div>
            </Link>
            <button onClick={toggleMenu}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav className="container grid gap-6 px-4 pb-8 pt-6">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-lg font-medium transition-colors ${
                  pathname === item.href ? "text-teal-600" : "hover:text-teal-600"
                }`}
                onClick={toggleMenu}
              >
                {item.name}
              </Link>
            ))}
            <Button asChild variant="default" className="mt-4 bg-yellow-600 hover:bg-yellow-700 text-white">
              <Link href="/reservation" onClick={toggleMenu}>
                Réserver maintenant
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
