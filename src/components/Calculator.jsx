import { useState, useMemo } from "react";
import { insertLead, supabase } from "../lib/supabase";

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

  const results = useMemo(() => {
    const monthlyOrders = orders;
    const monthlyErrors = monthlyOrders * (errorRate / 100);
    const errorLoss = monthlyErrors * ticket;

    const totalMinutes = monthlyOrders * minutes;
    const totalHours = totalMinutes / 60;
    const timeLoss = totalHours * hourCost;

    const totalLoss = errorLoss + timeLoss;

    return {
      totalLoss,
      errorLoss,
      timeLoss,
      totalHours,
    };
  }, [orders, minutes, ticket, hourCost, errorRate]);

  const formatARS = (value) =>
    value.toLocaleString("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // VALIDACIÓN: Si falta el email o la categoría, mostramos error
    if (!email || !category) {
      setType("error");
      setMessage("⚠️ Por favor, completá tu email y tipo de negocio.");
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      // 1. Intentar guardar el lead en Supabase
      const { error: supabaseError } = await supabase
        .from("leads")
        .insert([{ email, category }]);

      // Si hay error y no es el de duplicado (23505), lanzamos excepción
      if (supabaseError && supabaseError.code !== "23505") {
        throw new Error("Error al registrar en la base de datos");
      }

      // 2. Intentar enviar el PDF al backend
      const response = await fetch(
        "http://localhost:3000/generate-diagnostic",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, category, results, orders, ticket }),
        },
      );

      const data = await response.json();

      if (response.ok) {
        setType("success");
        setMessage("📩 ¡Diagnóstico enviado! Revisá tu email.");
        setEmail("");
        setCategory(""); // Limpiamos también la categoría
      } else {
        throw new Error(data.error || "Error al enviar email");
      }
    } catch (err) {
      setType("error");
      setMessage(err.message || "Hubo un error. Intentá de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="calculator"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-center mb-4">
          Calculadora de Tiempo y Rentabilidad
        </h2>

        <p className="text-gray-400 text-center mb-10 sm:mb-14 text-sm sm:text-base max-w-2xl mx-auto">
          Descubrí cuánto dinero y cuántas horas se están perdiendo cada mes por
          gestionar pedidos manualmente.
        </p>

        <div className="bg-[#111827] rounded-2xl p-6 sm:p-8 lg:p-10 shadow-[0_0_80px_rgba(139,92,246,0.08)] border border-white/5">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* SLIDERS */}
            <div className="space-y-8">
              <Slider
                label="Pedidos mensuales"
                value={orders}
                min={100}
                max={5000}
                step={50}
                onChange={setOrders}
                help="Cantidad aproximada de pedidos que recibís por mes."
              />

              <Slider
                label="Minutos por pedido"
                value={minutes}
                min={1}
                max={20}
                step={1}
                onChange={setMinutes}
                help="Tiempo promedio en gestionar cada pedido."
              />

              <Slider
                label="Ticket promedio (ARS)"
                value={ticket}
                min={1000}
                max={20000}
                step={500}
                onChange={setTicket}
                help="Monto promedio que factura cada pedido."
              />

              <Slider
                label="Costo operativo por hora (ARS)"
                value={hourCost}
                min={1000}
                max={10000}
                step={250}
                onChange={setHourCost}
                help="Costo por hora del empleado que gestiona pedidos."
              />

              <Slider
                label="% de errores actuales"
                value={errorRate}
                min={1}
                max={20}
                step={1}
                onChange={setErrorRate}
                help="Estimación de pedidos mal tomados o cancelados."
              />
            </div>

            {/* RESULTADOS */}
            <div className="relative flex items-center">
              <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-2xl"></div>

              <div className="relative w-full bg-[#0F172A]/80 backdrop-blur-xl p-6 sm:p-8 lg:p-10 rounded-2xl border border-white/10">
                <p className="text-xs sm:text-sm text-gray-400 mb-2">
                  Impacto mensual estimado
                </p>

                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 break-words">
                  {formatARS(results.totalLoss)}
                </h3>

                <div className="space-y-2 text-gray-400 text-xs sm:text-sm mb-6">
                  <p>💸 Pérdida por errores: {formatARS(results.errorLoss)}</p>
                  <p>
                    ⏳ Tiempo perdido: {results.totalHours.toFixed(1)} horas /
                    mes
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6">
                  <p className="text-xs sm:text-sm text-gray-400 mb-4">
                    Recibí tu diagnóstico detallado por email
                  </p>

                  {/* ... dentro del bloque de Recibí tu diagnóstico detallado ... */}

                  <div className="flex flex-col gap-3">
                    <form
                      className="w-full flex flex-col items-center"
                      onSubmit={handleSubmit}
                    >
                      <div className="flex flex-col gap-2 w-full">
                        <input
                          type="email"
                          placeholder="nombre@empresa.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="
          w-full
          px-4 py-3
          rounded-xl
          bg-[#111827]
          border border-white/10
          focus:outline-none
          focus:ring-2 focus:ring-blue-500
          text-sm
        "
                        />

                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="
          w-full
          px-4 py-3
          rounded-xl
          bg-[#111827]
          border border-white/10
          focus:outline-none
          focus:ring-2 focus:ring-blue-500
          text-sm
        "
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

                      {/* BOTÓN CENTRADO */}
                      <button
                        type="submit"
                        disabled={loading}
                        className="
        w-full sm:w-64 mt-6
        px-6 py-3
        rounded-xl
        bg-blue-600 hover:bg-blue-500
        transition-all
        shadow-lg shadow-blue-500/20
        text-sm font-semibold
        disabled:opacity-50 disabled:cursor-not-allowed
      "
                      >
                        {loading ? "Enviando..." : "Desbloquear Diagnóstico"}
                      </button>
                    </form>
                    <p className="text-[10px] text-gray-500 mt-2 text-center max-w-[280px] mx-auto leading-relaxed">
                      Al solicitar el diagnóstico, aceptás que <b>Pedidos360</b>{" "}
                      utilice tu email para enviarte el informe y novedades del
                      lanzamiento. No compartimos tus datos con terceros.
                    </p>

                    {message && (
                      <div
                        className={`
      mt-6 p-4 rounded-xl text-center text-sm font-medium
      ${type === "success" ? " text-green-400  " : " text-red-400  "}
    `}
                      >
                        {message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Slider({ label, value, min, max, step, onChange, help }) {
  return (
    <div>
      <div className="flex justify-between mb-2 text-sm text-gray-300">
        <span>{label}</span>
        <span className="text-blue-400 font-medium">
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
        className="w-full accent-blue-500"
      />

      <p className="text-xs text-gray-500 mt-2">{help}</p>
    </div>
  );
}
