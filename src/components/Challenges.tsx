import { motion } from "motion/react";
import { Bug, Cpu, Zap, Activity, ShieldAlert } from "lucide-react";

export default function Challenges() {
  const challenges = [
    {
      icon: <Bug className="w-8 h-8" />,
      title: "Smart Contract Vulnerabilities",
      desc: "Detecting logic flaws, reentrancy attacks, and permission issues in real-time.",
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "AI Agent Security Solution",
      desc: "Protecting autonomous agents from prompt injection and malicious execution.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Phishing & Fraud",
      desc: "Identifying malicious URLs, fake tokens, and social engineering attempts.",
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Malicious Transactions",
      desc: "Blocking suspicious approval requests and unauthorized asset transfers.",
    },
    {
      icon: <ShieldAlert className="w-8 h-8" />,
      title: "Data Privacy Risks",
      desc: "Ensuring user data sovereignty and preventing sensitive information leaks.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
            GoPlus solves your Web3 <br /> and AI security challenges.
          </h2>
          <div className="w-16 h-1.5 bg-[#00E676] rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {challenges.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-[#00E676]/5 transition-all group"
            >
              <div className="text-[#00E676] mb-8 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900 mb-4 tracking-tight">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed font-medium">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
