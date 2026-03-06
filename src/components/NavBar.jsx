import { useState, useEffect } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import ticketLogo from '../assets/ticketLogo.webp'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Problema", href: "#problema" },
    { name: "Cómo funciona", href: "#como-funciona" },
    { name: "Beneficios", href: "#beneficios" },
    { name: "Para quién", href: "#publico" },
  ];

  return (
    <nav
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-300
        ${
          scrolled
            ? "bg-[#0A0F1C]/80 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LOGO */}
<a href="/">
  <div className="text-xl font-semibold flex items-center gap-2 tracking-tight">
    {/* Reemplazamos el icono por tu imagen de logo */}
    <img 
      src={ticketLogo} 
      alt="Logo Pedidos360" 
      className="w-8 h-8 object-contain" 
    />
    <span className="text-white">
      Pedidos<span className="text-blue-500">360</span>
    </span>
  </div>
</a>

        {/* DESKTOP LINKS */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="hover:text-white transition"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* CTA DESKTOP */}
        <a
          href="#waitList"
          className="hidden md:inline-block bg-blue-600 hover:bg-blue-500 px-5 py-2.5 rounded-xl text-sm font-medium transition"
        >
          Acceso anticipado
        </a>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`
          md:hidden
          absolute top-20 left-0 w-full
          bg-[#0A0F1C]/95 backdrop-blur-xl
          border-t border-white/10
          transition-all duration-300
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
      >
        <div className="flex flex-col px-6 py-6 space-y-6 text-gray-300">

          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-base hover:text-white transition"
            >
              {item.name}
            </a>
          ))}

          <a
            href="#waitList"
            onClick={() => setIsOpen(false)}
            className="
              mt-4
              bg-blue-600 hover:bg-blue-500
              px-5 py-3 rounded-xl
              text-center font-medium
              transition
            "
          >
            Acceso anticipado
          </a>

        </div>
      </div>
    </nav>
  );
}
