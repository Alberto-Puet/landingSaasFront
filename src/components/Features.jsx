import { FaCheck } from "react-icons/fa6";
import featuresImage from "../assets/featuresImage.webp";

export default function Features() {
  const features = [
    {
      title: "Catálogo Digital Autoadministrable",
      text: "Sube fotos, cambia precios y oculta productos sin stock en segundos desde tu celular.",
    },
    {
      title: "Base de Datos de Clientes",
      text: "Construye tu lista de clientes automáticamente con cada pedido. Ideal para marketing.",
    },
    {
      title: "Integración con Impresoras Térmicas",
      text: "Compatible con la mayoría de impresoras Bluetooth y USB del mercado.",
    },
  ];

  return (
    <section
      id="beneficios"
      className="
        min-h-screen
        flex items-center
        px-6
        pt-32
      "
    >
      <div className="max-w-7xl mx-auto w-full">

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* IZQUIERDA */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
              Diseñado para simplificar tu operación diaria
            </h2>

            <p className="text-gray-400 mt-6 max-w-lg text-sm sm:text-base">
              No necesitas ser un experto en tecnología. Creamos una herramienta
              intuitiva para que dueños de negocios reales recuperen el control.
            </p>

            <div className="mt-10 space-y-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  
                  {/* CHECK */}
                  <div className="w-6 h-6 flex items-center justify-center rounded-full bg-green-500/10 mt-1">
                    <FaCheck className="text-green-500 w-4 h-4" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DERECHA */}
          <div className="relative flex justify-center md:justify-end">

            {/* Glow */}
            <div
              className="
                absolute -left-44 top-1/4 -translate-y-1/2
                w-[700px] h-[700px]
                bg-blue-600/20
                blur-[120px]
                rounded-full
                z-0
              "
            />

            <img
              src={featuresImage}
              alt="Dashboard Order360"
              className="
                relative z-10
                w-full max-w-lg
                rounded-3xl
                shadow-2xl shadow-black/60
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
}
