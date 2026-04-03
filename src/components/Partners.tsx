import { motion } from "motion/react";

export default function Partners() {
  const partners = [
    { name: "Binance Labs", logo: "https://cryptologos.cc/logos/binance-coin-bnb-logo.png" },
    { name: "Avalanche", logo: "https://cryptologos.cc/logos/avalanche-avax-logo.png" },
    { name: "OKX", logo: "https://cryptologos.cc/logos/okb-okb-logo.png" },
    { name: "GSR", logo: "https://cryptologos.cc/logos/tether-usdt-logo.png" },
  ];

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, opacity: 1 }}
              className="flex items-center gap-3"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-10 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="text-gray-900 font-extrabold text-xl tracking-tight">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
