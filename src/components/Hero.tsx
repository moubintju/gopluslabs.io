import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden bg-[#020D06]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00E676]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] mb-8 tracking-tight">
              The User Security <br />
              <span className="text-[#00E676]">Network for Web3 & AI</span>
            </h1>
            <p className="text-gray-400 text-xl mb-10 max-w-xl leading-relaxed">
              GoPlus is building a permissionless security infrastructure, providing real-time, dynamic, and automated security services for the entire Web3 ecosystem.
            </p>
            
            <div className="flex flex-wrap gap-5">
              <button className="bg-[#00E676] text-black px-10 py-4 rounded-full font-extrabold text-lg hover:bg-[#00c864] transition-all transform hover:scale-105 shadow-xl shadow-[#00E676]/20">
                Explore AI Security
              </button>
              <button className="bg-white/5 text-white border border-white/10 px-10 py-4 rounded-full font-extrabold text-lg hover:bg-white/10 transition-all backdrop-blur-sm">
                Explore Web3 Security
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative flex justify-center"
          >
            <div className="relative w-full max-w-lg">
              {/* Using a high-quality 3D abstract security visualization that fits the Web3 & AI theme */}
              <img
                src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000&auto=format&fit=crop"
                alt="GoPlus Security Visualization"
                className="relative z-10 w-full h-auto rounded-3xl drop-shadow-[0_0_50px_rgba(0,230,118,0.4)] animate-pulse-slow object-cover aspect-square"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-[#00E676]/20 blur-[100px] rounded-full -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
