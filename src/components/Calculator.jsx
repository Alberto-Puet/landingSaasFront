import { useState, useMemo } from "react";
import { supabase } from "../lib/supabase";

export default function Calculator() {
  const [orders, setOrders] = useState(900);
  const [minutes, setMinutes] = useState(8);
  const [ticket, setTicket] = useState(4500);
  const [hourCost, setHourCost] = useState(2500);
  const [errorRate, setErrorRate] = useState(7);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState(null);
  const [type, setType] = useState("success");
  const [showModal, setShowModal] = useState(false);

  const results = useMemo(() => {
    const monthlyOrders = orders;
    const monthlyErrors = monthlyOrders * (errorRate / 100);
    const errorLoss = monthlyErrors * ticket;
    const totalMinutes = monthlyOrders * minutes;
    const totalHours = totalMinutes / 60;
    const timeLoss = totalHours * hourCost;
    const totalLoss = errorLoss + timeLoss;
    
    // Proyección a 5 años (60 meses)
    const fiveYearLoss = totalLoss * 60;

    return { totalLoss, errorLoss, timeLoss, totalHours, fiveYearLoss };
  }, [orders, minutes, ticket, hourCost, errorRate]);

  const formatARS = (value) =>
    value.toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validación manual para mostrar el texto de error propio
    if (!email || !category) {
      setType("error");
      setMessage("⚠️ Por favor, rellená ambos campos para continuar.");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const { error: supabaseError } = await supabase
        .from("leads")
        .insert([{ email, category }]);

      if (supabaseError && supabaseError.code !== "23505") throw supabaseError;

      const apiUrl = import.meta.env.VITE_API_URL;
      await fetch(`${apiUrl}/welcome-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, category, results, orders }),
      }).catch(() => console.log("Email skip"));

      setShowModal(true);
      setEmail("");
      setCategory("");
      setType("success");
      setMessage("🚀 ¡Diagnóstico generado!");
    } catch (err) {
      if (err.code === "23505" || err.message?.includes("duplicate")) {
        setShowModal(true);
      } else {
        setType("error");
        setMessage("❌ Hubo un problema. Reintentá.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="calculator" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-center mb-4">
          Calculadora de Tiempo y Rentabilidad
        </h2>
        <p className="text-gray-400 text-center mb-10 sm:mb-14 text-sm sm:text-base max-w-2xl mx-auto">
          Descubrí cuánto dinero y cuántas horas se están perdiendo cada mes por gestionar pedidos manualmente.
        </p>

        <div className="bg-[#111827] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_80px_rgba(139,92,246,0.08)] border border-white/5">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="space-y-8">
              <Slider label="Pedidos mensuales" value={orders} min={100} max={5000} step={50} onChange={setOrders} help="Cantidad aproximada de pedidos que recibís por mes." />
              <Slider label="Minutos por pedido" value={minutes} min={1} max={20} step={1} onChange={setMinutes} help="Tiempo promedio en gestionar cada pedido." />
              <Slider label="Ticket promedio (ARS)" value={ticket} min={1000} max={20000} step={500} onChange={setTicket} help="Monto promedio que factura cada pedido." />
              <Slider label="Costo operativo por hora (ARS)" value={hourCost} min={1000} max={10000} step={250} onChange={setHourCost} help="Costo por hora del empleado que gestiona pedidos." />
              <Slider label="% de errores actuales" value={errorRate} min={1} max={20} step={1} onChange={setErrorRate} help="Estimación de pedidos mal tomados o cancelados." />
            </div>

            <div className="relative flex items-center">
              <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-2xl"></div>
              <div className="relative w-full bg-[#0F172A]/80 backdrop-blur-xl p-6 sm:p-8 lg:p-10 rounded-2xl border border-white/10">
                <p className="text-xs sm:text-sm text-gray-400 mb-2">Impacto mensual estimado</p>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 break-words">{formatARS(results.totalLoss)}</h3>
                <div className="space-y-2 text-gray-400 text-xs sm:text-sm mb-6">
                  <p>💸 Pérdida por errores: {formatARS(results.errorLoss)}</p>
                  <p>⏳ Tiempo perdido: {results.totalHours.toFixed(1)} horas / mes</p>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6 text-left">
                  <p className="text-xs sm:text-sm text-gray-400 mb-4 font-medium">Desbloqueá tu diagnóstico detallado</p>
                  <form className="w-full flex flex-col items-center" onSubmit={handleSubmit} noValidate>
                    <div className="flex flex-col gap-3 w-full">
                      <input
                        type="email"
                        placeholder="nombre@empresa.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#111827] border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#111827] border border-white/10 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-300"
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
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full mt-6 px-6 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 transition-all shadow-lg shadow-blue-500/20 text-sm font-bold uppercase tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Procesando..." : "Ver Resultados Ahora"}
                    </button>
                  </form>
                  {message && (
                    <div className={`mt-4 p-3 rounded-lg text-center text-xs font-medium ${type === "success" ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                      {message}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL RENOVADA CON CONTRASTE Y PROYECCIÓN */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md">
          <div className="bg-[#111827] border border-white/10 p-6 sm:p-10 rounded-3xl max-w-lg w-full shadow-2xl relative animate-in zoom-in duration-300 max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white p-2">✕</button>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2 tracking-tight italic uppercase">Impacto en tu {category}</h3>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3 inline-block">
                <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                  📧 Te avisaremos por email cuando tu solución esté lista
                </p>
              </div>
            </div>

            {/* PROYECCIÓN A 5 AÑOS (EL GENERADOR DE DOLOR) */}
            <div className="bg-gradient-to-b from-red-600/20 to-red-600/5 border border-red-600/30 rounded-2xl p-6 text-center mb-8">
              <p className="text-red-500 text-[10px] uppercase font-black tracking-widest mb-2">Fuga Crítica Detectada</p>
              <h4 className="text-gray-400 text-xs mb-3 font-medium uppercase tracking-wide ">Si no automatizás, en 5 años habrás perdido:</h4>
              <p className="text-4xl sm:text-5xl font-black text-white tracking-tighter shadow-red-500/20 drop-shadow-lg">
                {formatARS(results.fiveYearLoss)}
              </p>
              <p className="text-[12px] text-red-500/60 mt-4 italic leading-tight">
                *Cálculo basado en tu volumen operativo de {orders} pedidos.
              </p>
            </div>

            {/* CONTRASTE: ANTES VS PEDIDOS360 */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center">
                <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1 italic underline decoration-red-500/50 underline-offset-4">Hoy (Manual)</p>
                <p className="text-xl font-bold text-white">{formatARS(results.totalLoss)}</p>
                <p className="text-[10px] text-gray-600">Pérdida total/mes</p>
              </div>
              <div className="bg-green-500/5 border border-green-500/20 p-4 rounded-2xl text-center">
                <p className="text-[10px] uppercase tracking-wider text-green-400 font-bold mb-1 italic">Con Pedidos360</p>
                <p className="text-xl font-bold text-white">{formatARS(results.totalLoss * 0.10)}</p>
                <p className="text-[10px] text-gray-600">Coste de operación</p>
              </div>
            </div>

            {/* BENEFICIO POR ESPERA */}
            <div className="p-5 rounded-2xl bg-indigo-600/10 border border-indigo-600/20 text-center mb-8">
              <p className="text-sm font-black text-indigo-300 mb-1">🎁 Beneficio de Usuario Fundador</p>
              <p className="text-xs text-indigo-200/70 leading-relaxed">
                Por registrarte hoy, recibirás un <b>descuento exclusivo</b> y prioridad en el acceso cuando lancemos la plataforma.
              </p>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="w-full py-5 bg-white text-black hover:bg-gray-200 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl"
            >
              Entendido, estaré atento
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

function Slider({ label, value, min, max, step, onChange, help }) {
  return (
    <div>
      <div className="flex justify-between mb-2 text-sm text-gray-300">
        <span>{label}</span>
        <span className="text-blue-400 font-bold">
          {typeof value === "number" ? value.toLocaleString("es-AR") : value}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
      />
      <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">{help}</p>
    </div>
  );
}