import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Beacon from "./Beacon";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/order", label: "Enquiry / Order" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(()=>{
    window.addEventListener("scroll",(e)=>{
      if(e.target.scrollTop > 100){
        setScrolled(true)
      }else{
        setScrolled(false)
      }
    })
  },[])

  return (
    <header className={`${scrolled ? "sticky" : "absolute"} w-full top-0 z-50 p-2 text-paper py-6 `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-10 flex items-center justify-between backdrop-blur-md bg-white/15 h-16 rounded-lg">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img src="ectro_logo_white.png" className="max-w-[150px]"/>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `eyebrow tracking-widest transition ${
                  isActive ? "text-amber" : "text-paper/70 hover:text-paper"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/order"
            className="px-4 py-2 rounded bg-amber text-charcoal font-semibold text-sm hover:bg-amber-dim transition"
          >
            Request a Quote
          </Link>
        </nav>

        <button
          className="md:hidden text-paper"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-charcoal-line px-4 pb-4 flex flex-col gap-4">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `eyebrow tracking-widest py-2 ${isActive ? "text-amber" : "text-paper/80"}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
