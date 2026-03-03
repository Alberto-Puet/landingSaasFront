import { TbPointFilled } from "react-icons/tb";
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { FaExclamationCircle, FaCalculator, FaClock } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative w-full  text-white">
      {/* HERO */}
      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 text-center">
        {/* Badge */}
        <span
          className="
          inline-flex items-center gap-2 
          text-blue-400 text-[11px] tracking-wider uppercase
          bg-blue-950/60 backdrop-blur-md
          px-4 py-2 rounded-full font-medium
          shadow-[0_0_8px_rgba(39,176,245,0.4)]
        "
        >
          <TbPointFilled className="text-blue-500" />
          Acceso anticipado
        </span>

        {/* Título */}
        <h1 className="mt-8 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] max-w-4xl mx-auto">
          ¿Cuántas{" "}
          <span className="drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">
            horas
          </span>{" "}
          y cuánto{" "}
          <span className="drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">
            dinero
          </span>{" "}
          estás perdiendo cada mes?
        </h1>

        {/* Subtexto */}
        <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
          Cada pedido manual consume tiempo, cada error reduce tu margen.
          <br className="hidden sm:block" />
          Descubrí el impacto real en tu negocio.
        </p>

        {/* Botón */}
        <div className="mt-8">
          <a
            href="#calculator"
            className="
    inline-flex items-center justify-center gap-2
    bg-blue-600 hover:bg-blue-500
    px-8 py-3 rounded-full
    font-medium text-sm sm:text-base
    transition-all duration-300
    shadow-[0_0_20px_rgba(59,130,246,0.6)]
    hover:shadow-[0_0_35px_rgba(59,130,246,1)]
    hover:scale-105
    mx-auto
  "
          >
            <span>Calcular pérdidas</span>
            <MdKeyboardDoubleArrowDown className="text-lg" />
          </a>
        </div>
      </div>

      {/* PROBLEMA */}
      <div className="max-w-6xl mx-auto px-6 pb-28 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">
          El verdadero costo de tomar pedidos manualmente
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl mx-auto text-sm sm:text-base">
          La gestión manual puede convertirse en el cuello de botella de tu
          negocio.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {/* CARD 1 */}
          <div
            className="
            bg-[#111827] rounded-2xl p-6 sm:p-8
            border border-white/5
            hover:border-red-500/30
            transition
            text-left
          "
          >
            <div className="w-11 h-11 rounded-lg bg-red-500/10 flex items-center justify-center mb-5">
              <FaExclamationCircle className="text-red-400 text-lg" />
            </div>

            <h3 className="text-base sm:text-lg font-semibold">
              Errores en los pedidos
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              “Entendí mal el mensaje”, “Olvidé la dirección”. Errores simples
              que generan pérdidas y clientes enojados.
            </p>
          </div>

          {/* CARD 2 */}
          <div
            className="
            bg-[#111827] rounded-2xl p-6 sm:p-8
            border border-white/5
            hover:border-orange-500/30
            transition
            text-left
          "
          >
            <div className="w-11 h-11 rounded-lg bg-orange-500/10 flex items-center justify-center mb-5">
              <FaCalculator className="text-orange-400 text-lg" />
            </div>

            <h3 className="text-base sm:text-lg font-semibold">
              Cálculos manuales
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              Sumar totales y verificar montos. Un proceso lento que frena tus
              ventas.
            </p>
          </div>

          {/* CARD 3 */}
          <div
            className="
            bg-[#111827] rounded-2xl p-6 sm:p-8
            border border-white/5
            hover:border-violet-500/30
            transition
            text-left
          "
          >
            <div className="w-11 h-11 rounded-lg bg-violet-500/10 flex items-center justify-center mb-5">
              <FaClock className="text-violet-400 text-lg" />
            </div>

            <h3 className="text-base sm:text-lg font-semibold">
              Tiempo perdido
            </h3>

            <p className="text-gray-400 text-sm mt-3 leading-relaxed">
              Responder mensaje por mensaje consume horas valiosas que podrías
              dedicar a hacer crecer tu negocio.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
