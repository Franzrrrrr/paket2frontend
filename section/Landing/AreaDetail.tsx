import { Map, Car, Building } from "lucide-react";
import Link from "next/link";

export default function AreaDetail({ data }: { data: any[] }) {
    if (!data || data.length === 0) return null;

    return (
        <section className="bg-white py-20 border-t border-gray-100">
            <div className="max-w-full mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-800">
                        Daftar Area Parkir
                    </h2>
                    <p className="text-gray-500 mt-2">
                        Pilih area parkir yang paling sesuai dengan tujuanmu
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.map((area: any, index: number) => (
                        <div
                            key={area.id || index}
                            className="bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:shadow-lg transition group"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 rounded-xl group-hover:bg-blue-600 transition">
                                    <Building className="text-blue-600 group-hover:text-white transition" size={24} />
                                </div>
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                                    Aktif
                                </span>
                            </div>

                            <h4 className="text-xl font-bold text-gray-800 mb-2">
                                {area.nama || area.nama_area || area.name || `Area Parkir ${index + 1}`}
                            </h4>

                            <div className="space-y-3 mt-4">
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Map className="w-4 h-4 mr-2 text-gray-400" />
                                    <span>{area.deskripsi || area.lokasi || "Detail lokasi belum tersedia"}</span>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Car className="w-4 h-4 mr-2 text-gray-400" />
                                    <span>Kapasitas: <span className="font-semibold">{area.kapasitas || 0}</span> Kendaraan</span>
                                </div>
                            </div>

                            <Link
                                href={`/parkir/${area.id || index}`}
                                className="mt-6 flex justify-center items-center w-full bg-white border border-blue-600 text-blue-600 font-semibold py-2.5 rounded-xl hover:bg-blue-600 hover:text-white transition cursor-pointer"
                            >
                                Lihat Detail Area
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
