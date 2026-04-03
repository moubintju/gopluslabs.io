import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

export default function Insights() {
  const articles = [
    {
      tag: "Report",
      title: "Web3 Security Landscape 2024: Emerging Threats",
      desc: "An in-depth analysis of the latest security trends and attack vectors in the Web3 space.",
      img: "https://picsum.photos/seed/report-security/600/400",
    },
    {
      tag: "Product",
      title: "How AgentGuard Protects AI Agents from Prompt Injection",
      desc: "Technical deep dive into our latest AI security layer and its defense mechanisms.",
      img: "https://picsum.photos/seed/ai-security-insight/600/400",
    },
    {
      tag: "Guide",
      title: "Best Practices for Smart Contract Security",
      desc: "A comprehensive guide for developers to build secure and robust decentralized applications.",
      img: "https://picsum.photos/seed/guide-security/600/400",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Security Insights: Stay Ahead <br /> of Emerging Threats
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-10">
          {articles.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white rounded-[40px] overflow-hidden border border-gray-100 group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-1.5 rounded-full bg-[#00E676] text-black text-[10px] font-extrabold uppercase tracking-widest shadow-lg shadow-[#00E676]/20">
                    {item.tag}
                  </span>
                </div>
              </div>
              <div className="p-10">
                <h3 className="text-2xl font-extrabold text-gray-900 mb-4 line-clamp-2 group-hover:text-[#00E676] transition-colors tracking-tight leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-base font-medium mb-8 line-clamp-3 leading-relaxed">
                  {item.desc}
                </p>
                <div className="flex items-center gap-2 text-gray-900 font-extrabold text-base">
                  Read Article <ExternalLink className="w-5 h-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
