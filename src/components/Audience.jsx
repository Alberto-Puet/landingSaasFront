import { GiCroissant } from "react-icons/gi";
import { FaIceCream, FaUtensils } from "react-icons/fa";
import { IoPizza } from "react-icons/io5";


export default function Audience() {
  const businesses = [
    { name: "Panaderías", icon: GiCroissant },
    { name: "Heladerías", icon: FaIceCream },
    { name: "Restaurantes", icon: FaUtensils },
    { name: "Rotiserías", icon: IoPizza },
  ];

  return (
    <section
      id="publico"
      className="py-24 px-6  text-center 
        pt-32"
    >
      <div className="max-w-6xl mx-auto">

        {/* Título */}
        <h2 className="text-3xl md:text-4xl font-semibold text-white">
          Ideal para negocios locales
        </h2>

        <p className="text-gray-400 mt-3">
          Si vendes comida y quieres modernizarte, esto es para ti.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-16 ">
          {businesses.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="bg-[#111827]  rounded-xl border border-white/5 py-10 flex flex-col items-center justify-center transition hover:border-blue-500/40 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
              >
                <Icon className="text-blue-500 text-3xl mb-4" />

                <p className="text-gray-200 font-medium">
                  {item.name}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
