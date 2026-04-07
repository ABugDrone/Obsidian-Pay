import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  Layers, 
  Menu, 
  X,
  ChevronRight,
  Star,
  BarChart3,
  CreditCard,
  WifiOff,
  Users,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Clock,
  LayoutDashboard,
  Twitter,
  Linkedin,
  Instagram,
  Sun,
  Moon
} from "lucide-react";
import { useState, useEffect, FormEvent } from "react";

// --- Types ---
type View = 'home' | 'product' | 'pricing' | 'about' | 'contact' | 'waitlist';
type Theme = { isDark: boolean };

// Shorthand: pick dark or light class
const d = (isDark: boolean, dark: string, light: string) => isDark ? dark : light;

// --- Components ---

const Navbar = ({ currentView, setView, isDark, toggleTheme }: { currentView: View, setView: (v: View) => void, isDark: boolean, toggleTheme: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Features', view: 'product' as View },
    { label: 'Solutions', view: 'home' as View },
    { label: 'Pricing', view: 'pricing' as View },
    { label: 'Company', view: 'about' as View },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b ${d(isDark, 'bg-zinc-950/80 border-white/5', 'bg-white/80 border-zinc-200')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => { setView('home'); setIsOpen(false); }}
          >
            <img src="/assets/logo (2).png" alt="Obsidian Pay" className="h-10 w-auto" />
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-10">
              {navLinks.map((link) => (
                <button 
                  key={link.label}
                  onClick={() => setView(link.view)}
                  className={`transition-all text-sm font-medium relative py-2 ${currentView === link.view ? 'text-orange-500' : d(isDark, 'text-zinc-400 hover:text-white', 'text-zinc-500 hover:text-zinc-900')}`}
                >
                  {link.label}
                  {currentView === link.view && (
                    <motion.div 
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${d(isDark, 'text-zinc-400 hover:text-white hover:bg-white/10', 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100')}`}
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button className={`text-sm font-medium transition-colors ${d(isDark, 'text-zinc-400 hover:text-white', 'text-zinc-500 hover:text-zinc-900')}`}>Login</button>
            <button 
              onClick={() => setView('waitlist')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20"
            >
              Get Started
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${d(isDark, 'text-zinc-400 hover:text-white', 'text-zinc-500 hover:text-zinc-900')}`}
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 ${d(isDark, 'text-zinc-400 hover:text-white', 'text-zinc-500 hover:text-zinc-900')}`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-b px-4 pt-2 pb-6 space-y-1 overflow-hidden ${d(isDark, 'bg-zinc-900 border-zinc-800', 'bg-white border-zinc-200')}`}
          >
            {navLinks.map((link) => (
              <button 
                key={link.label}
                onClick={() => { setView(link.view); setIsOpen(false); }}
                className={`block w-full text-left px-3 py-2 font-medium hover:text-orange-500 ${d(isDark, 'text-zinc-300', 'text-zinc-600')}`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 px-3 space-y-3">
              <button className={`w-full font-medium py-2 ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Login</button>
              <button 
                onClick={() => { setView('waitlist'); setIsOpen(false); }}
                className="w-full bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setView, isDark }: { setView: (v: View) => void, isDark: boolean }) => (
  <footer className={`border-t pt-24 pb-12 ${d(isDark, 'bg-zinc-950 border-white/5', 'bg-zinc-50 border-zinc-200')}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => setView('home')}>
            <img src="/assets/logo (2).png" alt="Obsidian Pay" className="h-10 w-auto" />
          </div>
          <p className="text-zinc-500 text-lg leading-relaxed mb-8">
            The premier financial operating system for the next generation of African hospitality.
          </p>
          <div className="flex gap-6">
            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
              <a key={i} href="#" className="text-zinc-400 hover:text-orange-500 transition-colors">
                <Icon className="w-6 h-6" />
              </a>
            ))}
          </div>
        </div>
        {[
          { title: 'Product', items: ['POS Terminal', 'Payment Gateway', 'Inventory Sync', 'Waitlist Management'], view: 'product' as View },
          { title: 'Company', items: ['Our Vision', 'Careers', 'Press Kit', 'Contact Support'], view: 'about' as View },
        ].map((col) => (
          <div key={col.title}>
            <h4 className={`font-bold mb-8 uppercase tracking-widest text-xs ${d(isDark, 'text-white', 'text-zinc-900')}`}>{col.title}</h4>
            <ul className="space-y-4">
              {col.items.map((item) => (
                <li key={item}>
                  <button onClick={() => setView(col.view)} className={`text-lg transition-colors hover:text-orange-500 ${d(isDark, 'text-zinc-500', 'text-zinc-500')}`}>{item}</button>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4 className={`font-bold mb-8 uppercase tracking-widest text-xs ${d(isDark, 'text-white', 'text-zinc-900')}`}>Legal</h4>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service', 'Security', 'Status'].map((item) => (
              <li key={item}>
                <a href="#" className="text-zinc-500 hover:text-orange-500 transition-colors text-lg">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`pt-12 border-t flex flex-col md:flex-row justify-between items-center gap-6 ${d(isDark, 'border-white/5', 'border-zinc-200')}`}>
        <p className="text-zinc-400 text-sm">© 2024 Obsidian Architect Technologies. Built for the African Frontier.</p>
        <div className="flex gap-8">
          <button className={`text-sm transition-colors ${d(isDark, 'text-zinc-400 hover:text-white', 'text-zinc-400 hover:text-zinc-900')}`}>System Status</button>
          <button className={`text-sm transition-colors ${d(isDark, 'text-zinc-400 hover:text-white', 'text-zinc-400 hover:text-zinc-900')}`}>Privacy Preference</button>
        </div>
      </div>
    </div>
  </footer>
);

// --- Page Views ---

const DemoModal = ({ isOpen, onClose, isDark }: { isOpen: boolean, onClose: () => void, isDark: boolean }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-zinc-900/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`relative w-full max-w-xl border rounded-[3rem] p-8 md:p-12 shadow-2xl overflow-hidden ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-white border-zinc-200')}`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[100px]" />
            
            <button 
              onClick={onClose}
              className={`absolute top-8 right-8 transition-colors ${d(isDark, 'text-zinc-500 hover:text-white', 'text-zinc-400 hover:text-zinc-900')}`}
            >
              <X className="w-6 h-6" />
            </button>

            {submitted ? (
              <div className="text-center py-12 relative z-10">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-8"
                >
                  <CheckCircle2 className="w-10 h-10 text-orange-500" />
                </motion.div>
                <h3 className={`text-3xl font-display font-bold mb-4 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Demo Scheduled</h3>
                <p className={`text-lg font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>We've sent a calendar invitation to your email. See you then!</p>
                <button 
                  onClick={onClose}
                  className="mt-10 bg-orange-500 text-white px-8 py-3 rounded-full font-bold hover:bg-orange-600 transition-all"
                >
                  Close
                </button>
              </div>
            ) : (
              <div className="relative z-10">
                <h2 className={`text-3xl font-display font-bold mb-2 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Book a Private Demo</h2>
                <p className={`mb-8 font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Experience the power of Obsidian Pay firsthand.</p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Preferred Date</label>
                      <input required type="date" className={`w-full border rounded-xl px-4 py-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} />
                    </div>
                    <div className="space-y-2">
                      <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Preferred Time</label>
                      <input required type="time" className={`w-full border rounded-xl px-4 py-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Number of Attendees</label>
                    <select required className={`w-full border rounded-xl px-4 py-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all appearance-none ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`}
                    >
                      <option value="1-3">1-3 People</option>
                      <option value="4-10">4-10 People</option>
                      <option value="10+">10+ People</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Work Email</label>
                    <input required type="email" className={`w-full border rounded-xl px-4 py-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="alex@establishment.com" />
                  </div>

                  <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-orange-500/20 active:scale-[0.98]">
                    Confirm Booking
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const HomeView = ({ setView, onBookDemo, isDark }: { setView: (v: View) => void, onBookDemo: () => void, isDark: boolean }) => (
  <div className="pt-0">
    {/* Hero Section */}
    <section className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/assets/restaurant atmosphere.jpg" alt="Restaurant Interior" className="w-full h-full object-cover" />
        <div className={`absolute inset-0 backdrop-blur-[2px] ${d(isDark, 'bg-zinc-950/80', 'bg-white/30')}`} />
        <div className={`absolute inset-0 bg-gradient-to-r ${d(isDark, 'from-zinc-950 via-zinc-950/60 to-transparent', 'from-white/80 via-white/40 to-transparent')}`} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center px-3 py-1 rounded-sm bg-orange-500/10 border-l-2 border-orange-500 text-orange-500 text-[10px] font-bold tracking-[0.2em] uppercase mb-8">
              The Future of Hospitality
            </span>
            <h1 className={`text-6xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[1.1] ${d(isDark, 'text-white', 'text-zinc-900')}`}>
              The All-in-One POS & Payment Platform for Restaurants
            </h1>
            <p className={`max-w-xl text-lg md:text-xl mb-12 leading-relaxed opacity-80 ${d(isDark, 'text-zinc-300', 'text-zinc-600')}`}>
              Manage orders, accept payments, and track your business — all in one simple system built for restaurants in Africa.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <button onClick={() => setView('waitlist')} className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-xl shadow-orange-500/20 flex items-center justify-center gap-2">
                Get Started
              </button>
              <button onClick={onBookDemo} className={`w-full sm:w-auto backdrop-blur-md border px-10 py-4 rounded-full text-lg font-bold transition-all flex items-center justify-center gap-3 ${d(isDark, 'bg-white/5 hover:bg-white/10 text-white border-white/10', 'bg-zinc-900/5 hover:bg-zinc-900/10 text-zinc-900 border-zinc-300')}`}>
                Book a Demo
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Problem Section */}
    <section className={`py-32 ${d(isDark, 'bg-zinc-950', 'bg-zinc-50')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className={`text-4xl md:text-6xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Running a restaurant shouldn't be this hard</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { icon: LayoutDashboard, text: "Managing orders and payments separately slows you down" },
            { icon: BarChart3, text: "Poor reporting makes it hard to grow" },
            { icon: WifiOff, text: "Internet issues disrupt operations" },
            { icon: CreditCard, text: "Existing tools are expensive and not built for your environment" },
          ].map((item, i) => (
            <div key={i} className={`flex items-start gap-6 p-8 rounded-[2rem] border ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-white border-zinc-200')}`}>
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-orange-500" />
              </div>
              <p className={`text-lg leading-relaxed pt-2 ${d(isDark, 'text-zinc-300', 'text-zinc-700')}`}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Solution Section */}
    <section className={`py-24 ${d(isDark, 'bg-zinc-950', 'bg-white')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className={`text-4xl md:text-6xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Everything you need, in one platform</h2>
        <p className={`text-xl max-w-2xl mx-auto ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Our platform combines POS, payments, and analytics into one seamless system designed specifically for restaurants.</p>
      </div>
    </section>

    {/* Features Section */}
    <section className={`py-16 ${d(isDark, 'bg-zinc-950', 'bg-white')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: LayoutDashboard,
              title: "POS System",
              features: ["Take orders quickly", "Manage tables and staff", "Track inventory in real-time"]
            },
            {
              icon: CreditCard,
              title: "Payments",
              features: ["Accept cards, transfers, and QR", "Split bills easily", "Fast and secure transactions"]
            },
            {
              icon: BarChart3,
              title: "Insights",
              features: ["Daily sales reports", "Performance tracking", "Customer insights"]
            }
          ].map((item, i) => (
            <div key={i} className={`p-10 rounded-[2.5rem] border ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-zinc-50 border-zinc-200')}`}>
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center mb-8">
                <item.icon className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className={`text-2xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>{item.title}</h3>
              <ul className="space-y-4">
                {item.features.map((f, j) => (
                  <li key={j} className={`flex items-center gap-3 ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>
                    <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className={`py-32 ${d(isDark, 'bg-zinc-950', 'bg-zinc-50')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className={`rounded-[3rem] overflow-hidden border aspect-[4/5] ${d(isDark, 'border-white/5', 'border-zinc-200')}`}>
              <img src="/assets/data center 2.jpg" alt="Data Center" className="w-full h-full object-cover" />
            </div>
            <div className={`absolute bottom-8 right-8 left-8 p-8 rounded-3xl backdrop-blur-xl border shadow-2xl ${d(isDark, 'bg-zinc-950/80 border-white/10', 'bg-white/90 border-zinc-200')}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 rounded-full bg-orange-500 animate-pulse" />
                <span className={`font-bold uppercase tracking-widest text-xs ${d(isDark, 'text-white', 'text-zinc-900')}`}>Always Online</span>
              </div>
              <p className={`text-sm leading-relaxed ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Continue operating even without internet. Everything syncs automatically when you're back online.</p>
            </div>
          </div>
          <div>
            <h2 className={`text-5xl md:text-7xl font-display font-bold mb-10 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Built for restaurants, not adapted for them</h2>
            <p className={`text-xl mb-12 leading-relaxed ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>We understand the unique challenges of running a restaurant in Africa. Our platform is built from the ground up for your reality.</p>
            <div className="space-y-10">
              {[
                { icon: WifiOff, title: "Offline-first technology", desc: "Continue operating even without internet. Everything syncs automatically when you're back online." },
                { icon: Zap, title: "Simple and easy to use", desc: "Your staff can learn it in minutes. No complex training required." },
                { icon: Globe, title: "Built for African businesses", desc: "Local payment methods, currencies, and compliance built in from day one." },
                { icon: Shield, title: "Lower operational costs", desc: "Replace multiple tools with one affordable platform." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center"><item.icon className="w-6 h-6 text-orange-500" /></div>
                  <div>
                    <h4 className={`font-bold text-xl mb-2 ${d(isDark, 'text-white', 'text-zinc-900')}`}>{item.title}</h4>
                    <p className={`leading-relaxed ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* Social Proof */}
    <section className={`py-20 ${d(isDark, 'bg-zinc-950', 'bg-white')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className={`text-sm font-bold uppercase tracking-widest mb-10 ${d(isDark, 'text-zinc-500', 'text-zinc-400')}`}>Trusted by growing restaurants</p>
        <div className={`flex flex-wrap justify-center gap-8 opacity-40`}>
          {['Logo 1', 'Logo 2', 'Logo 3', 'Logo 4', 'Logo 5'].map((logo) => (
            <div key={logo} className={`h-10 w-28 rounded-lg ${d(isDark, 'bg-zinc-700', 'bg-zinc-200')}`} />
          ))}
        </div>
      </div>
    </section>

    {/* Ready to serve better? */}
    <section className={`py-32 ${d(isDark, 'bg-zinc-950', 'bg-zinc-50')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-[4rem] overflow-hidden border p-16 md:p-32 text-center relative ${d(isDark, 'border-white/5', 'border-zinc-200 shadow-sm')}`}>
          <div className="absolute inset-0 z-0">
            <img src="/assets/pexels.jpg" alt="" className="w-full h-full object-cover" />
            <div className={`absolute inset-0 ${d(isDark, 'bg-zinc-950/85', 'bg-white/65')}`} />
          </div>
          <div className="relative z-10">
            <h2 className={`text-5xl md:text-8xl font-display font-bold mb-10 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Start simplifying your restaurant today</h2>
            <p className={`text-xl md:text-2xl max-w-3xl mx-auto mb-16 leading-relaxed ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Join hundreds of premier establishments across the continent already scaling with Obsidian Pay.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button onClick={() => setView('waitlist')} className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white px-12 py-5 rounded-full text-xl font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-orange-500/20">Get Started</button>
              <button onClick={onBookDemo} className={`w-full sm:w-auto px-12 py-5 rounded-full text-xl font-bold transition-all border ${d(isDark, 'bg-white/5 hover:bg-white/10 text-white border-white/10', 'bg-zinc-900 hover:bg-zinc-800 text-white border-zinc-900')}`}>Talk to Sales</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

const ProductView = ({ isDark }: { isDark: boolean }) => (
  <div className={`pt-32 pb-24 ${d(isDark, 'bg-zinc-950', 'bg-white')}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-32 relative rounded-[3rem] overflow-hidden py-24 px-8">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img src="/assets/restaurant.jpg" alt="" className="w-full h-full object-cover" />
          <div className={`absolute inset-0 ${d(isDark, 'bg-zinc-950/70', 'bg-zinc-900/35')}`} />
        </div>
        <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-xs mb-6 block">The Platform</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-orange-400 mb-10 tracking-tight leading-none">
            A powerful yet simple platform to run your entire restaurant
          </h1>
          <p className="text-zinc-300 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-light">
            From one place.
          </p>
        </motion.div>
        </div>
      </div>

      <div className="space-y-48">
        {[
          {
            title: "POS System",
            desc: "Our POS system allows your staff to take orders quickly, manage tables, and process transactions without delays.",
            image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=80&w=2070&auto=format&fit=crop",
            features: ["Take orders quickly", "Manage tables and staff", "Track inventory in real-time", "Works on any device"]
          },
          {
            title: "Payments",
            desc: "Accept multiple payment methods with a secure and reliable system designed for speed and ease.",
            image: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=2070&auto=format&fit=crop",
            features: ["Accept cards, transfers, and QR", "Split bills easily", "Fast and secure transactions", "Next-day payouts"],
            reverse: true
          },
          {
            title: "Dashboard & Analytics",
            desc: "Get real-time insights into your business performance and make smarter decisions.",
            image: "/assets/data analytics.jpg",
            features: ["Daily sales reports", "Performance tracking", "Customer insights", "Automated reporting"]
          },
          {
            title: "Offline Mode",
            desc: "Continue operating even without internet. Everything syncs automatically when you're back online.",
            image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
            features: ["Local Database Redundancy", "Background Auto-Sync", "Zero-Latency Offline Mode", "Secure Data Encryption"],
            reverse: true
          }
        ].map((section, i) => (
          <div key={i} className={`flex flex-col lg:flex-row items-center gap-24 ${section.reverse ? 'lg:flex-row-reverse' : ''}`}>
            <motion.div 
              initial={{ opacity: 0, x: section.reverse ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <h2 className={`text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight ${d(isDark, 'text-white', 'text-zinc-900')}`}>{section.title}</h2>
              <p className={`text-xl mb-12 leading-relaxed font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>{section.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
                {section.features.map((f, j) => (
                  <div key={j} className={`flex items-center gap-4 group ${d(isDark, 'text-zinc-300', 'text-zinc-700')}`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 group-hover:scale-150 transition-transform" />
                    <span className="text-lg font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="flex-1 w-full"
            >
              <div className={`rounded-[3rem] border overflow-hidden shadow-lg relative group ${d(isDark, 'border-white/5 bg-zinc-900', 'border-zinc-200 bg-zinc-100')}`}>
                <img src={section.image} alt={section.title} className={`w-full h-auto transition-opacity duration-700 ${d(isDark, 'opacity-60 group-hover:opacity-80', 'opacity-80 group-hover:opacity-100')}`} referrerPolicy="no-referrer" />
                <div className={`absolute inset-0 bg-gradient-to-t ${d(isDark, 'from-zinc-950/40 to-transparent', 'from-zinc-100/40 to-transparent')}`} />
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const PricingView = ({ setView, isDark }: { setView: (v: View) => void, isDark: boolean }) => (
  <div className={`pt-32 pb-24 ${d(isDark, 'bg-zinc-950', 'bg-zinc-50')}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-32 relative rounded-[3rem] overflow-hidden py-24 px-8">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img src="/assets/restaurant ambience.jpg" alt="" className="w-full h-full object-cover" />
          <div className={`absolute inset-0 ${d(isDark, 'bg-zinc-950/70', 'bg-zinc-900/35')}`} />
        </div>
        <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h1 className="text-5xl md:text-8xl font-display font-bold text-orange-400 mb-10 tracking-tight">Simple, transparent pricing</h1>
          <p className="text-zinc-300 text-xl md:text-2xl max-w-2xl mx-auto font-light">
            No hidden fees. No surprises. Just the tools you need to grow.
          </p>
        </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            name: "Starter",
            price: "$49",
            desc: "For cafes and small dining rooms getting started.",
            features: ["Basic POS", "Payment integration", "Daily reports", "Single location"],
            cta: "Start Free Trial"
          },
          {
            name: "Growth",
            price: "$99",
            desc: "For growing restaurants that need more control.",
            features: ["Inventory management", "Staff management", "Advanced reports", "Up to 3 locations", "Priority support"],
            cta: "Start Free Trial",
            popular: true
          },
          {
            name: "Enterprise",
            price: "Custom",
            desc: "For multi-location chains and large operations.",
            features: ["Multi-location support", "Custom integrations", "Dedicated support", "Custom security", "On-site setup"],
            cta: "Talk to Sales"
          }
        ].map((plan, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
            className={`p-12 rounded-[3rem] border ${plan.popular ? 'border-orange-500 bg-orange-500/5 shadow-2xl shadow-orange-500/10' : d(isDark, 'border-white/5 bg-zinc-900', 'border-zinc-200 bg-white')} flex flex-col relative group hover:border-orange-500/50 transition-all duration-500`}
          >
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em]">
                Recommended
              </div>
            )}
            <h3 className={`text-3xl font-display font-bold mb-4 ${d(isDark, 'text-white', 'text-zinc-900')}`}>{plan.name}</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className={`text-5xl font-bold tracking-tight ${d(isDark, 'text-white', 'text-zinc-900')}`}>{plan.price}</span>
              {plan.price !== 'Custom' && <span className={`text-lg ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>/mo</span>}
            </div>
            <p className="text-zinc-500 text-lg mb-12 font-light leading-relaxed">{plan.desc}</p>
            <div className="space-y-6 mb-16 flex-1">
              {plan.features.map((f, j) => (
                <div key={j} className={`flex items-start gap-4 ${d(isDark, 'text-zinc-300', 'text-zinc-700')}`}>
                  <CheckCircle2 className="w-6 h-6 text-orange-500 flex-shrink-0" />
                  <span className="text-lg">{f}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={() => setView('waitlist')}
              className={`w-full py-5 rounded-full font-bold text-lg transition-all ${plan.popular ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-xl shadow-orange-500/20' : d(isDark, 'bg-white/5 text-white hover:bg-white/10 border border-white/10', 'bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-900')}`}
            >
              {plan.cta}
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const AboutView = ({ isDark }: { isDark: boolean }) => (
  <div className={`pt-32 pb-24 ${d(isDark, 'bg-zinc-950', 'bg-white')}`}>
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-32 relative rounded-[3rem] overflow-hidden py-24 px-8">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img src="/assets/restaurant atmosphere.jpg" alt="" className="w-full h-full object-cover" />
          <div className={`absolute inset-0 ${d(isDark, 'bg-zinc-950/70', 'bg-zinc-900/35')}`} />
        </div>
        <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-xs mb-6 block">About Us</span>
          <h1 className="text-5xl md:text-8xl font-display font-bold text-orange-400 mb-10 tracking-tight leading-tight">
            Building tools to simplify how restaurants operate
          </h1>
          <p className="text-zinc-300 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-light">
            Our mission is to empower food businesses with technology that is simple, reliable, and built for their reality.
          </p>
        </motion.div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`p-12 rounded-[3rem] border relative overflow-hidden group ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-zinc-50 border-zinc-200')}`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl group-hover:bg-orange-500/10 transition-colors" />
          <h3 className={`text-3xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>The Mission</h3>
          <p className={`text-lg leading-relaxed font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>We are building tools to simplify how restaurants operate and grow. Our mission is to empower food businesses with technology that is simple, reliable, and built for their reality.</p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className={`p-12 rounded-[3rem] border relative overflow-hidden group ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-zinc-50 border-zinc-200')}`}
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 blur-3xl group-hover:bg-orange-500/10 transition-colors" />
          <h3 className={`text-3xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>The Philosophy</h3>
          <p className={`text-lg leading-relaxed font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Simple, reliable, and built for the African market. We believe every restaurant deserves technology that works for them — not against them.</p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="rounded-[4rem] overflow-hidden border border-zinc-200 relative group"
      >
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Obsidian Team" className="w-full h-auto opacity-70 group-hover:opacity-90 transition-opacity duration-1000" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
        <div className="absolute bottom-12 left-12">
          <h4 className="text-white font-display font-bold text-3xl mb-2">Built by Visionaries</h4>
          <p className="text-zinc-300">Headquartered in Lagos. Serving the Continent.</p>
        </div>
      </motion.div>
    </div>
  </div>
);

const ContactView = ({ isDark }: { isDark: boolean }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={`pt-32 pb-24 ${d(isDark, 'bg-zinc-950', 'bg-white')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page header with background image */}
        <div className="text-center mb-24 relative rounded-[3rem] overflow-hidden py-24 px-8">
          <div className="absolute inset-0 z-0">
            <img src="/assets/restaurant.jpg" alt="" className="w-full h-full object-cover" />
            <div className={`absolute inset-0 ${d(isDark, 'bg-zinc-950/70', 'bg-zinc-900/35')}`} />
          </div>
          <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-xs mb-6 block">Contact</span>
            <h1 className="text-5xl md:text-8xl font-display font-bold text-orange-400 mb-10 tracking-tight">Get in Touch</h1>
            <p className="text-zinc-300 text-xl max-w-2xl mx-auto leading-relaxed font-light">
              Have a question or ready to get started? Reach out and we'll get back to you.
            </p>
          </motion.div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="space-y-12">
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <Mail className="w-8 h-8 text-orange-500" />
                  </div>
                  <div>
                    <div className={`text-sm uppercase tracking-widest mb-1 ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Direct Inquiry</div>
                    <div className={`font-bold text-2xl ${d(isDark, 'text-white', 'text-zinc-900')}`}>architect@obsidianpay.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <Phone className="w-8 h-8 text-orange-500" />
                  </div>
                  <div>
                    <div className={`text-sm uppercase tracking-widest mb-1 ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Global Support</div>
                    <div className={`font-bold text-2xl ${d(isDark, 'text-white', 'text-zinc-900')}`}>+234 900 OBSIDIAN</div>
                  </div>
                </div>
                <div className="flex items-center gap-8 group">
                  <div className="w-16 h-16 rounded-[1.5rem] bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                    <MapPin className="w-8 h-8 text-orange-500" />
                  </div>
                  <div>
                    <div className={`text-sm uppercase tracking-widest mb-1 ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Headquarters</div>
                    <div className={`font-bold text-2xl ${d(isDark, 'text-white', 'text-zinc-900')}`}>Victoria Island, Lagos</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`border rounded-[4rem] p-12 md:p-16 relative overflow-hidden ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-white border-zinc-200 shadow-sm')}`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[100px]" />
            {submitted ? (
              <div className="text-center py-20 relative z-10">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-10"
                >
                  <CheckCircle2 className="w-12 h-12 text-orange-500" />
                </motion.div>
                <h3 className={`text-4xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Transmission Received</h3>
                <p className={`text-lg font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>An architect will review your request and contact you shortly.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-12 text-orange-400 font-bold hover:text-orange-300 transition-colors text-lg"
                >
                  Send another transmission
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Full Name</label>
                    <input required type="text" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="Alexander Pierce" />
                  </div>
                  <div className="space-y-3">
                    <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Establishment</label>
                    <input required type="text" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="The Obsidian Lounge" />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Email Address</label>
                  <input required type="email" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="alex@establishment.com" />
                </div>
                <div className="space-y-3">
                  <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Your Vision</label>
                  <textarea required rows={4} className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all resize-none text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="Tell us about your operational goals..." />
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-full font-bold text-xl transition-all shadow-2xl shadow-orange-500/20 active:scale-[0.98]">
                  Submit Request
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const WaitlistView = ({ isDark }: { isDark: boolean }) => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={`pt-32 pb-24 min-h-screen flex items-center overflow-hidden relative ${d(isDark, 'bg-zinc-950', 'bg-zinc-50')}`}>
      {/* Background Accents */}
      <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-orange-500/5 blur-[160px] rounded-full" />
      <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-orange-500/5 blur-[160px] rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Header with background image */}
              <div className="relative rounded-[2.5rem] overflow-hidden mb-10 p-10">
                <div className="absolute inset-0 z-0">
                  <img src="/assets/restaurant ambience.jpg" alt="" className="w-full h-full object-cover" />
                  <div className={`absolute inset-0 ${d(isDark, 'bg-zinc-950/70', 'bg-zinc-900/35')}`} />
                </div>
                <div className="relative z-10">
                <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-xs mb-6 block">Early Access</span>
                <h1 className="text-5xl md:text-7xl font-display font-bold text-orange-400 tracking-tight leading-tight">
                  Be the first to experience it
                </h1>
                </div>
              </div>
              <p className="text-zinc-600 text-xl md:text-2xl max-w-xl leading-relaxed font-light mb-12">
                We are currently onboarding early restaurants. Join the waitlist to get early access and special pricing.
              </p>
              <div className="flex items-center gap-6 text-zinc-500">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className={`w-12 h-12 rounded-full border-4 overflow-hidden ${d(isDark, 'border-zinc-950 bg-zinc-800', 'border-zinc-50 bg-zinc-200')}`}>
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="User" />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium tracking-wide uppercase">Joined by 200+ Establishments</p>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`max-w-xl mx-auto w-full border rounded-[4rem] p-12 md:p-16 shadow-lg relative overflow-hidden ${d(isDark, 'bg-zinc-900 border-white/5', 'bg-white border-zinc-200')}`}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[100px]" />
            {submitted ? (
              <div className="text-center py-16 relative z-10">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-10"
                >
                  <Star className="w-12 h-12 text-orange-500 fill-current" />
                </motion.div>
                <h3 className={`text-4xl font-display font-bold mb-6 ${d(isDark, 'text-white', 'text-zinc-900')}`}>Position Secured</h3>
                <p className={`text-lg font-light ${d(isDark, 'text-zinc-400', 'text-zinc-700')}`}>Your establishment has been added to our priority queue. We will reach out when a slot becomes available.</p>
                <button onClick={() => setSubmitted(false)} className={`mt-12 px-10 py-4 rounded-full font-bold transition-all border ${d(isDark, 'bg-white/5 text-white hover:bg-white/10 border-white/10', 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 border-zinc-200')}`}>Return</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Full Name</label>
                  <input required type="text" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="Alexander Pierce" />
                </div>
                <div className="space-y-3">
                  <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Establishment Name</label>
                  <input required type="text" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="The Obsidian Lounge" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Phone Number</label>
                    <input required type="tel" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="+234 ..." />
                  </div>
                  <div className="space-y-3">
                    <label className={`text-xs font-bold uppercase tracking-widest ${d(isDark, 'text-zinc-500', 'text-zinc-600')}`}>Email Address</label>
                    <input required type="email" className={`w-full border rounded-2xl px-6 py-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-lg ${d(isDark, 'bg-zinc-950 border-white/5 text-white', 'bg-zinc-50 border-zinc-200 text-zinc-900')}`} placeholder="alex@establishment.com" />
                  </div>
                </div>
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-full font-bold text-xl transition-all shadow-2xl shadow-orange-500/20 active:scale-[0.98]">
                  Join Priority Queue
                </button>
                <p className="text-center text-zinc-400 text-sm font-light">
                  By joining, you agree to our <span className="text-zinc-400 underline cursor-pointer">Terms</span> and <span className="text-zinc-400 underline cursor-pointer">Privacy Protocol</span>.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---
export default function App() {
  const [view, setView] = useState<View>('home');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(prev => !prev);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-zinc-950 text-zinc-200' : 'bg-white text-zinc-700'}`}>
      <Navbar currentView={view} setView={setView} isDark={isDark} toggleTheme={toggleTheme} />

      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {view === 'home' && <HomeView setView={setView} onBookDemo={() => setIsDemoModalOpen(true)} isDark={isDark} />}
            {view === 'product' && <ProductView isDark={isDark} />}
            {view === 'pricing' && <PricingView setView={setView} isDark={isDark} />}
            {view === 'about' && <AboutView isDark={isDark} />}
            {view === 'contact' && <ContactView isDark={isDark} />}
            {view === 'waitlist' && <WaitlistView isDark={isDark} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <DemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} isDark={isDark} />

      <Footer setView={setView} isDark={isDark} />
    </div>
  );
}


