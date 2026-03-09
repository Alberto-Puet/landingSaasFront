import { FaTruck } from "react-icons/fa";
import { MdAdsClick } from "react-icons/md";
import { TiPrinter } from "react-icons/ti";

export default function Workflow() {
  const steps = [
    {
      icon: MdAdsClick,
      title: "El cliente autogestiona su pedido",
      desc: "Acceso vía QR o link directo. Sin audios interminables ni errores por mala interpretación de mensajes.",
    },
    {
      icon: TiPrinter,
      title: "Recibís información estructurada",
      desc: "Los datos llegan listos para procesar, eliminando la carga manual y las dudas sobre stock o precios.",
    },
    {
      icon: FaTruck,
      title: "Tu equipo solo se enfoca en preparar",
      desc: "Menos fricción administrativa y más velocidad en el armado de paquetes y despacho logístico.",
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
            Un flujo optimizado. Sin caos. Sin canales saturados.
          </h2>

          <p className="text-gray-400 mt-5 text-base md:text-lg leading-relaxed">
            Eliminamos la fricción en cada etapa de la venta. 
            Desde que el cliente elige el producto hasta que sale de tu local hacia su destino.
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
                    <h3 className="font-semibold text-lg tracking-normal">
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
            Menos tiempo en el teléfono. Más órdenes procesadas. Mayor margen real.
          </p>
        </div>

      </div>
    </section>
  );
}