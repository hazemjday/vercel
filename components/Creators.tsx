import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Creators: React.FC = () => {
  return (
    <section className="bg-white py-16 border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
           <h2 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-4">
             Meet The Squad
           </h2>
           <p className="text-gray-600 max-w-2xl mx-auto text-lg">
             The dedicated team of engineers and designers behind StartupFit.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
           {/* Creator 1 */}
           <div className="flex flex-col items-center text-center group">
              <div className="w-40 h-40 mb-6 relative">
                  <div className="absolute inset-0 bg-decathlon-blue rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 transform scale-110"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                    alt="Hazem Jday" 
                    className="w-full h-full object-cover rounded-full border-4 border-gray-100 shadow-xl group-hover:border-decathlon-blue transition-colors duration-300"
                  />
                  <div className="absolute bottom-2 right-2 bg-decathlon-blue text-white p-2 rounded-full shadow-lg">
                    <Github className="w-4 h-4" />
                  </div>
              </div>
              <h3 className="text-2xl font-bold uppercase text-decathlon-text mb-1 group-hover:text-decathlon-blue transition-colors">Hazem Jday</h3>
              <div className="text-decathlon-blue font-bold text-xs uppercase mb-4 tracking-widest bg-blue-50 px-3 py-1 rounded-full">Lead Developer</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 px-4">
                Full-stack engineer passionate about AI and scalable web architectures. Built the core engine of StartupFit to help founders succeed.
              </p>
              <div className="flex space-x-4">
                 <a href="https://www.linkedin.com/in/hazem-jday-80b72b18b/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-decathlon-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
                 <a href="#" className="text-gray-400 hover:text-decathlon-blue transition-colors"><Twitter className="w-5 h-5" /></a>
              </div>
           </div>

           {/* Creator 2 */}
           <div className="flex flex-col items-center text-center group">
              <div className="w-40 h-40 mb-6 relative">
                  <div className="absolute inset-0 bg-decathlon-yellow rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 transform scale-110"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                    alt="Sarra Ben" 
                    className="w-full h-full object-cover rounded-full border-4 border-gray-100 shadow-xl group-hover:border-decathlon-yellow transition-colors duration-300"
                  />
                  <div className="absolute bottom-2 right-2 bg-decathlon-yellow text-decathlon-blue p-2 rounded-full shadow-lg">
                    <Mail className="w-4 h-4" />
                  </div>
              </div>
              <h3 className="text-2xl font-bold uppercase text-decathlon-text mb-1 group-hover:text-decathlon-blue transition-colors">Sarra Ben</h3>
              <div className="text-decathlon-blue font-bold text-xs uppercase mb-4 tracking-widest bg-yellow-50 px-3 py-1 rounded-full">Product Designer</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 px-4">
                 UI/UX specialist focused on creating intuitive, accessible, and engaging digital experiences. Designed the "Sport" aesthetic.
              </p>
              <div className="flex space-x-4">
                 <a href="#" className="text-gray-400 hover:text-decathlon-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
                 <a href="#" className="text-gray-400 hover:text-decathlon-blue transition-colors"><Twitter className="w-5 h-5" /></a>
              </div>
           </div>

           {/* Creator 3 */}
           <div className="flex flex-col items-center text-center group">
              <div className="w-40 h-40 mb-6 relative">
                   <div className="absolute inset-0 bg-decathlon-blue rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 transform scale-110"></div>
                  <img 
                    src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                    alt="Amine K." 
                    className="w-full h-full object-cover rounded-full border-4 border-gray-100 shadow-xl group-hover:border-decathlon-blue transition-colors duration-300"
                  />
                  <div className="absolute bottom-2 right-2 bg-decathlon-blue text-white p-2 rounded-full shadow-lg">
                    <Github className="w-4 h-4" />
                  </div>
              </div>
              <h3 className="text-2xl font-bold uppercase text-decathlon-text mb-1 group-hover:text-decathlon-blue transition-colors">Amine K.</h3>
              <div className="text-decathlon-blue font-bold text-xs uppercase mb-4 tracking-widest bg-blue-50 px-3 py-1 rounded-full">AI Specialist</div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 px-4">
                 Data scientist expert in Large Language Models. Optimized the Gemini prompts to deliver realistic business insights.
              </p>
              <div className="flex space-x-4">
                 <a href="#" className="text-gray-400 hover:text-decathlon-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
                 <a href="#" className="text-gray-400 hover:text-decathlon-blue transition-colors"><Github className="w-5 h-5" /></a>
              </div>
           </div>

        </div>
      </div>
    </section>
  );
};