
import React from 'react';
import Header from './components/Header';
import AIChat from './components/AIChat';
import { SERVICES, getIcon } from './constants';
import { ChevronRight, ArrowRight, CheckCircle2, MapPin, Phone, Mail, Instagram, Facebook, Twitter, Globe } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-indigo-50 -z-10 rounded-l-[100px] hidden lg:block"></div>
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-600"></span>
              </span>
              <span>Next-Gen Printing Solutions</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-slate-900 tracking-tight">
              Precision Printing for the <span className="text-indigo-600 underline decoration-indigo-200 underline-offset-8">Digital Age</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
              Digital Globe combines cutting-edge technology with artisanal precision to deliver unparalleled printing services for your business and personal needs.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all flex items-center justify-center space-x-2">
                <span>Start Your Project</span>
                <ChevronRight size={20} />
              </button>
              <button className="bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all text-center">
                View Portfolio
              </button>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">5k+</div>
                <div className="text-sm text-slate-500">Clients</div>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">12k+</div>
                <div className="text-sm text-slate-500">Orders</div>
              </div>
              <div className="w-px h-8 bg-slate-200"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">4.9/5</div>
                <div className="text-sm text-slate-500">Rating</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl"></div>
            <div className="grid grid-cols-2 gap-4">
              <img src="https://picsum.photos/seed/print1/600/800" className="rounded-2xl shadow-2xl transform lg:-translate-y-8 hover:scale-105 transition-transform duration-500" alt="Print preview 1" />
              <img src="https://picsum.photos/seed/print2/600/800" className="rounded-2xl shadow-2xl transform lg:translate-y-8 hover:scale-105 transition-transform duration-500" alt="Print preview 2" />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900">Comprehensive Printing Ecosystem</h2>
            <p className="text-lg text-slate-500">
              From individual stickers to enterprise-scale offset production, we provide tailored solutions for every requirement.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="group relative bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-500 border border-transparent hover:border-indigo-100">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3
                  ${service.color === 'blue' ? 'bg-blue-600 shadow-blue-200' : 
                    service.color === 'purple' ? 'bg-purple-600 shadow-purple-200' : 
                    service.color === 'orange' ? 'bg-orange-500 shadow-orange-200' : 
                    'bg-teal-600 shadow-teal-200'}`}>
                  {getIcon(service.icon, 28)}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900">{service.title}</h3>
                <p className="text-slate-500 mb-6 text-sm leading-relaxed">{service.description}</p>
                <ul className="space-y-2 mb-8">
                  {service.items.map(item => (
                    <li key={item.id} className="flex items-center space-x-2 text-sm text-slate-600">
                      <CheckCircle2 size={16} className="text-indigo-500" />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
                <a href={`#${service.id}`} className="inline-flex items-center text-indigo-600 font-bold text-sm group-hover:translate-x-2 transition-transform">
                  <span>Explore items</span>
                  <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Grids */}
      {SERVICES.map((category, idx) => (
        <section key={category.id} id={category.id} className={`py-24 ${idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}`}>
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-2">{category.title} Gallery</h2>
                <p className="text-slate-500">Premium examples of our {category.title.toLowerCase()} capabilities.</p>
              </div>
              <button className="text-indigo-600 font-semibold border-b-2 border-indigo-600 pb-1">Request Samples</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.items.map((item) => (
                <div key={item.id} className="group overflow-hidden rounded-3xl bg-white shadow-lg border border-gray-100 hover:shadow-2xl transition-all">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                      <p className="text-white text-sm">{item.description}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-slate-900 mb-1">{item.name}</h4>
                    <div className="flex items-center justify-between mt-4">
                      <span className="text-indigo-600 font-bold">From $0.49/ea</span>
                      <button className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-600 transition-colors">Configure</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Trust Section */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">Ready to elevate your <span className="text-indigo-400">Brand Identity?</span></h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Whether it's a hundred business cards or ten thousand event brochures, our team ensures every ink drop is perfect. Join thousands of satisfied clients today.
              </p>
              <div className="space-y-4">
                {[
                  "Eco-friendly inks and sustainable paper options",
                  "Global shipping and logistics support",
                  "Expert design consultation available",
                  "Rapid turnaround for urgent projects"
                ].map((feature, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center">
                      <CheckCircle2 size={16} className="text-indigo-400" />
                    </div>
                    <span className="text-slate-300">{feature}</span>
                  </div>
                ))}
              </div>
              <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-xl shadow-indigo-900/40">
                Book a Consultation
              </button>
            </div>
            <div className="bg-white/5 border border-white/10 p-10 rounded-3xl backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-8">Quick Quote Request</h3>
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Printing Service</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none">
                    <option className="bg-slate-900">Digital Printing</option>
                    <option className="bg-slate-900">Sublimation</option>
                    <option className="bg-slate-900">Offset Printing</option>
                    <option className="bg-slate-900">Laser Precision</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-400">Message</label>
                  <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"></textarea>
                </div>
                <button type="button" className="w-full bg-white text-slate-900 py-4 rounded-xl font-bold hover:bg-slate-100 transition-all">
                  Send Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white pt-20 pb-10 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                {/* Fixed: Globe icon import added to lucide-react list above */}
                <Globe size={28} className="text-indigo-600" />
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                  DIGITAL<span className="text-indigo-600">GLOBE</span>
                </span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Your global partner in premium printing solutions. From concept to reality, we bring your vision to life with precision and speed.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-gray-100 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all"><Instagram size={20} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all"><Facebook size={20} /></a>
                <a href="#" className="p-2 bg-gray-100 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 transition-all"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Services</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#digital" className="hover:text-indigo-600 transition-colors">Digital Printing</a></li>
                <li><a href="#sublimation" className="hover:text-indigo-600 transition-colors">Sublimation Transfers</a></li>
                <li><a href="#offset" className="hover:text-indigo-600 transition-colors">Offset Production</a></li>
                <li><a href="#laser" className="hover:text-indigo-600 transition-colors">Laser Precision</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-indigo-600 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Testimonials</a></li>
                <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Support</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li className="flex items-start space-x-3">
                  <MapPin size={18} className="text-indigo-600 mt-0.5" />
                  <span>123 Print Street, Creative District, NY 10001</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={18} className="text-indigo-600" />
                  <span>+1 (555) 000-GLOBE</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail size={18} className="text-indigo-600" />
                  <span>hello@digitalglobe.com</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-slate-400 space-y-4 md:space-y-0">
            <p>© 2024 Digital Globe. All rights reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600 transition-colors">Cookie Settings</a>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Assistant */}
      <AIChat />
    </div>
  );
};

export default App;
