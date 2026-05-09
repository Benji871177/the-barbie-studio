import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sparkles } from "lucide-react";
import { cn } from "@/src/lib/utils";

const navLinks = [
  { name: "Home", href: "/" },
  { 
    name: "Services", 
    href: "/services", 
    dropdown: [
      { name: "Skin Care Artistry", href: "/services#skin" },
      { name: "Brow Artistry", href: "/services#brows" },
      { name: "Lash Artistry", href: "/services#lashes" },
      { name: "Occasion Artistry", href: "/services#makeup" },
      { name: "Beauty Training", href: "/training" },
    ]
  },
  { name: "Training", href: "/training" },
  { name: "Meet Sarah Jane", href: "/about" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4",
        scrolled ? "glass-nav py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <img 
            src="https://i.imgur.com/H1frNlm.png" 
            alt="The Barbie Studio Logo" 
            className="w-12 h-12 object-contain group-hover:scale-110 transition-transform"
            referrerPolicy="no-referrer"
          />
          <span className="font-script text-2xl tracking-wide text-brand-pink mt-1">
            The Barbie Studio
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.name} 
              className="relative py-2"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={link.href}
                className={cn(
                  "text-sm font-medium tracking-wide uppercase transition-colors hover:text-brand-deep flex items-center gap-1",
                  location.pathname === link.href ? "text-brand-deep" : "text-brand-black/70"
                )}
              >
                {link.name}
                {link.dropdown && (
                  <motion.span
                    animate={{ rotate: activeDropdown === link.name ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </motion.span>
                )}
              </Link>
              
              {/* Dropdown Menu */}
              <AnimatePresence>
                {link.dropdown && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 pt-4"
                  >
                    <div className="bg-white border border-brand-blush shadow-2xl rounded-2xl overflow-hidden min-w-[220px]">
                      <div className="p-2">
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.name}
                            to={item.href}
                            className="block px-4 py-3 text-sm text-brand-black/70 hover:bg-brand-blush hover:text-brand-deep transition-all rounded-lg font-medium"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                      <div className="bg-brand-blush/50 p-4 border-t border-brand-blush">
                        <Link 
                          to="/booking" 
                          className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-deep hover:underline"
                        >
                          Book Treatment →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
          <Link
            to="/booking"
            className="bg-brand-pink text-white px-6 py-2 rounded-full text-sm font-semibold tracking-wide hover:bg-brand-black transition-all shadow-md active:scale-95"
          >
            BOOK NOW
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-blush mt-4 py-6 px-6 overflow-hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name} className="space-y-4">
                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-serif font-semibold block"
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="pl-4 flex flex-col gap-3 border-l-2 border-brand-blush">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setIsOpen(false)}
                          className="text-sm text-brand-black/60 font-medium"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/booking"
                onClick={() => setIsOpen(false)}
                className="bg-brand-pink text-white text-center py-4 rounded-xl font-bold tracking-widest shadow-lg"
              >
                BOOK NOW
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
