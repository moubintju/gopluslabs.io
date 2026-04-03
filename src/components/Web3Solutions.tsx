import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Web3Solutions() {
  const solutions = [
    {
      tag: "Browser",
      title: "Browser security plug-ins",
      desc: "Real-time protection for your browser, detecting malicious websites and phishing attempts.",
      img: "https://picsum.photos/seed/browser-security/300/300",
      color: "bg-green-50",
      accent: "text-[#00E676]",
    },
    {
      tag: "Locker",
      title: "SafeToken Locker",
      desc: "Securely lock your tokens with multi-sig and time-lock features.",
      img: "https://picsum.photos/seed/token-lock/300/300",
      color: "bg-blue-50",
      accent: "text-blue-500",
    },
    {
      tag: "Module",
      title: "GoPlus Security Module",
      desc: "Integrate security directly into your dApp with our easy-to-use SDK.",
      img: "https://picsum.photos/seed/security-module/300/300",
      color: "bg-purple-50",
      accent: "text-purple-500",
    },
    {
      tag: "Locker",
      title: "SafeToken Locker V2",
      desc: "Enhanced security for institutional token management.",
      img: "https://picsum.photos/seed/vault-security/300/300",
      color: "bg-orange-50",
      accent: "text-orange-500",
    },
  ];

  return (
    <section className="py-24 bg-gray-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Full-Stack Web3 Security Solutions:
          </h2>
          <p className="text-gray-500 text-xl font-medium">
            End-to-end protection from on-chain data to user-level interactions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-[40px] ${item.color} p-10 border border-gray-100 group transition-all`}
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="flex-1">
                  <span className="inline-block px-4 py-1 rounded-full bg-white/50 text-gray-900 text-[10px] font-extrabold mb-6 uppercase tracking-widest">
                    {item.tag}
                  </span>
                  <h3 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-gray-600 mb-8 text-base font-medium leading-relaxed">
                    {item.desc}
                  </p>
                  <button className={`flex items-center gap-2 font-extrabold hover:translate-x-2 transition-transform text-base ${item.accent}`}>
                    Learn More <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                <div className="w-40 h-40 md:w-56 md:h-56">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-contain group-hover:rotate-12 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
