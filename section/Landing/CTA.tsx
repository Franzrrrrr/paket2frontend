import { ArrowRight } from "lucide-react"

export default function CTA(){
    return(
        <section className="py-40">
          <div className="text-white rounded-2xl justify-center items-center flex flex-col bg-blue-500 p-20 space-y-4">
            <h1 className="text-4xl font-bold">
              Siap Parkir Tanpa Ribet?
            </h1>
            <p className="text-center text-lg">
              Mulai gunakan ParkirKu sekarang dan rasakan kemudahan <br />parkir digital
            </p>
            <button className="bg-white text-gray-800 space-x-4 py-4 px-6 rounded-2xl flex flex-row">
                Mulai Sekarang <ArrowRight size={20} />
            </button>
          </div>
        </section>
    );
}