import { useState } from "react";
import { insertLead } from "../lib/supabase";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState(null);
  const [type, setType] = useState("success");
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false); // Nuevo estado

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !category) {
      setType("error");
      setMessage("Completá todos los campos");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      // Capturamos el resultado de la función
      const { error } = await insertLead(email, category);

      if (error) {
        // Log para que veas en la consola EXACTAMENTE qué devuelve Supabase
        console.log("Error detectado:", error);

        // Si el código es 23505 o el mensaje contiene "duplicate"
        if (error.code === '23505' || (error.message && error.message.includes('duplicate'))) {
          setType("error");
          setMessage("Ya formás parte de la lista de espera 😊");
        } else {
          // Si es otro error, mostrar el mensaje técnico o el genérico
          setMessage(error.message || "Hubo un error técnico.");
          setType("error");
        }
      } else {
        setIsSubmitted(true);
      }
    } catch (err) {
      console.error("Error inesperado:", err);
      setMessage("Error de conexión. Intentá de nuevo.");
      setType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitList" className="sm:px-6 text-white relative">
      <div className="max-w-2xl mx-6 md:mx-auto relative">
        {/* Glow background */}
        <div className="absolute inset-0 blur-3xl bg-blue-500/10 rounded-3xl"></div>

        <div className="relative bg-[#111827]/80 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-white/10 shadow-2xl min-h-[400px] flex flex-col justify-center">
          
          {!isSubmitted ? (
            <div className="animate-fadeIn">
              <h2 className="text-2xl sm:text-3xl font-semibold text-center">
                Unite a la lista de espera
              </h2>

              <p className="text-gray-400 text-center mt-3 text-sm sm:text-base">
                🔥 30% de descuento en los primeros 3 meses
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  placeholder="tu@negocio.com"
                  className="w-full bg-[#0b0d14] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                />

                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-[#0b0d14] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                >
                  <option value="">Tipo de negocio</option>
                  <option value="Panaderia">Panadería</option>
                  <option value="Heladeria">Heladería</option>
                  <option value="Restaurante">Restaurante</option>
                  <option value="Rotiseria">Rotisería</option>
                  <option value="Cafeteria">Cafetería</option>
                  <option value="Dietetica">Dietética</option>
                  <option value="Otro">Otro</option>
                </select>

                <button
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-500 py-3 rounded-xl font-medium text-sm sm:text-base transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.6)] hover:shadow-[0_0_35px_rgba(59,130,246,1)] hover:scale-[1.02] disabled:opacity-50"
                >
                  {loading ? "Enviando..." : "Quiero mi descuento"}
                </button>

                {message && type === "error" && (
                  <div className="text-center text-sm font-medium animate-fadeIn text-red-400">
                    {message}
                  </div>
                )}
              </form>
            </div>
          ) : (
            // ESTADO DE ÉXITO: Lo que el usuario ve después de enviar
            <div className="text-center animate-fadeIn space-y-4">
              <div className="text-5xl">🚀</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                ¡Ya estás en la lista!
              </h2>
              <p className="text-gray-400 max-w-sm mx-auto">
                Gracias por confiar en <strong>Order360</strong>. Te avisaremos por email en cuanto la herramienta esté lista para potenciar tu negocio.
              </p>
              <div className="pt-4">
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-4 py-2 rounded-full text-sm font-semibold">
                  Cupón de 30% reservado
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}