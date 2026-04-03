import { motion } from "motion/react";
import { Menu, X, Globe } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#00E676] rounded-xl flex items-center justify-center">
              <span className="text-black font-bold text-2xl">G</span>
            </div>
            <span className="text-black font-extrabold text-2xl tracking-tight">GoPlus</span>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {["Product", "Solutions", "Developers", "Resources", "FAQ", "Contact Us"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-gray-600 hover:text-[#00E676] px-3 py-2 rounded-md text-sm font-semibold transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="bg-[#00E676] text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#00c864] transition-all shadow-lg shadow-[#00E676]/20">
              Get Started
            </button>
            <button className="text-gray-600 p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Globe className="w-5 h-5" />
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-black border-b border-white/10"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {["Product", "Solutions", "Developers", "Resources", "FAQ", "Contact Us"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-gray-300 hover:text-[#00E676] block px-3 py-2 rounded-md text-base font-medium"
              >
                {item}
              </a>
            ))}
            <button className="w-full text-left bg-[#00E676] text-black px-3 py-2 rounded-md text-base font-bold mt-4">
              Get Started
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
