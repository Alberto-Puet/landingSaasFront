import { RxCross1 } from "react-icons/rx";
import { FaCircleCheck } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi2";
import { FaClockRotateLeft } from "react-icons/fa6";

export default function ComparisonSection() {
  return (
    <section
      id="problema"
      className="
        min-h-[calc(100vh-80px)]
        flex items-center justify-center
        text-white
        px-6
        pt-32
      "
    >
      <div className="max-w-6xl mx-auto w-full">

        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-center mb-12">
          La evolución de tu despacho
        </h2>

        <div className="relative rounded-3xl overflow-hidden border border-white/10">

          <div className="grid md:grid-cols-2">

            {/* IZQUIERDA */}
            <div className="p-8 sm:p-12">

              <div className="flex items-center gap-2 text-red-400 font-medium mb-8">
                <FaClockRotateLeft />
                Hoy (Gestión Manual)
              </div>

              <ul className="space-y-6 text-gray-400 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  El cliente espera horas a que alguien lea su mensaje.
                </li>
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  Carga manual de pedidos con alto riesgo de error.
                </li>
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  Consultas constantes por stock, precios y envíos.
                </li>
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  Información dispersa sin historial real de ventas.
                </li>
              </ul>
            </div>

            {/* DERECHA */}
            <div className="p-8 sm:p-12 bg-gradient-to-br from-[#0F172A] to-[#111827]">

              <div className="flex items-center gap-2 text-blue-300 font-medium mb-8">
                <HiSparkles />
                Con Pedidos360
              </div>

              <ul className="space-y-6 text-gray-200 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Autogestión de pedidos vía Web App en segundos.
                </li>
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Recepción de órdenes organizada y lista para despacho.
                </li>
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Control automatizado de pagos y logística de entrega.
                </li>
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Base de datos y analíticas para hacer crecer tu negocio.
                </li>
              </ul>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}