import { useState } from "react";

export default function Footer() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <footer className="py-8 mt-4 text-center  border-white/5">
      <p className="text-gray-500 text-xs">
        © 2026 Pedidos360. Todos los derechos reservados. 
        <button 
          onClick={() => setIsModalOpen(true)}
          className="ml-2 underline hover:text-gray-400 transition-colors"
        >
          Políticas de Privacidad
        </button>
      </p>

      {/* Ventana Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all">
          <div className="bg-[#111827] border border-white/10 p-8 rounded-3xl max-w-lg w-full max-h-[85vh] overflow-y-auto shadow-[0_0_50px_rgba(59,130,246,0.15)] animate-in fade-in zoom-in duration-200">
            
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-white">Políticas de Privacidad</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white transition-all"
              >
                ✕
              </button>
            </div>

            <div className="text-gray-300 text-sm space-y-5 leading-relaxed">
              <section>
                <p className="font-semibold text-blue-400 mb-1">Información General</p>
                <p>En <strong>Pedidos360</strong>, valoramos tu privacidad. Los datos recolectados mediante nuestra calculadora (email y tipo de negocio) se utilizan exclusivamente para enviarte el diagnóstico solicitado.</p>
              </section>

              <section>
                <p className="font-semibold text-blue-400 mb-1">Finalidad de los Datos</p>
                <p>Tu información será utilizada para procesar el informe PDF y, ocasionalmente, para enviarte novedades relevantes sobre el lanzamiento de nuestra plataforma de automatización.</p>
              </section>

             

              <p className="text-gray-500 text-xs pt-4 border-t border-white/5">
                Al utilizar nuestra herramienta, aceptás el tratamiento de tus datos bajo estos términos. No compartimos tu información con terceros con fines comerciales.
              </p>

                        <p className="text-gray-400">Contacto: order360saas@gmail.com
</p>
            </div>

            <button 
              onClick={() => setIsModalOpen(false)}
              className="mt-8 w-full py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 transition-all active:scale-95"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}