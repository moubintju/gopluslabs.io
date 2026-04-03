import { motion } from "motion/react";
import { Zap, Shield, Database, Code } from "lucide-react";

export default function WhyChoose() {
  const reasons = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time monitoring",
      desc: "24/7 scanning of on-chain activities to detect threats instantly.",
      color: "bg-green-100 text-[#00E676]",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "No permission",
      desc: "Permissionless access to our security data for all developers.",
      color: "bg-blue-100 text-blue-500",
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: "Massive data coverage",
      desc: "Covering 100+ chains and millions of tokens and NFTs.",
      color: "bg-purple-100 text-purple-500",
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: "Seamless API integration",
      desc: "Easy-to-use APIs that fit into any Web3 or AI workflow.",
      color: "bg-orange-100 text-orange-500",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Why the Industry Trusts <br /> GoPlus Security
          </h2>
          <p className="text-gray-500 text-xl font-medium">
            Leading the way with permissionless, real-time security infrastructure.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5 }}
              className="bg-gray-50 p-10 rounded-[32px] border border-gray-100 hover:bg-white hover:shadow-xl transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 ${item.color}`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-4 tracking-tight">{item.title}</h3>
              <p className="text-gray-500 text-base font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
