import { MapPin, Clock, Shield, Smartphone } from "lucide-react"

export default function Why() {
  const features = [
    {
      id: 1,
      title: "Cari Lokasi",
      description: "Temukan parkir terdekat dengan pencarian real-time",
      icon: MapPin,
    },
    {
      id: 2,
      title: "Booking Cepat",
      description: "Pesan slot parkir dalam hitungan detik",
      icon: Clock,
    },
    {
      id: 3,
      title: "Aman & Terjamin",
      description: "Parkir dengan perlindungan keamanan 24 jam",
      icon: Shield,
    },
    {
      id: 4,
      title: "Bayar Digital",
      description: "Pembayaran mudah tanpa uang tunai",
      icon: Smartphone,
    },
  ]

  return (
    <section className="bg-gray-50 py-3 0">
      <div className="max-w-full mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">
            Kenapa ParkirKu?
          </h2>
          <p className="text-gray-500 mt-2">
            Solusi parkir digital yang memudahkan hidup kamu sehari-hari
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.id}
                className="bg-white p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-xl mb-4">
                  <Icon className="text-blue-600" size={24} />
                </div>

                <h4 className="text-lg font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h4>

                <p className="text-gray-500 text-sm">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}