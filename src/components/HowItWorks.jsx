import { FaTruck } from "react-icons/fa";
import { MdAdsClick } from "react-icons/md";
import { TiPrinter } from "react-icons/ti";

export default function Workflow() {
  const steps = [
    {
      icon: MdAdsClick,
      title: "El cliente hace el pedido",
      desc: "Desde un QR o link directo. Sin mensajes interminables ni confusiones.",
    },
    {
      icon: TiPrinter,
      title: "El pedido llega claro y ordenado",
      desc: "Información estructurada, sin errores manuales ni reinterpretaciones.",
    },
    {
      icon: FaTruck,
      title: "Tu equipo solo ejecuta",
      desc: "Menos fricción, menos dudas, más velocidad en cocina y despacho.",
    },
  ];

  return (
    <section
      id="como-funciona"
      className="min-h-screen flex flex-col justify-center text-white px-6 py-28"
    >
      <div className="max-w-6xl mx-auto w-full">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-semibold leading-tight">
            Un flujo simple. Sin caos. Sin WhatsApp saturado.
          </h2>

          <p className="text-gray-400 mt-5 text-base md:text-lg leading-relaxed">
            La idea es eliminar fricción en cada paso del proceso de pedido.
            Desde que el cliente ordena hasta que el producto se entrega.
          </p>
        </div>


        {/* Steps */}
        <div className="relative mt-20">

          <div className="hidden md:block absolute top-16 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">

            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={i} className="flex flex-col items-center text-center">

                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-32 h-32 bg-blue-500/10 blur-3xl rounded-full" />

                    <div className="relative w-20 h-20 rounded-full border border-white/10 bg-[#111827] flex items-center justify-center">
                      <Icon className="text-blue-400 text-2xl" />
                    </div>

                    <div className="absolute -top-2 right-3 w-7 h-7 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-medium">
                      {i + 1}
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-semibold text-lg">
                      {step.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-3 max-w-xs">
                      {step.desc}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>
        </div>

        {/* Cierre conceptual (sin CTA) */}
        <div className="mt-24 max-w-3xl mx-auto text-center">
          <p className="text-blue-400 text-lg md:text-xl font-medium">
            Menos errores. Más claridad. Más rentabilidad.
          </p>
        </div>

      </div>
    </section>
  );
}