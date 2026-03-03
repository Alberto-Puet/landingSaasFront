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
                Hoy (Manual)
              </div>

              <ul className="space-y-6 text-gray-400 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  El cliente espera a que alguien lea su WhatsApp.
                </li>
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  Tu equipo transcribe el pedido a mano.
                </li>
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  Confusión en métodos de pago y envío.
                </li>
                <li className="flex items-start gap-3">
                  <RxCross1 className="text-red-500 mt-1" />
                  No tienes base de datos de clientes.
                </li>
              </ul>
            </div>

            {/* DERECHA */}
            <div className="p-8 sm:p-12 bg-gradient-to-br from-[#0F172A] to-[#111827]">

              <div className="flex items-center gap-2 text-blue-300 font-medium mb-8">
                <HiSparkles />
                Con Order360
              </div>

              <ul className="space-y-6 text-gray-200 text-sm sm:text-base">
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Pedido en 40 segundos vía Web App.
                </li>
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Impresión automática en cocina.
                </li>
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Cobros y logística automatizados.
                </li>
                <li className="flex items-start gap-3">
                  <FaCircleCheck className="text-green-400 mt-1" />
                  Dashboard con datos en tiempo real.
                </li>
              </ul>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
