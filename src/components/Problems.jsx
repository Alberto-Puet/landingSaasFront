import { FaFaceDizzy, FaCalculator, FaClock } from "react-icons/fa6";

export default function Problems() {
  const problems = [
    {
      icon: <FaFaceDizzy />,
      title: "Errores en los pedidos",
      text: "Pedidos mal anotados o mensajes perdidos generan reclamos.",
      color: "bg-red-500/10 text-red-500",
    },
    {
      icon: <FaCalculator />,
      title: "Cálculos manuales",
      text: "Errores al sumar, precios incorrectos y tiempo perdido.",
      color: "bg-orange-500/10 text-orange-400",
    },
    {
      icon: <FaClock />,
      title: "Tiempo desperdiciado",
      text: "Horas respondiendo WhatsApp en lugar de vender.",
      color: "bg-purple-500/10 text-purple-400",
    },
  ];

  return (
    <section id="problema" className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center">
        El caos manual te cuesta dinero
      </h2>

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        {problems.map((item) => (
          <div
            key={item.title}
            className="bg-[#0B0F19] p-8 rounded-2xl border border-white/5 hover:border-white/10 transition"
          >
            {/* ICONO ESTILO IMAGEN */}
            <div
              className={`w-14 h-14 flex items-center justify-center rounded-xl mb-6 ${item.color}`}
            >
              <span className="text-xl">{item.icon}</span>
            </div>

            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-gray-400 mt-3 text-sm leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
