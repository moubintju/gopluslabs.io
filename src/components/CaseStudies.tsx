import { motion } from "motion/react";

export default function CaseStudies() {
  const cases = [
    {
      title: "Leading Decentralized Exchange (DEX)",
      challenge: "High volume of malicious token listings and phishing attempts.",
      solution: "Integrated GoPlus Token Security API for real-time risk detection.",
      result: "99% reduction in user losses from malicious tokens.",
      img: "https://picsum.photos/seed/dex-security/400/300",
    },
    {
      title: "A Leading Global NFT Marketplace",
      challenge: "Counterfeit NFTs and wash trading affecting marketplace integrity.",
      solution: "Deployed GoPlus NFT Security Module to verify asset authenticity.",
      result: "Verified 1M+ assets and protected 500k+ users.",
      img: "https://picsum.photos/seed/nft-security/400/300",
    },
    {
      title: "Leading Multi-chain Wallet",
      challenge: "Users falling victim to malicious approval requests.",
      solution: "Integrated Approval Security API to warn users before signing.",
      result: "Prevented $50M+ in potential asset thefts.",
      img: "https://picsum.photos/seed/wallet-security/400/300",
    },
  ];

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Real customer case studies:
          </h2>
          <p className="text-gray-500 text-xl font-medium">Witness the power of security.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-2xl transition-all group"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10 flex-1 flex flex-col">
                <h3 className="text-2xl font-extrabold text-gray-900 mb-8 tracking-tight leading-tight">{item.title}</h3>
                <div className="space-y-6 flex-1">
                  <div>
                    <p className="text-[#00E676] text-xs font-extrabold uppercase mb-2 tracking-widest">Challenge</p>
                    <p className="text-gray-600 text-base font-medium leading-relaxed">{item.challenge}</p>
                  </div>
                  <div>
                    <p className="text-[#00E676] text-xs font-extrabold uppercase mb-2 tracking-widest">Solution</p>
                    <p className="text-gray-600 text-base font-medium leading-relaxed">{item.solution}</p>
                  </div>
                  <div>
                    <p className="text-[#00E676] text-xs font-extrabold uppercase mb-2 tracking-widest">Result</p>
                    <p className="text-gray-600 text-base font-medium leading-relaxed">{item.result}</p>
                  </div>
                </div>
                <div className="mt-10 pt-8 border-t border-gray-50">
                  <button className="text-gray-900 font-extrabold hover:text-[#00E676] transition-colors text-base flex items-center gap-2">
                    Read Case Study <span className="text-xl">→</span>
                  </button>
                </div>
              </div>
              <div className="h-2 bg-[#00E676] w-0 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
