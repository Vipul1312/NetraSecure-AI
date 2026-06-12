import { useState, useEffect } from "react";
import { FiShield, FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { name: "Home", href: "#" },
    { name: "About", href: "#introduction" },
    { name: "Features", href: "#features" },
    { name: "Solutions", href: "#how" },
    { name: "Pricing", href: "#trust" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-base/90 backdrop-blur-md border-b border-white/5 py-3" : "py-4"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon to-neonDark flex items-center justify-center">
            <FiShield className="text-base text-sm" />
          </div>
          <span className="text-lg font-bold">NetraSecure AI</span>
        </div>
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l.name} href={l.href} className="text-gray-400 hover:text-white transition-colors text-sm font-medium">{l.name}</a>
          ))}
          <a href="#scanner" className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-neon to-neonDark text-base font-bold text-sm hover:opacity-90 transition shadow-neon">
            Get Started
          </a>
        </div>
        <button className="md:hidden text-xl text-gray-300" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-surface border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.name} href={l.href} onClick={() => setOpen(false)} className="text-gray-400 hover:text-neon text-sm">{l.name}</a>
          ))}
          <a href="#scanner" onClick={() => setOpen(false)} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-neon to-neonDark text-base font-bold text-center text-sm">Get Started</a>
        </div>
      )}
    </nav>
  );
}