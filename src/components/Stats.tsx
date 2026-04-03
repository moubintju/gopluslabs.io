import { motion } from "motion/react";

export default function Stats() {
  const stats = [
    { value: "3M+", label: "Identified Malicious Tokens", color: "bg-green-50 text-[#00E676]" },
    { value: "10M+", label: "Real-time Addresses", color: "bg-blue-50 text-blue-500" },
    { value: "100M+", label: "Daily API Calls", color: "bg-purple-50 text-purple-500" },
    { value: "$20B+", label: "Protected Assets", color: "bg-orange-50 text-orange-500" },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Security at Scale: Powering the <br /> Web3 Ecosystem
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`${item.color} p-10 rounded-[40px] border border-gray-100 text-center shadow-sm hover:shadow-xl transition-all`}
            >
              <div className="text-5xl font-extrabold mb-3 tracking-tight">{item.value}</div>
              <div className="text-gray-600 font-bold text-sm uppercase tracking-widest">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
