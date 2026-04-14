import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';
import heroImg from '../../assets/variant-2/hero.png';

export function HeroV2() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-50">
      {/* Background with abstract shapes */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-blue-50/50 -translate-x-1/4 -skew-x-12 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-blue-100/30 -translate-y-1/2 blur-3xl rounded-full transform rotate-45"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 lg:pt-0 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Content Left */}
          <div className="flex-1 text-center lg:text-left animate-in slide-in-from-left duration-1000 fill-mode-both">
            <div className="inline-flex items-center gap-2 bg-blue-100/80 backdrop-blur-sm text-blue-700 px-5 py-2.5 rounded-full text-sm font-black tracking-widest uppercase mb-8 border border-blue-200 shadow-sm animate-bounce-subtle">
              <Sparkles className="w-4 h-4" />
              <span>Premium Dental Excellence Since 2009</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-black text-slate-950 leading-[1.1] tracking-tight mb-6 lg:mb-8">
              Equipping <span className="text-blue-600 block sm:inline-block relative">
                Dentistry
                <span className="absolute bottom-2 lg:bottom-4 left-0 w-full h-2 lg:h-4 bg-blue-400/20 -z-10 rotate-1"></span>
              </span> <br /> 
              <span className="text-slate-900/30">Enhancing Smiles.</span>
            </h1>
            
            <p className="text-lg md:text-xl lg:text-2xl text-slate-600 font-medium max-w-2xl mb-8 lg:mb-12 leading-relaxed">
              Discover <span className="text-blue-600 font-bold">next-generation</span> dental equipment, implants, and precision technology tailored to the high standards of your practice.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-6 justify-center lg:justify-start">
              <Button 
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 lg:px-10 py-5 lg:py-8 text-base lg:text-lg font-black shadow-xl hover:scale-105 transition-all group"
              >
                Explore the Collection
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button 
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-900 border-2 border-slate-100 rounded-full px-8 lg:px-10 py-5 lg:py-8 text-base lg:text-lg font-bold shadow-lg transition-colors"
                variant="outline"
              >
                Book a Demo
              </Button>
            </div>
            
            <div className="mt-16 flex items-center gap-8 justify-center lg:justify-start divide-x divide-slate-200">
              <div className="flex -space-x-3 pr-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-white bg-slate-200 overflow-hidden ring-4 ring-slate-50/50">
                    <img src={`https://i.pravatar.cc/150?u=${i+100}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="pl-8 text-left">
                <div className="flex items-center text-amber-400 font-bold">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s}>★</span>
                  ))}
                  <span className="ml-2 text-slate-900">4.9/5</span>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Trusted by 2,000+ UK Dentists</p>
              </div>
            </div>
          </div>

          {/* Model/Image Right */}
          <div className="flex-1 relative animate-in zoom-in duration-1000 delay-300 fill-mode-both w-full max-w-2xl mx-auto">
            <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full translate-y-1/4 scale-75 -z-10"></div>
            <div className="relative bg-white/40 p-4 sm:p-10 rounded-[2.5rem] lg:rounded-[4rem] border-4 border-white shadow-2xl backdrop-blur-xl">
               <img 
                 src={heroImg} 
                 alt="High-tech Dental Equipment" 
                 className="relative w-full h-auto rounded-[2rem] lg:rounded-[3rem] object-cover scale-100 sm:scale-110 drop-shadow-[-30px_30px_50px_rgba(0,0,0,0.15)] transform sm:-rotate-3 hover:rotate-0 transition-transform duration-700"
               />
               
               {/* Floating elements - hidden on small mobile */}
               <div className="absolute top-0 right-0 p-4 sm:p-8 pt-6 sm:pt-10 -mr-6 sm:-mr-12 animate-float scale-75 sm:scale-100">
                  <div className="bg-white p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl shadow-blue-900/5 border border-blue-50">
                    <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-blue-500 mb-2 sm:mb-3" />
                    <div className="font-black text-slate-950 text-base sm:text-xl leading-none">15 Year</div>
                    <div className="text-slate-500 text-[10px] uppercase font-bold tracking-widest mt-1">Heritage</div>
                  </div>
               </div>

               <div className="absolute bottom-0 left-0 p-4 sm:p-8 -ml-6 sm:-ml-12 animate-float-delayed scale-75 sm:scale-100">
                  <div className="bg-blue-600 p-4 sm:p-6 rounded-2xl sm:rounded-3xl shadow-xl shadow-blue-500/40 border border-blue-400">
                    <div className="font-black text-white text-xl sm:text-3xl leading-none">NextGen</div>
                    <div className="text-blue-100 text-[10px] uppercase font-bold tracking-widest mt-1">Implant Systems</div>
                  </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
