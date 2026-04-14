import React from 'react';
import { NavigationV2 } from './variant-2/NavigationV2';
import { HeroV2 } from './variant-2/HeroV2';
import { ProductsV2 } from './variant-2/ProductsV2';
import { BenefitsV2 } from './variant-2/BenefitsV2';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const FooterV2 = () => (
  <footer className="bg-slate-950 text-white py-16 lg:py-24 px-6 lg:px-12 border-t border-slate-900 rounded-t-[3rem] lg:rounded-t-[5rem]">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-20 mb-16 lg:mb-20">
        <div className="col-span-1 md:col-span-2">
          <img 
            src="https://elexadent.com/wp-content/uploads/denta-logo-1.png" 
            alt="Elexadent" 
            className="h-10 lg:h-12 w-auto mb-6 lg:mb-8 brightness-0 invert" 
          />
          <p className="text-lg lg:text-xl text-slate-400 font-medium max-w-lg mb-8 lg:mb-12">
            Equipping dentistry with the highest quality systems and parts since 2009. We are your partner in excellence and care.
          </p>
          <div className="flex items-center gap-4 lg:gap-6">
            {[Facebook, Twitter, Instagram].map((Icon, idx) => (
              <a key={idx} href="#" className="w-12 h-12 lg:w-14 lg:h-14 rounded-full border border-slate-800 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all text-slate-400 hover:text-white group">
                <Icon className="w-5 h-5 lg:w-6 lg:h-6 transition-transform group-hover:scale-110" />
              </a>
            ))}
          </div>
        </div>
        
        <div className="space-y-6 lg:space-y-8">
           <h4 className="text-lg lg:text-xl font-black uppercase tracking-widest text-blue-500">Contact Us</h4>
           <div className="space-y-4 lg:space-y-6">
              <div className="flex items-start gap-4 group">
                 <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <Phone className="w-4 h-4 lg:w-5 lg:h-5 text-blue-400 group-hover:text-white" />
                 </div>
                 <div>
                    <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Direct Line</div>
                    <a href="tel:02030026651" className="text-base lg:text-lg font-bold hover:text-blue-400 transition-colors">0203 002 6651</a>
                 </div>
              </div>
              <div className="flex items-start gap-4 group">
                 <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                    <Mail className="w-4 h-4 lg:w-5 lg:h-5 text-blue-400 group-hover:text-white" />
                 </div>
                 <div>
                    <div className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Email Support</div>
                    <a href="mailto:info@elexadent.com" className="text-base lg:text-lg font-bold hover:text-blue-400 transition-colors">info@elexadent.com</a>
                 </div>
              </div>
           </div>
        </div>

        <div className="space-y-6 lg:space-y-8">
           <h4 className="text-lg lg:text-xl font-black uppercase tracking-widest text-blue-500">Head Office</h4>
           <div className="flex items-start gap-4 group">
              <div className="w-10 h-10 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                 <MapPin className="w-4 h-4 lg:w-5 lg:h-5 text-blue-400 group-hover:text-white" />
              </div>
              <div className="text-base lg:text-lg text-slate-400 leading-relaxed font-medium">
                 124 City Road London, <br />
                 EC1V 2NX <br />
                 England - UK
              </div>
           </div>
        </div>
      </div>
      
      <div className="pt-8 lg:pt-10 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
        <p className="text-sm lg:text-base text-slate-500 font-medium">© 2009 - 2025 Elexadent Ltd. All rights reserved.</p>
        <div className="flex items-center gap-6 lg:gap-8">
           <a href="#" className="text-sm lg:text-base text-slate-500 hover:text-blue-400 font-medium transition-colors">Terms</a>
           <a href="#" className="text-sm lg:text-base text-slate-500 hover:text-blue-400 font-medium transition-colors">Privacy</a>
           <a href="#" className="text-sm lg:text-base text-slate-500 hover:text-blue-400 font-medium transition-colors">Cookies</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function VariantTwoPage() {
  return (
    <div className="min-h-screen bg-white">
      <NavigationV2 />
      <main>
        <HeroV2 />
        <ProductsV2 />
        <BenefitsV2 />
        
        {/* Quick CTA section for Variant 2 */}
        <section className="py-16 lg:py-24 px-6 lg:px-12 bg-white">
           <div className="max-w-7xl mx-auto">
              <div className="bg-blue-600 rounded-[2.5rem] lg:rounded-[4rem] p-8 lg:p-24 relative overflow-hidden shadow-2xl shadow-blue-500/20">
                 {/* Decorative background circle */}
                 <div className="hidden sm:block absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                 <div className="hidden sm:block absolute bottom-0 left-0 w-[200px] h-[200px] bg-blue-400 opacity-20 rounded-full -translate-x-1/2 translate-y-1/2"></div>

                 <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 text-center lg:text-left">
                    <div className="max-w-2xl">
                       <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white leading-tight mb-4 lg:mb-8">
                          Ready to Upgrade <br className="hidden sm:block" />
                          Your Clinic's Standards?
                       </h2>
                       <p className="text-lg lg:text-2xl text-blue-100 font-medium leading-relaxed">
                          Talk to our experts today for a custom quotation on the world's most advanced dental equipment.
                       </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 w-full lg:w-auto">
                       <button className="w-full sm:w-auto px-8 lg:px-12 py-5 lg:py-8 bg-white text-blue-600 rounded-full font-black text-lg lg:text-xl shadow-xl hover:scale-105 transition-all">
                          Get a Quote Now
                       </button>
                       <button className="w-full sm:w-auto px-8 lg:px-12 py-5 lg:py-8 bg-blue-700 text-white border border-blue-400 rounded-full font-black text-lg lg:text-xl hover:bg-blue-800 transition-all">
                          Contact Specialist
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </section>
      </main>
      <FooterV2 />
    </div>
  );
}
