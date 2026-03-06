import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="flex-1 flex items-center py-40">
      <div>
        <h2 className="text-5xl font-extrabold text-gray-800 text-start">
          Parkir Lebih Mudah,
        </h2>

        <h2 className="text-blue-700 text-5xl font-extrabold mb-4 text-start">
          Lebih Cepat
        </h2>

        <p className="text-gray-600 mb-6">
          Temukan, pesan, dan bayar parkir langsung dari HP kamu. <br />
          Tidak perlu antre, tidak perlu ribet.
        </p>

        <div className="flex space-x-2">
          <Link href={"/parkir"}>
            <button className="bg-blue-600 flex items-center gap-2 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition cursor-pointer">
              Cari Parkir Sekarang
              <ArrowRight size={20} />
            </button>
          </Link>
          <button className="bg-transparent border border-gray-200 text-gray-600 px-6 py-3 rounded-xl hover:bg-gray-100 transition cursor-pointer">
            Explore Now
          </button>
        </div>
      </div>
    </section>
  )
}