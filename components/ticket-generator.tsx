"use client"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Plane, Car, MapPin, Building } from "lucide-react"

interface TicketData {
  service: string
  passenger: string
  from: string
  to: string
  date: string
  meetingPoint?: string
  ticketNumber: string
  paymentMethod: string
  amount: string
  flightClass?: string
  vehicleType?: string
  duration?: string
  passengers?: string
}

interface TicketGeneratorProps {
  data: TicketData
}

export default function TicketGenerator({ data }: TicketGeneratorProps) {
  const getServiceIcon = () => {
    switch (data.service) {
      case "aerien":
        return <Plane className="h-8 w-8" />
      case "covoiturage":
        return <Car className="h-8 w-8" />
      case "urbain":
        return <Building className="h-8 w-8" />
      case "sejours":
        return <MapPin className="h-8 w-8" />
      default:
        return <Plane className="h-8 w-8" />
    }
  }

  const getServiceName = () => {
    switch (data.service) {
      case "aerien":
        return "TRANSPORT AÉRIEN"
      case "covoiturage":
        return "CO-VOITURAGE"
      case "urbain":
        return "TRANSPORT URBAIN"
      case "sejours":
        return "SÉJOURS & CIRCUITS"
      default:
        return "VOYAGE"
    }
  }

  const getServiceColor = () => {
    switch (data.service) {
      case "aerien":
        return "from-blue-500 to-blue-700"
      case "covoiturage":
        return "from-green-500 to-green-700"
      case "urbain":
        return "from-purple-500 to-purple-700"
      case "sejours":
        return "from-orange-500 to-orange-700"
      default:
        return "from-teal-500 to-teal-700"
    }
  }

  return (
    <div
      id="ticket-content"
      className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
      style={{ aspectRatio: "2/1" }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full bg-gradient-to-br from-gray-100 to-gray-200"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23000000' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      <div className="relative flex h-full">
        {/* Left Section - Main Info */}
        <div className="flex-1 p-8">
          {/* Header with Logo */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex flex-col items-start">
                <span className="text-2xl font-bold text-[#009173]">WALÈBO</span>
                <span className="text-sm font-medium text-gray-600">Voyages</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs font-medium text-gray-500">TICKET N°</div>
              <div className="text-sm font-bold text-gray-800">{data.ticketNumber}</div>
            </div>
          </div>

          {/* Route */}
          <div className="mb-6 flex items-center justify-between">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{data.from.substring(0, 3).toUpperCase()}</div>
              <div className="text-xs font-medium text-gray-500">{data.from}</div>
            </div>
            <div className="flex flex-1 items-center justify-center px-4">
              <div className="flex items-center space-x-2 text-[#009173]">
                {getServiceIcon()}
                <div className="h-px flex-1 bg-gray-300"></div>
                <div className="h-px flex-1 bg-gray-300"></div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-800">{data.to.substring(0, 3).toUpperCase()}</div>
              <div className="text-xs font-medium text-gray-500">{data.to}</div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-xs font-medium text-gray-500">PASSAGER</div>
              <div className="font-bold text-gray-800">{data.passenger.toUpperCase()}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-gray-500">DATE</div>
              <div className="font-bold text-gray-800">{data.date}</div>
            </div>
            <div>
              <div className="text-xs font-medium text-gray-500">MONTANT</div>
              <div className="font-bold text-gray-800">{data.amount} FCFA</div>
            </div>
            {data.flightClass && (
              <div>
                <div className="text-xs font-medium text-gray-500">CLASSE</div>
                <div className="font-bold text-gray-800">{data.flightClass.toUpperCase()}</div>
              </div>
            )}
            {data.vehicleType && (
              <div>
                <div className="text-xs font-medium text-gray-500">VÉHICULE</div>
                <div className="font-bold text-gray-800">{data.vehicleType.toUpperCase()}</div>
              </div>
            )}
            {data.passengers && (
              <div>
                <div className="text-xs font-medium text-gray-500">PASSAGERS</div>
                <div className="font-bold text-gray-800">{data.passengers}</div>
              </div>
            )}
            {data.meetingPoint && (
              <div className="col-span-3">
                <div className="text-xs font-medium text-gray-500">POINT DE RENDEZ-VOUS</div>
                <div className="font-bold text-gray-800">{data.meetingPoint}</div>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="mt-4 text-xs text-gray-500">
            Payé via {data.paymentMethod} • {format(new Date(), "dd/MM/yyyy HH:mm", { locale: fr })}
          </div>
        </div>

        {/* Right Section - Boarding Pass Style */}
        <div className={`relative w-48 bg-gradient-to-b ${getServiceColor()} text-white`}>
          {/* Perforated Edge */}
          <div className="absolute left-0 top-0 h-full w-1">
            <div className="flex h-full flex-col justify-around">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="h-2 w-1 rounded-full bg-white"></div>
              ))}
            </div>
          </div>

          <div className="p-6 pl-8">
            {/* Service Type */}
            <div className="mb-6 text-center">
              <div className="text-xs font-medium opacity-80">SERVICE</div>
              <div className="text-sm font-bold">{getServiceName()}</div>
            </div>

            {/* Date Large */}
            <div className="mb-6 text-center">
              <div className="text-xs font-medium opacity-80">DATE</div>
              <div className="text-lg font-bold">
                {format(new Date(data.date), "dd MMM", { locale: fr }).toUpperCase()}
              </div>
              <div className="text-xs opacity-80">{format(new Date(data.date), "yyyy", { locale: fr })}</div>
            </div>

            {/* Additional Info */}
            {data.service === "aerien" && data.flightClass && (
              <div className="mb-4 text-center">
                <div className="text-xs font-medium opacity-80">CLASSE</div>
                <div className="text-sm font-bold">{data.flightClass.toUpperCase()}</div>
              </div>
            )}

            {data.service === "urbain" && data.duration && (
              <div className="mb-4 text-center">
                <div className="text-xs font-medium opacity-80">DURÉE</div>
                <div className="text-sm font-bold">{data.duration.toUpperCase()}</div>
              </div>
            )}

            {/* Barcode */}
            <div className="mt-8">
              <div className="mb-2 flex justify-center space-x-px">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className="bg-white"
                    style={{
                      width: "2px",
                      height: Math.random() > 0.5 ? "20px" : "10px",
                    }}
                  ></div>
                ))}
              </div>
              <div className="text-center text-xs font-mono opacity-80">{data.ticketNumber}</div>
            </div>

            {/* WALEBO Branding */}
            <div className="absolute bottom-4 left-8 right-4">
              <div className="text-center">
                <div className="text-xs font-bold">WALÈBO VOYAGES</div>
                <div className="text-xs opacity-80">Votre partenaire voyage</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#009173] to-[#d4af37]"></div>
    </div>
  )
}
