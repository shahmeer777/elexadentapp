import React from 'react';
import { Settings, Microscope, Stethoscope, Briefcase, Zap, HeartPulse } from 'lucide-react';
import chairImg from '../../assets/variant-2/chair.png';
import implantImg from '../../assets/variant-2/implant.png';
import xrayImg from '../../assets/variant-2/xray.png';

const products = [
  {
    title: 'Precision Dental Chairs',
    subtitle: 'Expertly designed for maximum ergonomics and patient comfort.',
    img: chairImg,
    category: 'Equipment',
    icon: <Settings className="w-6 h-6" />
  },
  {
    title: 'Advanced Implants',
    subtitle: 'The gold standard in dental implant technology and prosthetic protocols.',
    img: implantImg,
    category: 'Technology',
    icon: <Stethoscope className="w-6 h-6" />
  },
  {
    title: 'Digital X-ray Solutions',
    subtitle: 'High-precision diagnostic imaging with revolutionary clarity.',
    img: xrayImg,
    category: 'Imaging',
    icon: <Microscope className="w-6 h-6" />
  }
];

export function ProductsV2() {
  return (
    <section className="py-24 bg-white" id="equipment">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 lg:mb-20">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-7xl font-black text-slate-950 leading-tight mb-4 lg:mb-8">
              Explore Our <span className="text-blue-600 italic">Signature</span> Collection
            </h2>
            <p className="text-lg lg:text-xl text-slate-600 font-medium">
              We curate only the highest-performing dental systems from the world's leading manufacturers.
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
             <button className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition-colors">
                View All Systems
             </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {products.map((p, i) => (
            <div key={i} className="group relative">
               <div className="relative aspect-[3/4] rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden bg-slate-100 mb-6 lg:mb-8 border border-slate-50 shadow-xl lg:shadow-2xl transition-transform duration-700 hover:-translate-y-4">
                  <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
                  <img 
                    src={p.img} 
                    alt={p.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute bottom-6 lg:bottom-10 left-6 lg:left-10 right-6 lg:right-10">
                    <div className="flex items-center gap-3 text-blue-400 font-black uppercase tracking-widest text-[10px] sm:text-xs mb-2 sm:mb-3">
                       <span className="w-8 sm:w-10 h-0.5 bg-blue-500"></span>
                       {p.category}
                    </div>
                    <h3 className="text-2xl lg:text-3xl font-black text-white leading-tight mb-2 sm:mb-4">
                       {p.title}
                    </h3>
                  </div>
               </div>
               <p className="text-slate-600 text-base lg:text-lg px-2">
                  {p.subtitle}
               </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
