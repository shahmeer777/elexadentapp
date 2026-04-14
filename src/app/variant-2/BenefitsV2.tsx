import React from 'react';
import { Truck, RotateCcw, Headphones, CreditCard, ChevronRight } from 'lucide-react';

const benefits = [
  {
    title: 'Free Shipping & Returns',
    desc: 'Complimentary shipping on all orders over $99 across the UK.',
    icon: <Truck className="w-10 h-10 text-blue-600" />
  },
  {
    title: 'Precision Spare Parts',
    desc: "Spare parts for all major brands, no matter where you purchased them.",
    icon: <Settings className="w-10 h-10 text-blue-600" />
  },
  {
    title: '24/7 Expert Support',
    desc: 'Live technical assistance whenever you need it most.',
    icon: <Headphones className="w-10 h-10 text-blue-600" />
  },
  {
    title: 'Money Back Guarantee',
    desc: 'Your satisfaction is our primary metric of success.',
    icon: <RotateCcw className="w-10 h-10 text-blue-600" />
  }
];

import { Settings } from 'lucide-react';

export function BenefitsV2() {
  return (
    <section className="py-20 lg:py-32 relative bg-slate-50 overflow-hidden" id="about">
       {/* Background text decoration - hidden on mobile */}
       <div className="hidden lg:block absolute top-1/2 left-0 -translate-y-1/2 -ms-20 text-[12rem] xl:text-[18rem] font-black text-slate-100/40 select-none z-0 tracking-tighter pointer-events-none">
          ELEXADENT
       </div>

       <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
             
             {/* Left Column: Why Us Text */}
             <div className="text-center lg:text-left">
                <div className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full font-black uppercase text-[10px] sm:text-xs tracking-widest mb-6">
                   Legacy in Dentistry
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-slate-950 mb-6 lg:mb-10 leading-[1.1] tracking-tighter">
                   The High Standards <br />
                   <span className="text-blue-600 italic">Dentists Trust.</span>
                </h2>
                <div className="space-y-6 lg:space-y-8 max-w-xl mx-auto lg:mx-0">
                   <p className="text-lg lg:text-xl text-slate-700 leading-relaxed font-medium">
                      Since 2009, Elexadent has been committed to equipping dental practices with state-of-the-art technology and reliable service. 
                   </p>
                   <p className="text-base lg:text-xl text-slate-600 leading-relaxed">
                      Our mission is to enhance the efficiency of dental professionals, enabling exceptional patient care through high-performance equipment and technical mastery.
                   </p>
                </div>
                
                <div className="mt-8 lg:mt-12 flex items-center justify-center lg:justify-start gap-6">
                   <a href="#" className="inline-flex items-center gap-2 text-blue-600 font-black text-lg group">
                      Learn About Our Story
                      <ChevronRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                   </a>
                </div>
             </div>

             {/* Right Column: Benefits Grid */}
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
                {benefits.map((b, i) => (
                   <div key={i} className="group p-8 lg:p-10 bg-white rounded-[2rem] lg:rounded-[3rem] shadow-lg lg:shadow-xl shadow-slate-200 border border-slate-50 transition-all hover:bg-blue-600 hover:-translate-y-2 duration-500">
                      <div className="mb-6 bg-blue-50 w-12 h-12 lg:w-16 lg:h-16 rounded-2xl lg:rounded-3xl flex items-center justify-center transition-colors group-hover:bg-white/20 group-hover:text-white">
                         <div className="scale-75 lg:scale-100">{b.icon}</div>
                      </div>
                      <h3 className="text-xl lg:text-2xl font-black text-slate-900 mb-2 lg:mb-4 transition-colors group-hover:text-white">
                         {b.title}
                      </h3>
                      <p className="text-sm lg:text-base text-slate-500 font-medium leading-relaxed transition-colors group-hover:text-blue-50">
                         {b.desc}
                      </p>
                   </div>
                ))}
             </div>

          </div>
       </div>
    </section>
  );
}
