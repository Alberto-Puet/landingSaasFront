import { GiCroissant, GiMeat, GiCornucopia } from "react-icons/gi";
import { FaIceCream, FaUtensils, FaTools, FaTruckLoading } from "react-icons/fa";
import { IoPizza } from "react-icons/io5";
import { MdStorefront } from "react-icons/md";

export default function Audience() {
  const businesses = [
    { name: "Panaderías", icon: GiCroissant },
    { name: "Heladerías", icon: FaIceCream },
    { name: "Restaurantes", icon: FaUtensils },
    { name: "Rotiserías", icon: IoPizza },
    { name: "Corralones", icon: FaTruckLoading },
    { name: "Ferreterías", icon: FaTools },
    { name: "Dietéticas", icon: GiCornucopia },
    { name: "Carnicerías", icon: GiMeat },
    { name: "Cafeterías", icon: MdStorefront },
  ];

  // Duplicamos la lista para asegurar el loop infinito perfecto
  const displayBusinesses = [...businesses, ...businesses];

  return (
    <section id="publico" className="py-24 text-center pt-32 overflow-hidden ">
      <div className="max-w-6xl mx-auto px-6 mb-16">
        <h2 className="text-3xl md:text-4xl font-semibold text-white uppercase italic tracking-tighter">
          Ideal para negocios locales
        </h2>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm">
          Automatizá la recepción de pedidos en cualquier rubro. Pedidos360 trabaja mientras vos despachás.
        </p>
      </div>

      {/* Contenedor del Carrusel */}
      <div className="relative flex overflow-hidden">
        
        {/* Capas de desvanecimiento (Gradients) */}
        <div className="absolute inset-y-0 left-0 w-24 sm:w-48 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 sm:w-48 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>

        {/* Fila de Cards con Animación */}
        <div className="flex animate-infinite-scroll whitespace-nowrap">
          {displayBusinesses.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={i}
                className="flex-shrink-0 w-44 h-40 mx-4 bg-[#111827] rounded-[2rem] border border-white/5 flex flex-col items-center justify-center transition-transform duration-300 hover:scale-105 hover:border-blue-500/30"
              >
                <div className="bg-blue-600/10 p-4 rounded-2xl mb-3">
                  <Icon className="text-blue-500 text-3xl" />
                </div>
                <p className="text-gray-300 font-bold text-xs uppercase tracking-widest">
                  {item.name}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        @keyframes infinite-scroll {
          from {
            transform: translateX(0);
          }
          to {
            /* Se desplaza exactamente la mitad (la lista original) */
            transform: translateX(-50%);
          }
        }
        .animate-infinite-scroll {
          display: flex;
          width: max-content;
          animation: infinite-scroll 30s linear infinite;
        }
        /* Pausa suave al pasar el mouse */
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}