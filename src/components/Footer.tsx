import { Twitter, Github, Send, MessageCircle } from "lucide-react";

export default function Footer() {
  const links = {
    Solutions: ["Token Security", "NFT Security", "Approval Security", "Signature Security"],
    Resources: ["Documentation", "API Reference", "Security Reports", "Blog"],
    Community: ["About Us", "Careers", "Contact", "Privacy Policy"],
  };

  return (
    <footer className="bg-gray-50 pt-24 pb-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-[#00E676] rounded-xl flex items-center justify-center">
                <span className="text-black font-bold text-2xl">G</span>
              </div>
              <span className="text-black font-extrabold text-2xl tracking-tight">GoPlus</span>
            </div>
            <p className="text-gray-500 text-base font-medium max-w-xs mb-10 leading-relaxed">
              The leading security network for Web3 and AI, providing real-time protection and risk detection.
            </p>
            <div className="flex gap-5">
              {[Twitter, Github, Send, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-[#00E676] hover:text-black hover:border-[#00E676] transition-all duration-300"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-gray-900 font-extrabold mb-8 tracking-tight">{title}</h4>
              <ul className="space-y-5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 hover:text-[#00E676] text-base font-medium transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm font-medium">
            © 2024 GoPlus Security. All rights reserved.
          </p>
          <div className="flex gap-10">
            <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-500 hover:text-gray-900 text-sm font-medium transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
