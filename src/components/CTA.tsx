import { motion } from "motion/react";

export default function CTA() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-[#00E676] to-[#00C853] rounded-[64px] p-16 md:p-24 text-center shadow-2xl shadow-[#00E676]/30 relative overflow-hidden group">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[80px] rounded-full transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 blur-[80px] rounded-full transform -translate-x-1/2 translate-y-1/2" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-10 tracking-tight leading-tight">
              Ready to upgrade <br /> your security level?
            </h2>
            <p className="text-white/90 text-xl mb-14 max-w-2xl mx-auto font-medium leading-relaxed">
              Join thousands of developers and millions of users who trust GoPlus for their Web3 and AI security needs.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <button className="bg-white text-black px-12 py-5 rounded-full font-extrabold text-xl hover:bg-gray-100 transition-all transform hover:scale-105 shadow-xl">
                Get Started
              </button>
              <button className="bg-transparent text-white border-2 border-white/30 px-12 py-5 rounded-full font-extrabold text-xl hover:bg-white/10 transition-all backdrop-blur-sm">
                Contact Sales
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
