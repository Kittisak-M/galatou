import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Theme, Language, CartItem, Project } from './types';
import { SERVICES, PORTFOLIO, PRICING, TESTIMONIALS } from './constants';
import { translations } from './translations';
import { refineProjectBrief } from './services/geminiService';
import CartItemCard from './components/CartItemCard';
import AIShoppingAssistant from './components/AIShoppingAssistant';
import { ShoppingBagIcon, SparklesIcon } from './components/Icons';

type ViewState = 'home' | 'portfolio' | 'pricing';
type AnimType = 'fade-up' | 'slide-left' | 'slide-right' | 'zoom-in';

const WordRotator: React.FC<{ words: string[] }> = ({ words }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [words.length]);

  const getWordColorClass = (word: string) => {
    const w = word.toLowerCase();
    if (w.includes('design')) return 'bg-gradient-to-r from-fuchsia-500 to-pink-500 bg-clip-text text-transparent';
    if (w.includes('feature')) return 'bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent';
    if (w.includes('scale')) return 'bg-gradient-to-r from-amber-400 to-orange-600 bg-clip-text text-transparent';
    return 'bg-gradient-to-r from-purple-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent';
  };

  return (
    <span className="word-rotator-container inline-block">
      <span 
        className="word-rotator-track flex flex-col" 
        style={{ transform: `translateY(-${index * 1.1}em)` }}
      >
        {words.map((word, i) => (
          <span 
            key={i} 
            className={`h-[1.1em] transition-opacity duration-500 ${index === i ? 'opacity-100' : 'opacity-0'} ${getWordColorClass(word)}`}
          >
            {word}
          </span>
        ))}
      </span>
    </span>
  );
};

const AnimatedSection: React.FC<{ children: React.ReactNode, className?: string, type?: AnimType, delay?: number }> = ({ 
  children, 
  className = "", 
  type = 'fade-up',
  delay = 0 
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const getAnimClass = () => {
    switch (type) {
      case 'slide-left': return isVisible ? 'translate-x-0 opacity-100' : '-translate-x-20 opacity-0';
      case 'slide-right': return isVisible ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0';
      case 'zoom-in': return isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0';
      default: return isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0';
    }
  };

  return (
    <div 
      ref={ref} 
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-1000 transform ease-out ${getAnimClass()}`}
    >
      {children}
    </div>
  );
};

const TestimonialSlider: React.FC<{ theme: Theme, lang: Language }> = ({ theme, lang }) => {
  const [index, setIndex] = useState(1);
  const t = translations[lang];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 overflow-hidden relative">
      <AnimatedSection className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">{t.testimonials.title}</h2>
        <p className="opacity-50 text-xl font-medium">{t.testimonials.subtitle}</p>
      </AnimatedSection>
      <div className="flex justify-center items-center gap-4 px-4 h-[400px]">
        {TESTIMONIALS.map((item, i) => {
          const isActive = i === index;
          const isPrev = i === (index - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
          const isNext = i === (index + 1) % TESTIMONIALS.length;
          const isVisible = isActive || isPrev || isNext;

          if (!isVisible) return null;

          return (
            <div
              key={item.id}
              className={`transition-all duration-700 transform flex-shrink-0 w-full max-w-lg p-10 rounded-[48px] 
                ${isActive ? 'scale-110 opacity-100 z-20 border-2 border-purple-500 shadow-[0_0_50px_-12px_rgba(168,85,247,0.5)] bg-purple-600/5' : 'scale-90 opacity-30 grayscale blur-[3px] z-10'} 
                ${theme === 'dark' ? 'bg-slate-900' : 'bg-white shadow-xl'}`}
            >
              <div className="flex flex-col items-center">
                <img src={item.avatar} className="w-20 h-20 rounded-full mb-6 border-4 border-purple-500/20" />
                <p className="text-lg italic mb-8 line-clamp-4 leading-relaxed font-medium">"{item.content[lang]}"</p>
                <h4 className="font-black uppercase text-sm tracking-[0.2em]">{item.name[lang]}</h4>
                <span className="text-[10px] opacity-50 font-black uppercase tracking-widest">{item.role[lang]}</span>
                <div className="flex gap-1 mt-6">
                  {[...Array(item.rating)].map((_, star) => (
                    <span key={star} className="text-purple-500 text-sm">★</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

const AIChatbot: React.FC<{ theme: Theme, lang: Language }> = ({ theme, lang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: lang === 'en' ? "Welcome to Galatou! I'm your AI strategist. How can I help you build today?" : "ยินดีต้อนรับสู่ Galatou! ผมคือผู้เชี่ยวชาญ AI มีอะไรให้ช่วยสร้างไหมครับ?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: "You are GalatouAI, a senior tech consultant for Galatou Engineering. You specialize in UX, Scalable Web Apps, and Enterprise AI. Be helpful, professional, and futuristic. Always respond in the user's language. Use purple emoji often.",
        }
      });
      setMessages(prev => [...prev, { role: 'bot', text: response.text || "I'm processing that..." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: "Service connection error." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {isOpen ? (
        <div className={`w-80 sm:w-96 h-[540px] rounded-[40px] overflow-hidden flex flex-col shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] border ${theme === 'dark' ? 'bg-slate-900 border-slate-700 text-white' : 'bg-white border-slate-200 text-slate-900'} animate-fade-in-up`}>
          <div className="p-6 bg-gradient-to-r from-purple-600 to-indigo-600 flex justify-between items-center text-white">
            <div className="flex items-center gap-2 font-black tracking-tighter uppercase text-xs">✨ Galatou System</div>
            <button onClick={() => setIsOpen(false)} className="opacity-70 hover:opacity-100 transition-opacity">✕</button>
          </div>
          <div ref={scrollRef} className="flex-grow p-6 overflow-y-auto space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-medium ${m.role === 'user' ? 'bg-purple-600 text-white shadow-lg' : (theme === 'dark' ? 'bg-slate-800' : 'bg-slate-100')}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && <div className="text-[10px] font-black uppercase text-purple-500 animate-pulse ml-2">Analyzing...</div>}
          </div>
          <div className="p-5 border-t border-slate-800/50 flex gap-2">
            <input value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSend()} className="flex-grow bg-transparent border-none focus:ring-0 text-sm placeholder:opacity-50" placeholder="Ask GalatouAI anything..." />
            <button onClick={handleSend} className="text-purple-500 font-black p-2 hover:scale-110 transition-transform">SEND</button>
          </div>
        </div>
      ) : (
        <button onClick={() => setIsOpen(true)} className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-3xl shadow-2xl hover:scale-110 active:scale-95 transition-all text-white">✨</button>
      )}
    </div>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<ViewState>('home');
  const [activeFilter, setActiveFilter] = useState('all');
  const [isYearly, setIsYearly] = useState(false);
  const [brief, setBrief] = useState('');
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const contactRef = useRef<HTMLElement>(null);
  const t = translations[lang];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const toggleLang = () => setLang(prev => prev === 'en' ? 'th' : 'en');

  const scrollToContact = () => {
    if (view !== 'home') {
      setView('home');
      setTimeout(() => {
        contactRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      contactRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendInquiry = () => {
    alert(`Inquiry sent to ${t.contact.email}! We will reach out shortly.`);
    setBrief('');
  };

  const colors = theme === 'dark' ? {
    bg: 'bg-slate-950',
    text: 'text-white',
    subText: 'text-slate-400',
    card: 'bg-slate-900/50',
    border: 'border-slate-800',
    input: 'bg-slate-900/40 border-slate-700',
    optionBg: 'bg-slate-900 text-white',
    btn: 'bg-purple-600 hover:bg-purple-700',
    navBg: 'bg-slate-950/80'
  } : {
    bg: 'bg-slate-50',
    text: 'text-slate-900',
    subText: 'text-slate-500',
    card: 'bg-white',
    border: 'border-slate-200',
    input: 'bg-white border-slate-200',
    optionBg: 'bg-white text-slate-900',
    btn: 'bg-purple-600 hover:bg-purple-700',
    navBg: 'bg-white/80'
  };

  const renderHome = () => (
    <div className="space-y-40 pb-40">
      <section className="pt-64 text-center px-6 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90vw] h-[700px] bg-purple-600/10 blur-[180px] rounded-full -z-10"></div>
        <AnimatedSection type="zoom-in">
          <div className="inline-block px-5 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-400 text-[10px] font-black tracking-widest uppercase mb-10">
            {t.hero.badge}
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.85] mb-12">
            {t.hero.title} <br />
            <WordRotator words={Array.isArray(t.hero.titleAccent) ? t.hero.titleAccent : [t.hero.titleAccent]} />
          </h1>
          
          <p className={`${colors.subText} text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-16 font-medium px-4`}>{t.hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button onClick={() => setView('pricing')} className={`${colors.btn} text-white px-14 py-6 rounded-3xl font-black text-xl shadow-[0_20px_50px_-15px_rgba(168,85,247,0.5)] transition-all hover:scale-[1.01] active:scale-95 btn-shimmer`}>
              {t.hero.ctaPrimary}
            </button>
            <button onClick={() => setView('portfolio')} className={`px-14 py-6 rounded-3xl font-black text-xl border-2 ${colors.border} hover:bg-purple-500/10 transition-all backdrop-blur-sm`}>
              {t.hero.ctaSecondary}
            </button>
          </div>
        </AnimatedSection>
      </section>

      <section id="services" className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {SERVICES.map((s, i) => (
          <AnimatedSection key={s.id} delay={i * 200} type="fade-up">
            <div className={`${colors.card} border-2 ${colors.border} p-12 rounded-[56px] hover:border-purple-500/40 transition-all group relative overflow-hidden h-full`}>
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-600/10 blur-[80px] group-hover:bg-purple-600/20 transition-all rounded-full"></div>
              <div className="text-5xl mb-8 group-hover:scale-110 transition-transform duration-500">{s.id === 'uxui' ? '🎨' : s.id === 'webapp' ? '🚀' : '⚡'}</div>
              <h3 className="text-2xl font-black mb-5 tracking-tight">{s.title[lang]}</h3>
              <p className={`${colors.subText} text-base leading-relaxed mb-8 font-medium`}>{s.description[lang]}</p>
              <div className="flex flex-wrap gap-3">
                {s.tags.slice(0, 3).map(tag => <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-4 py-1.5 bg-slate-500/10 rounded-full opacity-70">{tag}</span>)}
              </div>
            </div>
          </AnimatedSection>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <AnimatedSection className="text-center mb-24">
          <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">{t.method.title}</h2>
          <p className={`${colors.subText} text-xl font-medium`}>{t.method.subtitle}</p>
        </AnimatedSection>
        <div className="grid md:grid-cols-4 gap-8 relative">
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-purple-600/20 to-transparent hidden md:block -z-10"></div>
          {t.method.steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 150} type="zoom-in">
              <div className={`${colors.card} border-2 ${colors.border} p-10 rounded-[40px] relative hover:scale-105 transition-all shadow-xl`}>
                <div className="w-14 h-14 bg-purple-600 rounded-full flex items-center justify-center text-white font-black text-2xl mb-8 shadow-2xl shadow-purple-500/40">
                  0{i + 1}
                </div>
                <h3 className="text-xl font-black mb-4 uppercase tracking-tighter">{step.title}</h3>
                <p className={`${colors.subText} text-sm leading-relaxed font-medium`}>{step.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      <TestimonialSlider theme={theme} lang={lang} />

      <section ref={contactRef} className="max-w-6xl mx-auto px-6 space-y-24">
        <AnimatedSection type="zoom-in">
          <div className={`${colors.card} border-2 ${colors.border} rounded-[64px] p-12 md:p-24 text-center space-y-16 shadow-[0_48px_100px_-24px_rgba(168,85,247,0.3)] relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>
            
            <div className="space-y-6 relative z-10">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter">{t.contact.title}</h2>
              <div className="flex flex-col md:flex-row items-center justify-center gap-10 text-[11px] font-black uppercase tracking-[0.3em] opacity-80">
                <span className="flex items-center gap-3"><span className="text-purple-500 text-xl">📍</span> {t.contact.location}</span>
                <a href={`mailto:${t.contact.email}`} className="text-[#a855f7] hover:scale-110 transition-all flex items-center gap-3"><span className="text-purple-500 text-xl">✉️</span> {t.contact.email}</a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-10 text-left relative z-10">
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest opacity-60 ml-4">{t.contact.firstNameLabel}</label>
                <input type="text" className={`w-full p-5 rounded-[32px] border-2 ${colors.input} outline-none focus:border-purple-500 transition-all ${theme === 'dark' ? 'bg-slate-900/40' : 'bg-white'} backdrop-blur-md`} />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest opacity-60 ml-4">{t.contact.lastNameLabel}</label>
                <input type="text" className={`w-full p-5 rounded-[32px] border-2 ${colors.input} outline-none focus:border-purple-500 transition-all ${theme === 'dark' ? 'bg-slate-900/40' : 'bg-white'} backdrop-blur-md`} />
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest opacity-60 ml-4">{t.contact.topicLabel}</label>
                <div className="relative">
                  <select className={`w-full p-5 pr-12 rounded-[32px] border-2 ${colors.input} outline-none focus:border-purple-500 ${theme === 'dark' ? 'bg-slate-900/40' : 'bg-white'} backdrop-blur-md appearance-none cursor-pointer transition-all font-bold text-sm ${colors.text} pill-dropdown`}>
                    <option value="" disabled selected className={colors.optionBg}>{lang === 'en' ? 'Choose Expertise' : 'เลือกความเชี่ยวชาญ'}</option>
                    {t.contact.topicOptions.map((opt, i) => (
                      <option key={i} value={opt} className={colors.optionBg}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[11px] font-black uppercase tracking-widest opacity-60 ml-4">{t.contact.budgetLabel}</label>
                <input type="number" min="1" placeholder={t.contact.budgetPlaceholder} className={`w-full p-5 rounded-[32px] border-2 ${colors.input} outline-none focus:border-purple-500 transition-all ${theme === 'dark' ? 'bg-slate-900/40' : 'bg-white'} backdrop-blur-md font-bold text-sm ${colors.text}`} />
              </div>
            </div>

            <div className="space-y-3 text-left relative z-10">
              <label className="text-[11px] font-black uppercase tracking-widest opacity-60 ml-4">{t.contact.briefLabel}</label>
              <textarea value={brief} onChange={e => setBrief(e.target.value)} className={`w-full h-44 p-8 rounded-[40px] border-2 ${colors.input} outline-none focus:border-purple-500 transition-all resize-none text-xl ${theme === 'dark' ? 'bg-slate-900/40' : 'bg-white'} backdrop-blur-md leading-relaxed`} placeholder={t.contact.briefPlaceholder} />
            </div>
            
            <div className="space-y-10 relative z-10">
              <button onClick={handleSendInquiry} className={`bg-gradient-to-r from-purple-600 to-indigo-600 w-full py-7 rounded-[32px] text-white font-black text-2xl shadow-[0_24px_48px_-12px_rgba(168,85,247,0.5)] transition-all hover:scale-[1.01] active:scale-95 btn-shimmer`}>
                {t.contact.send}
              </button>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );

  const renderPortfolio = () => (
    <section className="pt-64 pb-32 px-6 max-w-7xl mx-auto min-h-screen">
      <AnimatedSection className="text-center mb-24">
        <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">{t.portfolio.title}</h2>
        <p className={`${colors.subText} text-2xl max-w-2xl mx-auto font-medium`}>{t.portfolio.subtitle}</p>
        <div className="flex flex-wrap justify-center gap-4 mt-16">
          {Object.entries(t.portfolio.filters).map(([key, label]) => (
            <button key={key} onClick={() => setActiveFilter(key)} className={`px-10 py-4 rounded-3xl font-black text-sm uppercase tracking-widest transition-all ${activeFilter === key ? 'bg-purple-600 text-white shadow-2xl' : colors.card + ' border-2 ' + colors.border}`}>
              {label as string}
            </button>
          ))}
        </div>
      </AnimatedSection>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PORTFOLIO.filter(p => activeFilter === 'all' || p.category.en.toLowerCase().includes(activeFilter) || (activeFilter === 'feature' && (p.category.en === 'Web App' || p.category.en === 'AI Tool'))).map((project, i) => (
          <AnimatedSection key={project.id} delay={i * 100} type="fade-up">
            <div onClick={scrollToContact} className="group relative aspect-[4/5] rounded-[56px] overflow-hidden cursor-pointer border-2 border-transparent hover:border-purple-500 transition-all shadow-xl h-full">
              <img src={project.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-12 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-purple-400 font-black uppercase text-xs mb-3 tracking-[0.3em]">{project.category[lang]}</span>
                <h4 className="text-4xl font-black text-white tracking-tighter">{project.title}</h4>
                <p className="text-white/60 text-sm mt-6 font-medium">Build inquiry →</p>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );

  const renderPricing = () => (
    <section className="pt-64 pb-32 px-6 max-w-7xl mx-auto min-h-screen">
      <AnimatedSection className="text-center mb-24">
        <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter">{t.pricing.title}</h2>
        <p className={`${colors.subText} text-2xl mb-16 font-medium`}>{t.pricing.subtitle}</p>
        <div className="flex items-center justify-center gap-8">
          <span className={`text-sm font-black uppercase tracking-widest ${!isYearly ? 'text-purple-500' : 'opacity-30'}`}>{t.pricing.monthly}</span>
          <button onClick={() => setIsYearly(!isYearly)} className="w-20 h-10 bg-purple-600/20 rounded-full relative p-1.5 border-2 border-purple-500/20">
            <div className={`w-6 h-6 bg-purple-600 rounded-full transition-transform duration-500 ${isYearly ? 'translate-x-10' : ''}`} />
          </button>
          <span className={`text-sm font-black uppercase tracking-widest ${isYearly ? 'text-purple-500' : 'opacity-30'}`}>{t.pricing.yearly}</span>
        </div>
      </AnimatedSection>
      <div className="grid lg:grid-cols-3 gap-12">
        {PRICING.map((tier, idx) => {
          const rawPrice = tier.price.replace('$', '').replace(',', '');
          const isNum = !isNaN(Number(rawPrice));
          const price = isNum && isYearly ? `$${(Number(rawPrice) * 0.8 * 12).toLocaleString()}` : tier.price;
          return (
            <AnimatedSection key={idx} delay={idx * 200} type="fade-up">
              <div className={`${colors.card} border-2 ${tier.isPopular ? 'border-purple-500 scale-105 shadow-2xl' : colors.border} p-14 rounded-[64px] flex flex-col h-full relative transition-all hover:translate-y-[-10px]`}>
                {tier.isPopular && <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-[10px] font-black uppercase tracking-[0.3em] px-8 py-2.5 rounded-full">Top Choice</div>}
                <h3 className="text-2xl font-black mb-6 uppercase tracking-widest">{tier.name[lang]}</h3>
                <div className="text-6xl font-black mb-10 tracking-tighter">{price}</div>
                <p className={`${colors.subText} mb-12 text-lg font-medium leading-relaxed`}>{tier.description[lang]}</p>
                <ul className="space-y-6 flex-grow mb-14">
                  {tier.features[lang].map(f => (
                    <li key={f} className="flex items-start gap-5 font-bold text-sm">
                      <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500 flex-shrink-0 mt-0.5">✓</div>
                      <span className="opacity-90 leading-snug">{f}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={scrollToContact} className={`${colors.btn} w-full py-6 rounded-[32px] text-white font-black text-xl transition-all hover:scale-[1.01] active:scale-95 shadow-xl btn-shimmer`}>
                  Inquire {tier.name[lang]}
                </button>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className={`${theme} ${lang === 'th' ? 'lang-th' : ''} min-h-screen transition-colors duration-700 ${colors.bg} ${colors.text} selection:bg-purple-500/30 overflow-x-hidden relative`}>
      <AIChatbot theme={theme} lang={lang} />
      <nav className={`fixed top-0 w-full z-50 glass border-b ${colors.border} py-6 px-6 md:px-12 transition-all duration-500`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer group" onClick={() => setView('home')}>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl group-hover:rotate-12 transition-all shadow-lg shadow-purple-500/20">G</div>
            <span className="text-3xl font-black tracking-tighter">Galatou</span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-[13px] font-black uppercase tracking-[0.2em]">
            <button onClick={() => setView('home')} className={`relative px-4 py-2 transition-all hover:text-purple-500 group ${view === 'home' ? 'text-purple-500' : ''}`}>{t.nav.services}</button>
            <button onClick={() => setView('portfolio')} className={`relative px-4 py-2 transition-all hover:text-purple-500 group ${view === 'portfolio' ? 'text-purple-500' : ''}`}>{t.nav.portfolio}</button>
            <button onClick={() => setView('pricing')} className={`relative px-4 py-2 transition-all hover:text-purple-500 group ${view === 'pricing' ? 'text-purple-500' : ''}`}>{t.nav.pricing}</button>
            <button onClick={scrollToContact} className={`${colors.btn} text-white px-8 py-3 rounded-2xl shadow-xl flex items-center gap-4 active:scale-95 transition-all text-[11px] font-black uppercase tracking-widest ml-4 btn-shimmer`}><SparklesIcon /> {t.nav.startProject}</button>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={toggleLang} className="w-12 h-12 flex items-center justify-center rounded-full font-black text-[11px] hover:bg-slate-500/10 transition-colors border border-transparent hover:border-slate-800">{lang.toUpperCase()}</button>
            <button onClick={toggleTheme} className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-slate-500/10 transition-colors border border-transparent hover:border-slate-800">{theme === 'dark' ? '☀️' : '🌙'}</button>
          </div>
        </div>
      </nav>
      <main className="transition-opacity duration-700">
        {view === 'home' && renderHome()}
        {view === 'portfolio' && renderPortfolio()}
        {view === 'pricing' && renderPricing()}
      </main>
      <footer className={`py-32 border-t ${colors.border} bg-inherit relative overflow-hidden`}>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row justify-between items-start gap-20">
          <div className="space-y-8 max-w-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl"></div>
              <span className="text-4xl font-black tracking-tighter">Galatou</span>
            </div>
            <p className={`${colors.subText} text-lg font-medium leading-relaxed`}>Architecting premium digital systems for high-growth enterprises globally.</p>
            <p className={`${colors.subText} text-xs font-black uppercase tracking-[0.2em] opacity-40`}>Based in {t.contact.location}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-20">
            <div className="space-y-6">
              <h5 className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30">Platform</h5>
              <ul className="space-y-4 text-sm font-bold opacity-80">
                <li><button onClick={() => setView('home')}>Agency</button></li>
                <li><button onClick={() => setView('portfolio')}>Showcase</button></li>
                <li><button onClick={() => setView('pricing')}>Pricing</button></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="text-[10px] font-black uppercase tracking-[0.5em] opacity-30">Connect</h5>
              <ul className="space-y-4 text-sm font-bold opacity-80">
                <li><a href="#" className="hover:text-purple-500 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-purple-500 transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-12 mt-32 flex flex-col md:flex-row justify-between items-center border-t border-slate-900/50 pt-10 gap-6">
          <p className={`${colors.subText} text-[10px] font-black uppercase tracking-widest opacity-40`}>&copy; 2024 Galatou Engineering. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;