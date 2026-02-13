import React from 'react';
import { ChevronRight, Award, TrendingUp, Users, ShieldCheck, Zap } from 'lucide-react';

interface Props {
  onStart: () => void;
}

export const LandingPage: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="flex flex-col w-full animate-fade-in">
      {/* Hero Section */}
      <section className="bg-decathlon-blue text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-20 md:py-32 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block bg-decathlon-yellow text-decathlon-blue font-bold px-3 py-1 mb-6 text-sm uppercase tracking-wider transform -skew-x-12">
              <span className="block transform skew-x-12">#1 Startup Coach</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-condensed font-bold uppercase italic leading-none mb-6">
              Train Your Idea <br />
              <span className="text-decathlon-yellow">To Win The Market</span>
            </h1>
            <p className="text-lg md:text-2xl mb-10 font-light text-gray-100 max-w-2xl">
              Don't sprint blind. Use our AI-powered analyzer to test your startup's fitness before you enter the race.
            </p>
            <button 
              onClick={onStart}
              className="group bg-decathlon-yellow text-decathlon-blue font-bold text-xl px-8 py-4 rounded-sm hover:bg-white hover:text-decathlon-blue transition-all duration-300 flex items-center shadow-lg transform hover:-translate-y-1"
            >
              Start Analysis
              <ChevronRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
        {/* Slanted Bottom Border */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-white transform -skew-y-2 origin-bottom-right translate-y-8"></div>
      </section>

      {/* Definition / Who We Are */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
             <h2 className="text-4xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-6">
               Sporting Goods for <br/> Your Business Mind
             </h2>
             <div className="w-20 h-2 bg-decathlon-yellow mb-6"></div>
             <p className="text-gray-600 text-lg leading-relaxed mb-6">
               Just as Decathlon makes sports accessible to the many, <strong>StartupFit</strong> makes high-level business intelligence accessible to every entrepreneur.
             </p>
             <p className="text-gray-600 text-lg leading-relaxed">
               We believe every idea deserves a fair start. Our "Definition" is simple: We are your digital coach, providing the metrics, equipment (tools), and strategy you need to cross the finish line first.
             </p>
          </div>
          <div className="relative">
             <div className="bg-gray-100 rounded-lg p-8 transform rotate-2 hover:rotate-0 transition-transform duration-500 shadow-card-hover">
                <div className="flex items-center space-x-4 mb-4">
                   <div className="bg-decathlon-blue p-3 rounded-full text-white">
                      <Award className="w-8 h-8" />
                   </div>
                   <div>
                      <h4 className="font-bold text-xl uppercase text-decathlon-text">Official Partner</h4>
                      <p className="text-sm text-gray-500">of your success story</p>
                   </div>
                </div>
                <p className="italic text-gray-500 text-lg">"The most essential gear for any founder starting their journey."</p>
             </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-4">
              Why Choose StartupFit?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide the competitive advantage you need in a crowded market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-sm shadow-card hover:shadow-card-hover transition-shadow group border-b-4 border-transparent hover:border-decathlon-blue">
               <div className="mb-6 text-decathlon-blue group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-12 h-12" />
               </div>
               <h3 className="text-xl font-bold uppercase mb-3 group-hover:text-decathlon-blue transition-colors">Instant Velocity</h3>
               <p className="text-gray-600">Get comprehensive feedback in seconds, not weeks. Move fast and break things with confidence.</p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-card hover:shadow-card-hover transition-shadow group border-b-4 border-transparent hover:border-decathlon-blue">
               <div className="mb-6 text-decathlon-blue group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-12 h-12" />
               </div>
               <h3 className="text-xl font-bold uppercase mb-3 group-hover:text-decathlon-blue transition-colors">Data-Driven Training</h3>
               <p className="text-gray-600">Our AI acts as a world-class coach, analyzing market trends to optimize your performance.</p>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-card hover:shadow-card-hover transition-shadow group border-b-4 border-transparent hover:border-decathlon-blue">
               <div className="mb-6 text-decathlon-blue group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="w-12 h-12" />
               </div>
               <h3 className="text-xl font-bold uppercase mb-3 group-hover:text-decathlon-blue transition-colors">Risk Protection</h3>
               <p className="text-gray-600">Identify hurdles before you jump. We highlight weaknesses so you can fortify them early.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients / Trusted By */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
           <h3 className="text-center font-bold text-gray-400 uppercase tracking-widest mb-10">Trusted by Teams & Founders from</h3>
           <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Placeholder Logos for effect */}
              <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 bg-decathlon-blue rounded-full"></div>
                 <span className="font-bold text-xl text-decathlon-text">TechSprint</span>
              </div>
              <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 bg-decathlon-yellow rounded-sm"></div>
                 <span className="font-bold text-xl text-decathlon-text">IdeaLab</span>
              </div>
              <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 border-4 border-decathlon-blue rounded-full"></div>
                 <span className="font-bold text-xl text-decathlon-text">VentureFlow</span>
              </div>
              <div className="flex items-center space-x-2">
                 <div className="w-8 h-8 bg-black rounded-tl-lg rounded-br-lg"></div>
                 <span className="font-bold text-xl text-decathlon-text">NorthStar</span>
              </div>
           </div>
        </div>
      </section>
      
      {/* Bottom CTA */}
       <section className="py-20 bg-decathlon-blue text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
             <h2 className="text-3xl md:text-5xl font-condensed font-bold uppercase italic mb-8">
               Ready to break your record?
             </h2>
             <button 
              onClick={onStart}
              className="bg-decathlon-yellow text-decathlon-blue font-bold text-xl px-12 py-4 rounded-sm hover:bg-white hover:text-decathlon-blue transition-colors shadow-lg"
            >
              Analyze Your Startup Now
            </button>
          </div>
       </section>
    </div>
  );
};