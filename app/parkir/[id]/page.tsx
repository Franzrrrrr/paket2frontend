"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Star,
  ShieldCheck,
  Car,
  BatteryCharging,
  Video,
  Shield,
  Clock3,
  ChevronRight,
} from "lucide-react";

// Komponen Status Badge (reuse dari sebelumnya, sedikit dimodif)
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string; dot: string }> = {
    Tersedia: { bg: "bg-green-100", text: "text-green-700", dot: "bg-green-500" },
    Penuh: { bg: "bg-red-100", text: "text-red-700", dot: "bg-red-500" },
    "Hampir Penuh": { bg: "bg-orange-100", text: "text-orange-700", dot: "bg-orange-500" },
  };
  const c = config[status] ?? config["Tersedia"];
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${c.bg} ${c.text}`}>
      <span className={`w-2 h-2 rounded-full ${c.dot}`} />
      {status}
    </span>
  );
}

// Dummy data untuk contoh (ganti dengan fetch real nanti)
const mockDetail = {
  id: 1,
  name: "Parkir Mall Grand Indonesia",
  address: "Jl. M.H. Thamrin No.1, Jakarta Pusat",
  total: 500,
  tersedia: 123,
  occupancy: 75, // persen
  status: "Tersedia",
  tarifPerJam: 5000,
  rating: 4.5,
  totalUlasan: 120,
  fasilitas: ["CCTV 24 Jam", "Satpam", "Toilet", "Atap Teduh", "EV Charging"],
  informasi: [
    { icon: <ShieldCheck size={18} />, text: "Asuransi kendaraan tersedia" },
    { icon: <Clock3 size={18} />, text: "Buka 24 jam setiap hari" },
  ],
};

export default function ParkingDetail() {
  const params = useParams() as { id: string } | null;
  const id = params?.id;
  const router = useRouter();

  // Ganti dengan real API call nanti, misal useParkingDetail(id)
  const [detail, setDetail] = useState<typeof mockDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulasi fetch
    setTimeout(() => {
      setDetail(mockDetail);
      setLoading(false);
    }, 800);
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Memuat...</p>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-2">Lokasi tidak ditemukan</h2>
        <button
          onClick={() => router.back()}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Kembali
        </button>
      </div>
    );
  }

  const occupancyColor =
    detail.occupancy <= 30 ? "bg-green-400" :
      detail.occupancy <= 70 ? "bg-yellow-400" :
        "bg-orange-500";

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => router.back()}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900 truncate">
            {detail.name}
          </h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 pt-5 space-y-6">
        {/* Slot Tersedia Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-800">Slot Tersedia</h2>
            <StatusBadge status={detail.status} />
          </div>

          <div className="bg-green-50 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-green-700 font-medium">Slot Tersedia</span>
              <span className="text-gray-600 text-sm">
                Okupansi {detail.occupancy}%
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-green-700">{detail.tersedia}</span>
              <span className="text-gray-500">dari {detail.total}</span>
            </div>
            <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${occupancyColor} transition-all duration-500`}
                style={{ width: `${detail.occupancy}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-gray-500" />
              <span>{detail.address}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-gray-500" />
              <span>Rp {detail.tarifPerJam.toLocaleString("id-ID")}/jam</span>
            </div>
          </div>
        </div>

        {/* Fasilitas */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Fasilitas</h2>
          <div className="flex flex-wrap gap-2">
            {detail.fasilitas.map((fas, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium"
              >
                {fas === "EV Charging" && <BatteryCharging size={14} />}
                {fas === "CCTV 24 Jam" && <Video size={14} />}
                {fas === "Satpam" && <Shield size={14} />}
                {fas}
              </span>
            ))}
          </div>
        </div>

        {/* Informasi */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Informasi</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-100 p-2 rounded-full">
                <Star size={18} className="text-yellow-600" fill="currentColor" />
              </div>
              <div>
                <p className="font-medium">
                  Rating {detail.rating}/5 dari {detail.totalUlasan} ulasan
                </p>
              </div>
            </div>

            {detail.informasi.map((info, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-full text-blue-600">
                  {info.icon}
                </div>
                <p className="text-gray-700">{info.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4 max-w-3xl mx-auto">
          <button className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-lg py-3.5 rounded-xl transition-colors duration-150 flex items-center justify-center gap-2 shadow-md">
            Pesan Sekarang
            <ChevronRight size={20} />
          </button>
        </div>
      </main>
    </div>
  );
}