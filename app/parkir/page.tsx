"use client";

import { useState } from "react";
import { useParkingData } from "../services/api.services";
import Link from "next/link";

import {
  ArrowLeft,
  MapPin,
  Car,
  Clock,
  Search,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";

type ParkingItem = {
  id: number;
  name: string;
  address: string;
  status: string;
  total: number;
  tersedia: number;
  perJam: number;
};

function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { bg: string; text: string; dot: string }> = {
    Tersedia: { bg: "bg-green-50", text: "text-green-600", dot: "bg-green-500" },
    Penuh: { bg: "bg-red-50", text: "text-red-500", dot: "bg-red-500" },
    "Hampir Penuh": {
      bg: "bg-orange-50",
      text: "text-orange-500",
      dot: "bg-orange-400",
    },
  };
  const c = config[status] ?? config["Tersedia"];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
      {status}
    </span>
  );
}

function StatBox({
  icon,
  label,
  value,
  valueClass = "text-gray-700",
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  valueClass?: string;
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-3 flex flex-col items-center gap-1">
      {icon}
      <span className="text-[10px] text-gray-400 font-medium">{label}</span>
      <span className={`text-sm font-bold ${valueClass}`}>{value}</span>
    </div>
  );
}

function ParkingCard({ park }: { park: ParkingItem }) {
  const tersediaColor =
    park.tersedia === 0
      ? "text-red-500"
      : park.tersedia <= 5
      ? "text-orange-500"
      : "text-green-500";

  const carColorTersedia = park.tersedia === 0 ? "text-red-400" : "text-green-500";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col">
      <div className="p-5 flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-gray-900 text-[15px] leading-snug">
            {park.name}
          </h3>
          <StatusBadge status={park.status} />
        </div>

        <p className="flex items-center gap-1 text-gray-400 text-xs mb-4">
          <MapPin size={13} className="shrink-0" />
          {park.address}
        </p>

        <div className="grid grid-cols-3 gap-2">
          <StatBox
            icon={<Car size={18} className="text-gray-400" />}
            label="Total"
            value={park.total}
          />
          <StatBox
            icon={<Car size={18} className={carColorTersedia} />}
            label="Tersedia"
            value={park.tersedia}
            valueClass={tersediaColor}
          />
          <StatBox
            icon={<Clock size={18} className="text-gray-400" />}
            label="Per Jam"
            value={`Rp ${park.perJam.toLocaleString("id-ID")}`}
          />
        </div>
      </div>

      <div className="px-5 pb-5">
        <Link href={`/parkir/${park.id}`}>
          <button className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm py-2.5 rounded-xl transition-colors duration-150 cursor-pointer">
            Lihat Detail
          </button>
        </Link>
      </div>
    </div>
  );
}

export default function Parkir() {
  const { data, isLoading, error } = useParkingData();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");

  if (isLoading) return <div className="p-6 text-center">Memuat data parkir...</div>;
  if (error) return <div className="p-6 text-center text-red-600">Gagal memuat data: {error.message || "Unknown error"}</div>;

  // Mapping data backend → format UI
  const mappedData: ParkingItem[] = data?.map((item: any) => ({
    id: item.id,
    name: item.nama_area,
    address: item.alamat || "Alamat belum tersedia",
    status:
      item.occupancy_rate === 100
        ? "Penuh"
        : item.occupancy_rate >= 90
        ? "Hampir Penuh"
        : "Tersedia",
    total: item.kapasitas,
    tersedia: item.kapasitas - (item.terisi || 0),
    perJam: item.tarif_per_jam || 5000, // fallback jika backend belum kirim
  })) ?? [];

  const filtered = mappedData.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase().trim());
    const matchFilter = filter === "Semua" || p.status === filter;
    return matchSearch && matchFilter;
  });

  const totalSlot = mappedData.reduce((sum, p) => sum + p.tersedia, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-10">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-gray-100 rounded-full">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Parkir Terdekat</h1>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari nama lokasi parkir..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="relative min-w-[140px]">
          <SlidersHorizontal size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Semua">Semua Status</option>
            <option value="Tersedia">Tersedia</option>
            <option value="Hampir Penuh">Hampir Penuh</option>
            <option value="Penuh">Penuh</option>
          </select>
          <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Total Slot */}
      <div className="max-w-7xl mx-auto px-4 pb-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-5 shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Slot Tersedia Saat Ini</p>
              <p className="text-3xl font-bold mt-1">{totalSlot.toLocaleString("id-ID")}</p>
            </div>
            <Car size={48} className="opacity-40" />
          </div>
        </div>
      </div>

      {/* Grid Cards */}
      <div className="max-w-7xl mx-auto px-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.length === 0 ? (
          <p className="col-span-full text-center py-10 text-gray-500">
            Tidak ada lokasi parkir yang sesuai dengan pencarian/filter
          </p>
        ) : (
          filtered.map((park) => <ParkingCard key={park.id} park={park} />)
        )}
      </div>
    </div>
  );
}