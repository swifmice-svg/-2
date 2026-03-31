import { motion } from "motion/react";
import { 
  Factory, 
  ArrowRight, 
  Verified, 
  Microscope, 
  Zap, 
  Ruler, 
  Settings2, 
  Languages, 
  Share, 
  Mail, 
  Menu, 
  X 
} from "lucide-react";
import React, { useState, ReactNode } from "react";

const NavLink = ({ href, children, active = false }: { href: string, children: ReactNode, active?: boolean }) => (
  <a 
    href={href} 
    className={`font-headline tracking-tight font-bold uppercase text-sm transition-colors duration-200 ${
      active ? "text-primary border-b-2 border-tertiary pb-1" : "text-slate-600 hover:text-primary"
    }`}
  >
    {children}
  </a>
);

const FeatureItem = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="flex gap-6 items-start">
    <div className="bg-blue-100 p-4 rounded-sm">
      <Icon className="text-primary w-6 h-6" />
    </div>
    <div>
      <h4 className="font-bold uppercase tracking-tight text-on-surface text-lg">{title}</h4>
      <p className="text-slate-600 mt-2 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-[#e6f6ff]/80 backdrop-blur-md border-b border-blue-100">
        <nav className="flex justify-between items-center px-6 md:px-12 py-5 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2">
            <Factory className="text-primary w-7 h-7" />
            <span className="text-xl font-black tracking-tighter text-primary font-headline uppercase">PRECISION ALUM</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="#" active>HOME</NavLink>
            <NavLink href="#">PRODUCTS</NavLink>
            <NavLink href="#">CAPABILITIES</NavLink>
            <NavLink href="#">ABOUT</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block bg-primary text-white px-6 py-2.5 text-sm font-bold tracking-widest uppercase hover:brightness-110 active:scale-95 transition-all duration-150 rounded-sm">
              GET A QUOTE
            </button>
            <button 
              className="md:hidden text-primary"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-blue-100 p-6 flex flex-col gap-4"
          >
            <a href="#" className="font-bold text-primary">HOME</a>
            <a href="#" className="font-bold text-slate-600">PRODUCTS</a>
            <a href="#" className="font-bold text-slate-600">CAPABILITIES</a>
            <a href="#" className="font-bold text-slate-600">ABOUT</a>
            <button className="bg-primary text-white px-6 py-3 font-bold uppercase tracking-widest text-sm">GET A QUOTE</button>
          </motion.div>
        )}
      </header>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center px-6 md:px-12 py-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover opacity-20 grayscale" 
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1920" 
              alt="Industrial aluminum background"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent"></div>
          </div>

          <div className="relative z-10 max-w-4xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <span className="h-[2px] w-12 bg-tertiary"></span>
              <span className="text-tertiary font-bold tracking-[0.2em] uppercase text-xs">Industry Leader in Customization</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-8xl font-headline font-extrabold tracking-tighter text-on-surface leading-[0.9] mb-8 uppercase"
            >
              Precision <br/>
              <span className="text-primary">Aluminum</span> <br/>
              Solutions
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-slate-600 max-w-xl text-lg mb-10 leading-relaxed"
            >
              Engineering excellence through advanced material customization. We provide aerospace-grade precision for architectural, automotive, and industrial applications.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <button className="bg-primary text-white px-10 py-4 font-bold tracking-widest uppercase rounded-sm hover:shadow-xl transition-all">
                Request Quote
              </button>
              <button className="bg-blue-100 text-primary px-10 py-4 font-bold tracking-widest uppercase rounded-sm hover:bg-blue-200 transition-all">
                View Catalog
              </button>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="absolute bottom-12 right-12 hidden xl:flex flex-col gap-8 bg-white/80 backdrop-blur p-8 border-l-4 border-tertiary shadow-lg">
            <div>
              <span className="block text-4xl font-headline font-black text-primary">20+</span>
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-slate-500">Years Experience</span>
            </div>
            <div>
              <span className="block text-4xl font-headline font-black text-primary">10,000+</span>
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-slate-500">Projects Delivered</span>
            </div>
            <div>
              <span className="block text-4xl font-headline font-black text-primary">ISO 9001</span>
              <span className="text-[0.65rem] font-bold uppercase tracking-widest text-slate-500">Quality Certified</span>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="px-6 md:px-12 py-24 bg-slate-100">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div>
                <h2 className="text-4xl font-headline font-black tracking-tight uppercase text-on-surface mb-4">Featured Products</h2>
                <p className="text-slate-600 max-w-md">Our specialized aluminum finishing processes ensure structural integrity and aesthetic perfection.</p>
              </div>
              <a className="text-primary font-bold flex items-center gap-2 group" href="#">
                EXPLORE ALL CATEGORIES
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Perforated Sheets */}
              <div className="md:col-span-8 group relative h-[400px] overflow-hidden bg-white rounded-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 opacity-80" 
                  src="https://images.unsplash.com/photo-1533035353720-f1c6a75cd8ab?auto=format&fit=crop&q=80&w=1200" 
                  alt="Perforated aluminum"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-10">
                  <span className="text-orange-200 text-xs font-bold tracking-[0.3em] uppercase mb-2 block">Series 5000</span>
                  <h3 className="text-3xl font-headline font-extrabold text-white uppercase tracking-tighter">Perforated Sheets</h3>
                  <p className="text-blue-100/80 max-w-sm mt-4 text-sm">High-precision patterns for architectural cladding and acoustic insulation.</p>
                </div>
              </div>

              {/* Coated Sheets */}
              <div className="md:col-span-4 group relative h-[400px] overflow-hidden bg-white rounded-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 opacity-80" 
                  src="https://images.unsplash.com/photo-1558444458-5cd05bc6296c?auto=format&fit=crop&q=80&w=800" 
                  alt="Coated aluminum"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-headline font-extrabold text-white uppercase tracking-tighter">Coated Sheets</h3>
                  <p className="text-slate-300 max-w-xs mt-3 text-sm">Industrial powder coating for extreme weather resistance.</p>
                </div>
              </div>

              {/* Embossed Sheets */}
              <div className="md:col-span-4 group relative h-[400px] overflow-hidden bg-white rounded-sm">
                <img 
                  className="absolute inset-0 w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105 opacity-80" 
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800" 
                  alt="Embossed aluminum"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8">
                  <h3 className="text-2xl font-headline font-extrabold text-white uppercase tracking-tighter">Embossed Sheets</h3>
                  <p className="text-blue-100/80 max-w-xs mt-3 text-sm">Anti-slip textures and decorative stucco patterns.</p>
                </div>
              </div>

              {/* Custom Fabrication */}
              <div className="md:col-span-8 group relative h-[400px] overflow-hidden bg-blue-50 rounded-sm">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-12">
                    <Ruler className="text-primary w-12 h-12 mx-auto mb-4" />
                    <h3 className="text-3xl font-headline font-extrabold text-on-surface uppercase tracking-tighter">Custom Fabrication</h3>
                    <p className="text-slate-600 max-w-md mx-auto mt-4">Upload your CAD files for bespoke cutting, folding, and finishing to +/- 0.05mm tolerances.</p>
                    <button className="mt-8 border-b-2 border-tertiary text-on-surface font-bold tracking-widest text-sm uppercase pb-1 hover:text-primary hover:border-primary transition-colors">
                      Start Configuration
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Engineered for Reliability */}
        <section className="px-6 md:px-12 py-24 bg-white">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 opacity-50 z-0"></div>
              <img 
                className="relative z-10 w-full rounded-sm grayscale shadow-2xl" 
                src="https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=1200" 
                alt="CNC Machine"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-tertiary text-white p-6 font-headline font-bold z-20 shadow-xl">
                PRECISION <br/> TOLERANCE <br/> +/- 0.05MM
              </div>
            </div>
            <div>
              <h2 className="text-4xl font-headline font-black uppercase mb-8 leading-tight">
                Engineered for <span className="text-primary">Reliability</span>
              </h2>
              <div className="space-y-8">
                <FeatureItem 
                  icon={Verified} 
                  title="Material Integrity" 
                  description="Every sheet undergoes ultrasonic testing to ensure zero structural defects before customization."
                />
                <FeatureItem 
                  icon={Microscope} 
                  title="Advanced Finishing" 
                  description="Proprietary chemical anodizing processes that exceed aerospace standards for corrosion resistance."
                />
                <FeatureItem 
                  icon={Zap} 
                  title="Rapid Prototyping" 
                  description="Receive material samples and technical drawings within 48 hours of your initial request."
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 md:px-12 py-24">
          <div className="max-w-[1440px] mx-auto bg-slate-900 p-12 md:p-20 text-center relative overflow-hidden rounded-sm">
            <div className="absolute top-0 right-0 opacity-10">
              <Settings2 className="text-white w-64 h-64" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-headline font-black text-white uppercase mb-6">Ready for production?</h2>
              <p className="text-slate-400 max-w-2xl mx-auto mb-12 text-lg">Connect with our engineering team today to discuss your project requirements and receive a detailed technical quote.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <button className="bg-tertiary text-white px-12 py-5 font-bold tracking-widest uppercase hover:brightness-110 transition-all rounded-sm">
                  Submit RFQ
                </button>
                <button className="border-2 border-white text-white px-12 py-5 font-bold tracking-widest uppercase hover:bg-white hover:text-slate-900 transition-all rounded-sm">
                  Download Specs
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-blue-50 border-t border-blue-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-6 md:px-12 py-16 max-w-[1440px] mx-auto">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <Factory className="text-primary w-6 h-6" />
              <span className="text-lg font-bold text-on-surface uppercase font-headline">PRECISION ALUM</span>
            </div>
            <p className="text-slate-600 text-sm">Leading the industry in precision-engineered aluminum customization since 2004.</p>
            <div className="flex gap-4">
              <Languages className="text-primary w-5 h-5 cursor-pointer hover:text-tertiary transition-colors" />
              <Share className="text-primary w-5 h-5 cursor-pointer hover:text-tertiary transition-colors" />
              <Mail className="text-primary w-5 h-5 cursor-pointer hover:text-tertiary transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-on-surface font-bold uppercase mb-6 tracking-wider text-sm">Products</h4>
            <ul className="flex flex-col gap-3">
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Embossed Sheets</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Perforated Sheets</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Coated Solutions</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Custom Parts</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-on-surface font-bold uppercase mb-6 tracking-wider text-sm">Company</h4>
            <ul className="flex flex-col gap-3">
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">About Us</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Our Process</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Careers</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-on-surface font-bold uppercase mb-6 tracking-wider text-sm">Legal</h4>
            <ul className="flex flex-col gap-3">
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Privacy Policy</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Terms of Service</a></li>
              <li><a className="text-slate-600 text-sm hover:text-primary transition-all" href="#">Certifications</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-8 border-t border-blue-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-slate-500 text-xs tracking-wide uppercase">© 2024 Precision Aluminum Customization. All Rights Reserved. ISO 9001 Certified.</span>
          <span className="text-primary font-bold text-xs tracking-[0.2em] uppercase">Built for Performance</span>
        </div>
      </footer>
    </div>
  );
}
