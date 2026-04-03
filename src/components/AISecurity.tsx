import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function AISecurity() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            AI-Powered Security Infrastructure:
          </h2>
          <p className="text-gray-500 text-xl font-medium">
            Protecting the next generation of intelligent agents and autonomous systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* AgentGuard */}
          <motion.div
            whileHover={{ y: -10 }}
            className="relative overflow-hidden rounded-[48px] bg-gradient-to-br from-[#00E676] to-[#00C853] p-12 group shadow-2xl shadow-[#00E676]/20"
          >
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-extrabold mb-8 uppercase tracking-widest backdrop-blur-sm">
                AI Security
              </span>
              <h3 className="text-5xl font-extrabold text-white mb-6 tracking-tight">AgentGuard</h3>
              <p className="text-white/90 mb-10 max-w-sm text-lg font-medium leading-relaxed">
                The first security layer for AI agents, preventing malicious inputs and ensuring execution safety.
              </p>
              <button className="flex items-center gap-2 text-white font-extrabold hover:translate-x-2 transition-transform text-lg">
                Learn More <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            <img
              src="https://picsum.photos/seed/robot-ai/500/500"
              alt="AgentGuard"
              className="absolute bottom-0 right-0 w-72 h-72 object-contain group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* DeepScan */}
          <motion.div
            whileHover={{ y: -10 }}
            className="relative overflow-hidden rounded-[48px] bg-gradient-to-br from-[#2979FF] to-[#1565C0] p-12 group shadow-2xl shadow-blue-500/20"
          >
            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 text-white text-xs font-extrabold mb-8 uppercase tracking-widest backdrop-blur-sm">
                AI Scan
              </span>
              <h3 className="text-5xl font-extrabold text-white mb-6 tracking-tight">DeepScan</h3>
              <p className="text-white/90 mb-10 max-w-sm text-lg font-medium leading-relaxed">
                Advanced vulnerability scanning for AI models and training data sets.
              </p>
              <button className="flex items-center gap-2 text-white font-extrabold hover:translate-x-2 transition-transform text-lg">
                Learn More <ArrowRight className="w-6 h-6" />
              </button>
            </div>
            <img
              src="https://picsum.photos/seed/ai-scan/500/500"
              alt="DeepScan"
              className="absolute bottom-0 right-0 w-72 h-72 object-contain group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
