import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "What is GoPlus AI Security?",
      a: "GoPlus AI Security is a specialized infrastructure designed to protect the next generation of intelligent agents and autonomous systems, featuring advanced tools like AgentGuard and DeepScan.",
    },
    {
      q: "How does AgentGuard protect AI agents?",
      a: "AgentGuard acts as the first security layer for AI agents, preventing malicious inputs and ensuring execution safety to maintain the integrity of autonomous operations.",
    },
    {
      q: "What is the purpose of DeepScan in the GoPlus AI ecosystem?",
      a: "DeepScan provides advanced vulnerability scanning for AI models and training datasets, identifying potential risks and ensuring the reliability of AI-driven security services.",
    },
    {
      q: "What core Web3 security services does GoPlus offer?",
      a: "GoPlus offers a comprehensive suite of services including real-time token scanning, NFT security audits, approval monitoring, and malicious address detection to protect user assets.",
    },
    {
      q: "How many blockchains does GoPlus support?",
      a: "GoPlus currently supports over 100+ major blockchains, including Ethereum, BNB Chain, Polygon, and many emerging networks, ensuring broad ecosystem coverage.",
    },
    {
      q: "Is GoPlus Security permissionless?",
      a: "Yes, GoPlus is building a permissionless security infrastructure, allowing developers and users to access real-time security data without centralized gatekeeping.",
    },
    {
      q: "What is the scale of GoPlus's security network?",
      a: "GoPlus powers the Web3 ecosystem at scale, handling over 10 million daily requests and having processed more than 1 billion total security queries.",
    },
    {
      q: "How can developers integrate GoPlus security data?",
      a: "Developers can easily integrate GoPlus through our open APIs and SDKs, enabling real-time security checks directly within their wallets, dApps, or AI agents.",
    },
    {
      q: "What makes GoPlus different from traditional security audits?",
      a: "Unlike static audits, GoPlus provides dynamic, real-time, and automated security services that adapt to the rapidly evolving threats in the Web3 and AI space.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Q&A
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left"
              >
                <span className="text-gray-900 font-extrabold text-lg tracking-tight">{faq.q}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${activeIndex === index ? 'bg-[#00E676] text-black' : 'bg-gray-100 text-gray-400'}`}>
                  {activeIndex === index ? (
                    <Minus className="w-5 h-5" />
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                </div>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-8 text-gray-500 text-base font-medium leading-relaxed border-t border-gray-50 pt-6">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
