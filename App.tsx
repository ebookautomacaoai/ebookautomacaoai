
import React, { useState, useEffect, useRef } from 'react';
import { 
  CheckCircle, 
  ChevronDown, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Users, 
  BookOpen, 
  Star, 
  ArrowRight, 
  AlertTriangle,
  Lightbulb,
  Rocket,
  Plus,
  Minus,
  MessageSquare,
  Lock,
  Upload,
  Settings,
  X,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Types ---
interface PageImages {
  hero: string;
  problem: string;
  learn: string;
  ebook: string;
}

// --- Default Images ---
const DEFAULT_IMAGES: PageImages = {
  hero: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200",
  problem: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
  learn: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
  ebook: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600"
};

// --- Components ---

const Button: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  type?: 'button' | 'submit';
}> = ({ children, className = '', onClick, variant = 'primary', type = 'button' }) => {
  const baseStyles = "px-8 py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200",
    secondary: "bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-200",
    outline: "bg-transparent border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
    danger: "bg-red-500 text-white hover:bg-red-600 shadow-red-200"
  };

  return (
    <button type={type} onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const Section: React.FC<{
  children: React.ReactNode;
  className?: string;
  id?: string;
}> = ({ children, className = '', id }) => (
  <section id={id} className={`py-20 px-6 md:px-12 lg:px-24 ${className}`}>
    <div className="max-w-7xl mx-auto">
      {children}
    </div>
  </section>
);

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        className="w-full flex justify-between items-center text-left py-2 group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">{question}</span>
        {isOpen ? <Minus className="text-indigo-600" /> : <Plus className="text-slate-400 group-hover:text-indigo-600" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="py-4 text-slate-600 leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- App Structure ---

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [images, setImages] = useState<PageImages>(DEFAULT_IMAGES);
  
  // Login states
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');

  // Carregar imagens do localStorage ao iniciar
  useEffect(() => {
    const savedImages = localStorage.getItem('ia_mastery_images');
    if (savedImages) {
      try {
        setImages(JSON.parse(savedImages));
      } catch (e) {
        console.error("Erro ao carregar imagens salvas", e);
      }
    }

    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToOffer = () => {
    document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (user === 'admin' && pass === 'admin') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Credenciais inválidas');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, key: keyof PageImages) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        const newImages = { ...images, [key]: base64String };
        setImages(newImages);
        localStorage.setItem('ia_mastery_images', JSON.stringify(newImages));
      };
      reader.readAsDataURL(file);
    }
  };

  const resetImages = () => {
    if (confirm("Tem certeza que deseja resetar todas as imagens para o padrão?")) {
      setImages(DEFAULT_IMAGES);
      localStorage.removeItem('ia_mastery_images');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Header / Nav */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-800 hidden sm:block">IA MASTERY</span>
          </div>
          <div className="flex items-center gap-4">
            {isLoggedIn && (
              <button 
                onClick={() => setShowAdminModal(true)}
                className="flex items-center gap-2 text-indigo-600 font-bold hover:underline text-sm"
              >
                <Settings size={18} /> PAINEL
              </button>
            )}
            <Button onClick={scrollToOffer} className="!py-2 !px-5 text-sm" variant="primary">
              COMEÇAR AGORA
            </Button>
          </div>
        </div>
      </nav>

      {/* 1. HERO SECTION */}
      <Section className="pt-40 pb-32 bg-tech-pattern relative overflow-hidden">
        <div className="absolute top-20 right-[-10%] w-[40%] h-[60%] bg-indigo-100/40 blur-[120px] rounded-full -z-10"></div>
        <div className="absolute bottom-10 left-[-10%] w-[30%] h-[40%] bg-emerald-100/40 blur-[100px] rounded-full -z-10"></div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold mb-6">
              <Zap size={16} /> 100% Atualizado para 2024/2025
            </div>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
              DOMINE A IA <br />
              <span className="gradient-text">ANTES DE TODO MUNDO</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-xl">
              O guia prático para iniciantes que não querem ser substituídos e desejam usar a Inteligência Artificial para multiplicar sua produtividade e resultados.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={scrollToOffer} variant="primary" className="text-lg">
                QUERO DOMINAR A IA AGORA <ArrowRight size={20} />
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map(i => (
                  <img key={i} src={`https://picsum.photos/seed/${i+40}/40/40`} className="w-8 h-8 rounded-full border-2 border-white" alt="Usuário Satisfeito" />
                ))}
              </div>
              <span>+1.500 alunos já começaram</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 md:border-8 border-white group">
              <img 
                src={images.hero} 
                alt="Equipe profissional com holograma de IA" 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6 p-4 md:p-6 bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 text-white">
                <p className="text-xs md:text-sm font-semibold text-indigo-300 mb-1 uppercase tracking-wider">A Revolução Digital</p>
                <p className="text-lg md:text-xl font-bold">Aprenda a liderar com as ferramentas do amanhã.</p>
              </div>
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>
        </div>
      </Section>

      {/* 2. PROBLEM SECTION */}
      <Section className="bg-slate-900 text-white overflow-hidden relative">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 leading-tight">
              O mundo está mudando. <br />
              <span className="text-indigo-400">Você vai ficar para trás?</span>
            </h2>
            <div className="space-y-6">
              {[
                { icon: <AlertTriangle className="text-red-400" />, text: "Sentir que o mercado está evoluindo mais rápido do que você." },
                { icon: <AlertTriangle className="text-red-400" />, text: "Medo constante de que a IA possa substituir suas funções atuais." },
                { icon: <AlertTriangle className="text-red-400" />, text: "Ficar confuso com tantas ferramentas novas surgindo todos os dias." },
                { icon: <AlertTriangle className="text-red-400" />, text: "Perder oportunidades de ganhos maiores por falta de conhecimento técnico." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-white/5 p-4 rounded-xl border border-white/10 hover:border-indigo-400/30 transition-colors">
                  <div className="mt-1">{item.icon}</div>
                  <p className="text-slate-300 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
             <img 
                src={images.problem} 
                alt="Desafios da tecnologia" 
                className="rounded-2xl shadow-2xl grayscale brightness-75 hover:grayscale-0 transition-all duration-700 w-full object-cover aspect-video"
              />
          </div>
        </div>
      </Section>

      {/* 3. SOLUTION SECTION */}
      <Section className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">A Solução Simples e Prática</h2>
          <p className="text-xl text-slate-600">
            Nós transformamos a complexidade da Inteligência Artificial em um roteiro passo a passo que qualquer pessoa pode seguir.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { 
              title: "Linguagem Humana", 
              desc: "Esqueça o 'technobabble'. Explicamos tudo como se fôssemos tomar um café.", 
              icon: <MessageSquare className="w-8 h-8 text-indigo-600" />
            },
            { 
              title: "Foco em Produtividade", 
              desc: "Aprenda a fazer em 10 minutos o que antes levava 4 horas inteiras.", 
              icon: <Zap className="w-8 h-8 text-emerald-500" />
            },
            { 
              title: "Acesso Imediato", 
              desc: "Receba o e-book no seu e-mail logo após a confirmação do pagamento.", 
              icon: <Rocket className="w-8 h-8 text-indigo-600" />
            }
          ].map((card, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group">
              <div className="mb-4 p-3 bg-white inline-block rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. WHAT YOU WILL LEARN */}
      <Section className="bg-indigo-50/50">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div>
             <img 
                src={images.learn} 
                alt="Processo de aprendizado" 
                className="rounded-3xl shadow-2xl border-4 border-white w-full h-96 object-cover"
              />
           </div>
           <div>
             <h2 className="text-4xl font-bold text-slate-900 mb-8">O que você vai dominar:</h2>
             <ul className="space-y-4">
               {[
                 "Conceitos fundamentais de IA sem complicações.",
                 "Como usar o ChatGPT e Anthropic de forma profissional.",
                 "Criação de imagens incríveis com Midjourney e DALL-E.",
                 "Automação de tarefas repetitivas do dia a dia.",
                 "Melhores ferramentas de IA para cada tipo de negócio.",
                 "Prompt Engineering: A arte de falar com as máquinas.",
                 "Segurança e Ética no uso das novas tecnologias."
               ].map((item, idx) => (
                 <li key={idx} className="flex gap-4 items-center text-lg text-slate-700 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                   <div className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center">
                     <CheckCircle size={16} className="text-emerald-600" />
                   </div>
                   {item}
                 </li>
               ))}
             </ul>
           </div>
        </div>
      </Section>

      {/* 5. FOR WHOM IS THIS */}
      <Section>
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Para quem é este e-book?</h2>
          <div className="w-20 h-1.5 bg-indigo-600 mx-auto rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: "Iniciantes", desc: "Quem está começando do zero absoluto e quer entender o básico.", icon: <Users /> },
            { title: "Empreendedores", desc: "Donos de negócios que querem escalar seus resultados com IA.", icon: <Rocket /> },
            { title: "Estudantes", desc: "Jovens que querem se destacar no mercado de trabalho futuro.", icon: <BookOpen /> },
            { title: "Criativos", desc: "Designers, redatores e artistas que buscam novas ferramentas.", icon: <Lightbulb /> }
          ].map((item, idx) => (
            <div key={idx} className="text-center p-8 rounded-2xl border border-slate-200 hover:border-indigo-300 hover:bg-white hover:shadow-lg transition-all">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold mb-2 text-slate-800">{item.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. OFFER SECTION */}
      <Section id="offer" className="bg-white relative">
        <div className="grid lg:grid-cols-2 gap-12 bg-slate-50 rounded-3xl overflow-hidden shadow-2xl border border-slate-200">
          <div className="p-8 md:p-16 flex flex-col justify-center">
            <span className="text-emerald-600 font-bold tracking-widest text-sm mb-4">OFERTA ESPECIAL</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Tudo isso por apenas:</h2>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-2xl text-slate-400 line-through">R$ 97,00</span>
              <span className="text-5xl md:text-7xl font-black text-indigo-600">R$ 47,00</span>
            </div>
            
            <div className="space-y-4 mb-10">
              {[
                "E-book 'Domine a IA Antes de Todo Mundo' (Digital)",
                "Bônus #1: Guia de Prompts Prontos",
                "Bônus #2: Lista de 50+ Ferramentas Gratuitas",
                "Acesso Vitalício ao Conteúdo",
                "Garantia Incondicional de 7 Dias"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle className="text-emerald-500 flex-shrink-0" size={20} />
                  {item}
                </div>
              ))}
            </div>
            
            <Button variant="primary" className="w-full text-xl py-6 rounded-2xl shadow-indigo-200">
              SIM! QUERO COMPRAR AGORA <Rocket size={24} />
            </Button>
            
            <div className="mt-8 flex items-center justify-center gap-6">
              <ShieldCheck className="text-slate-400" size={32} />
              <div className="text-left">
                <p className="text-sm font-bold text-slate-800 uppercase tracking-tighter">Compra 100% Segura</p>
                <p className="text-xs text-slate-500">Seu acesso será liberado imediatamente.</p>
              </div>
            </div>
          </div>
          <div className="bg-indigo-600 hidden lg:flex items-center justify-center p-12">
            <div className="relative group">
              <img 
                src={images.ebook} 
                alt="Capa do E-book" 
                className="rounded-lg shadow-2xl transform group-hover:rotate-2 transition-transform duration-500 max-h-[500px]"
              />
              <div className="absolute -bottom-10 -right-10 bg-white p-6 rounded-2xl shadow-xl border border-indigo-100 animate-bounce">
                <p className="text-indigo-600 font-black text-3xl">70% OFF</p>
                <p className="text-slate-500 text-xs font-bold text-center">SÓ HOJE</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 9. FAQ SECTION */}
      <Section className="bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-12">Dúvidas Frequentes</h2>
          <div className="space-y-4">
            <FAQItem 
              question="Preciso saber programar para entender o e-book?" 
              answer="Absolutamente não! O e-book foi escrito pensando em quem não entende nada de código." 
            />
            <FAQItem 
              question="Tenho alguma garantia?" 
              answer="Sim! Oferecemos 7 dias de garantia incondicional." 
            />
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-slate-900 py-12 px-6 text-center text-slate-500 text-sm relative">
        <div className="max-w-7xl mx-auto">
          <p className="mb-4">© 2024 IA MASTERY - Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6 mb-8">
            <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <button 
              onClick={() => setShowAdminModal(true)} 
              className="text-slate-700 hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              <Lock size={12} /> Admin
            </button>
          </div>
        </div>
      </footer>

      {/* --- ADMIN MODAL / SYSTEM --- */}
      <AnimatePresence>
        {showAdminModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isLoggedIn && setShowAdminModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
            >
              {/* Login Form */}
              {!isLoggedIn ? (
                <div className="p-10">
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-2">
                      <Lock className="text-indigo-600" />
                      <h3 className="text-2xl font-bold text-slate-800">Login Admin</h3>
                    </div>
                    <button onClick={() => setShowAdminModal(false)} className="text-slate-400 hover:text-slate-600">
                      <X size={24} />
                    </button>
                  </div>
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Usuário</label>
                      <input 
                        type="text" 
                        value={user}
                        onChange={(e) => setUser(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        placeholder="Ex: admin"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Senha</label>
                      <input 
                        type="password" 
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                        placeholder="••••••••"
                      />
                    </div>
                    {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
                    <Button type="submit" className="w-full py-4">ENTRAR NO PAINEL</Button>
                  </form>
                  <p className="mt-6 text-center text-slate-400 text-xs">Uso exclusivo do proprietário do site.</p>
                </div>
              ) : (
                /* Admin Dashboard */
                <div className="max-h-[90vh] overflow-y-auto">
                  <div className="sticky top-0 bg-white border-b border-slate-100 p-8 flex justify-between items-center z-10">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800">Painel de Imagens</h3>
                      <p className="text-slate-500 text-sm">Altere as imagens da página em tempo real.</p>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setIsLoggedIn(false)} 
                        className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                        title="Logout"
                      >
                        <LogOut size={20} />
                      </button>
                      <button onClick={() => setShowAdminModal(false)} className="p-2 text-slate-400 hover:text-slate-600">
                        <X size={24} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-8 space-y-8">
                    {[
                      { id: 'hero', label: 'Imagem Principal (Hero)', current: images.hero },
                      { id: 'problem', label: 'Imagem Seção Problema', current: images.problem },
                      { id: 'learn', label: 'Imagem Seção Aprendizado', current: images.learn },
                      { id: 'ebook', label: 'Mockup do E-book', current: images.ebook },
                    ].map((item) => (
                      <div key={item.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <label className="block text-sm font-bold text-slate-700 mb-4">{item.label}</label>
                        <div className="flex items-center gap-6">
                          <img src={item.current} className="w-24 h-24 rounded-lg object-cover border border-slate-200 shadow-sm bg-white" alt="Preview" />
                          <div className="flex-1">
                            <label className="flex flex-col items-center justify-center w-full px-4 py-3 bg-white border border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                              <div className="flex items-center gap-2 text-slate-600 font-medium">
                                <Upload size={18} />
                                <span className="text-sm">Fazer Upload (PNG/JPG)</span>
                              </div>
                              <input 
                                type="file" 
                                className="hidden" 
                                accept="image/*"
                                onChange={(e) => handleImageUpload(e, item.id as keyof PageImages)}
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <div className="pt-6 border-t border-slate-100 flex flex-col gap-3">
                      <Button onClick={() => setShowAdminModal(false)} variant="primary" className="w-full">
                        SALVAR E FECHAR
                      </Button>
                      <button 
                        onClick={resetImages}
                        className="text-red-500 text-sm font-bold hover:underline py-2"
                      >
                        RESETER TODAS AS IMAGENS PARA O PADRÃO
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Sticky Bottom Bar on Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-40 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
         <Button onClick={scrollToOffer} variant="primary" className="w-full !py-4 shadow-none">
           GARANTIR MINHA VAGA
         </Button>
      </div>
    </div>
  );
};

export default App;
