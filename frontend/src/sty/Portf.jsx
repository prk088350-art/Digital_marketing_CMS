import React from 'react';
import { ArrowRight, CheckCircle2, TrendingUp, Monitor, ShoppingCart, Palette } from 'lucide-react';

const Portf = () => {
  return (
    <div className="bg-[#0b1120] font-sans selection:bg-orange-500/30">
      <section className="py-25 px-20">
        <div className="max-w-full mx-auto flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-xl">
            <span className="text-[#a3e635] font-bold text-xs tracking-widest uppercase">Our Success Stories</span>
            <h2 className="text-5xl font-bold mt-4 text-white leading-tight">Case Studies & <span className="text-[#a3e635]">Marketing Results</span></h2>
            <div className="w-16 h-1.5 bg-[#2A7B9B] rounded-full my-6"></div>
          </div>
          <button className="bg-white hover:bg-[#a3e635] text-[#070707] font-bold py-3 px-8 rounded-full flex items-center gap-2">
            View All Case Studies <ArrowRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-full mx-auto">
          {[
            { tag: "DIGITAL MARKETING", title: "Driving 150% ROI Through Data-Driven Marketing"},
            { tag: "WEBSITE DESIGN", title: "RetailHub Website Redesign & UX Overhaul"},
            { tag: "E-COMMERCE", title: "Scaling FashionHub to $2.3M Revenue"},
            { tag: "DIGITAL MARKETING", title: "Driving 150% ROI Through Data-Driven Marketing"},
            { tag: "WEBSITE DESIGN", title: "RetailHub Website Redesign & UX Overhaul"},
            { tag: "E-COMMERCE", title: "Scaling FashionHub to $2.3M Revenue"},
          ].map((c, i) => (
            <div key={i} className="bg-[#0f172a] rounded-3xl overflow-hidden border border-gray-800 group hover:border-gray-700 transition-all">
              <div className="relative h-56 overflow-hidden">
                <div className="absolute top-4 left-4 z-10 bg-[#a3e635] text-[10px] font-black px-3 py-1 rounded-full text-black">{c.tag}</div>
                <img src="../src/assets/brand logo.webp" alt="Case Study" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold mb-6 text-white leading-snug">{c.title}</h3>
                <div className="flex gap-8 mb-8 text-white">
                  bjbjjgjjhbjbhb
                </div>
                <button className="w-full flex items-center justify-between p-4 bg-[#1e293b]/50 rounded-xl text-gray-300 text-xs font-bold">
                  View Full Case Study <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portf;