/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Zap, 
  Clock, 
  Heart, 
  ShieldCheck, 
  ChevronRight, 
  Play, 
  CheckCircle2, 
  Lock, 
  MessageSquare,
  Star,
  Award,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [timeLeft, setTimeLeft] = useState(55 * 60);

  const currentDate = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  useEffect(() => {
    // Forçar a reinjeção do script quando o componente montar
    const injectScript = () => {
      // Remover script antigo se existir para evitar conflitos
      const oldScript = document.querySelector('script[src*="69f93a7a21253d72c776268f"]');
      if (oldScript) oldScript.remove();

      const s = document.createElement("script");
      s.src = "https://scripts.converteai.net/be4f0c53-b03c-44e1-b1ce-f562e8d3429a/players/69f93a7a21253d72c776268f/v4/player.js";
      s.async = true;
      document.head.appendChild(s);
    };

    // Pequeno delay para garantir que o elemento vturb-smartplayer já está no DOM do React
    const timer = setTimeout(injectScript, 500);

    const handleScroll = () => {
      if (window.scrollY > 800) {
        setShowStickyCTA(true);
      } else {
        setShowStickyCTA(false);
      }
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const CHECKOUT_URL = 'https://pay.tutora.co.mz/35e636955a074f1a9b4ad8aaf85d9b6a';

  const scrollToOffer = () => {
    window.open(CHECKOUT_URL, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-red-500 selection:text-white">
      {/* Header */}
      <header className="py-6 px-4 border-b border-white/5 bg-black/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-red-500 fill-red-500" />
            <span className="text-xl font-bold tracking-tighter uppercase">Manual da Potência Máxima</span>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-12 pb-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest uppercase bg-red-500/10 text-red-500 rounded-full border border-red-500/20">
                Atenção: Método Exclusivo para Homens
              </span>
              <h1 className="text-4xl md:text-6xl lg:text-5xl font-extrabold leading-[1.15] mb-8 tracking-tighter max-w-4xl mx-auto">
                <span className="text-white block mb-2">Sim! Você pode</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 font-black">
                  Aumentar sua Potência
                </span>, 
                <span className="italic font-bold"> durar mais</span> sem ejacular e aumentar seus 
                <span className="text-red-500"> níveis de prazer durante o sexo</span>.
              </h1>
              <div className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed border-l-2 border-red-500/50 pl-6 text-left md:text-center md:border-l-0 md:pl-0">
                Assista ao vídeo abaixo até o final e <span className="text-white font-bold underline decoration-red-500 underline-offset-4">descubra como</span>.
              </div>

              {/* Urgency Section */}
              <div className="mb-8 p-4 bg-red-600/10 border border-red-500/20 rounded-xl">
                <p className="text-red-500 font-bold mb-2">
                  ESTA OFERTA TERMINA HOJE (<span className="uppercase text-white">{currentDate}</span>)
                </p>
                <div className="flex items-center justify-center gap-2">
                  <Clock className="w-5 h-5 text-red-500 animate-pulse" />
                  <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Tempo restante:</span>
                  <span className="text-2xl font-black tabular-nums">
                    {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{(timeLeft % 60).toString().padStart(2, '0')}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-4xl mx-auto bg-black rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(239,68,68,0.2)] mb-12"
            >
              <div 
                className="w-full aspect-video"
                dangerouslySetInnerHTML={{ 
                  __html: '<vturb-smartplayer id="vid-69f93a7a21253d72c776268f" style="display: block; margin: 0 auto; width: 100%; "></vturb-smartplayer>' 
                }} 
              />
            </motion.div>


          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 px-4 bg-white/[0.02] border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">O Que Você Vai <span className="text-red-500">Transformar</span></h2>
              <p className="text-gray-400">Três pilares fundamentais para sua performance máxima.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: "Potência Explosiva",
                  desc: "Aumente sua virilidade e disposição sexual com técnicas naturais testadas.",
                  color: "from-red-500/20 to-red-500/5",
                  iconColor: "text-red-500"
                },
                {
                  icon: Clock,
                  title: "Controle Total",
                  desc: "Aprenda a durar o tempo que quiser sem a preocupação da ejaculação precoce.",
                  color: "from-blue-500/20 to-blue-500/5",
                  iconColor: "text-blue-500"
                },
                {
                  icon: Heart,
                  title: "Prazer Intenso",
                  desc: "Descubra como elevar o nível de sensibilidade e prazer para você e sua parceira.",
                  color: "from-emerald-500/20 to-emerald-500/5",
                  iconColor: "text-emerald-500"
                }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`p-10 rounded-2xl bg-gradient-to-br ${item.color} border border-white/5 relative overflow-hidden group`}
                >
                  <div className="relative z-10">
                    <item.icon className={`w-12 h-12 ${item.iconColor} mb-6`} />
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <item.icon className="w-24 h-24" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Product Details */}
        <section className="py-24 px-4 overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <span className="text-red-500 font-bold tracking-widest uppercase text-sm">O Guia Definitivo</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-8 leading-tight">Chega de insegurança entre quatro paredes.</h2>
              
              <div className="space-y-6">
                {[
                  "Saiba como melhorar a sua erecção",
                  "Exercícios específicos de controle muscular",
                  "Técnicas para aumentar a sensibilidade do pénis para sentir mais prazer na cama",
                  "Guia de alimentos que turbinam a virilidade",
                  "O segredo para orgasmos mais potentes"
                ].map((text, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-red-500" />
                    </div>
                    <p className="text-gray-300 font-medium text-lg">{text}</p>
                  </motion.div>
                ))}
              </div>

              <button 
                onClick={scrollToOffer}
                className="mt-12 flex items-center gap-2 text-white font-bold group"
              >
                QUERO O MANUAL AGORA <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="flex-1 relative">
              <div className="absolute inset-0 bg-red-600 blur-[120px] opacity-20 rounded-full" />
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                className="relative z-10 bg-gradient-to-br from-gray-800 to-gray-950 border border-white/10 p-2 rounded-3xl shadow-2xl"
              >
                <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-black flex flex-col items-center justify-center p-8 text-center border border-white/5">
                  <Zap className="w-20 h-20 text-red-500 mb-6 drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]" />
                  <h3 className="text-4xl font-black uppercase tracking-tighter mb-2">Manual da</h3>
                  <h3 className="text-5xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-red-500 to-red-600 mb-6">Potência Máxima</h3>
                  <div className="w-16 h-1 bg-red-500 mb-6" />
                  <p className="text-gray-500 uppercase tracking-[0.3em] font-bold text-xs">O SEGREDO DA PERFORMANCE MASCULINA</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 px-4 bg-zinc-950">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">O Que Dizem os <span className="text-red-500">Usuários</span></h2>
              <p className="text-gray-400 tracking-wide uppercase text-sm font-bold">Resultados Reais de Pessoas Comuns</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  name: "João Matusse", 
                  role: "Empresário, 42 anos", 
                  text: "Mudou completamente minha confiança. Minha esposa percebeu a diferença logo na primeira semana. Recomendo demais!",
                  stars: 5
                },
                { 
                  name: "Arlindo Manjate", 
                  role: "Advogado, 31 anos", 
                  text: "As técnicas de controle são o que eu realmente precisava. Consigo durar o tempo que eu quiser agora sem esforço.",
                  stars: 5
                },
                { 
                  name: "Wilson dos Santos", 
                  role: "Vendedor, 54 anos", 
                  text: "Pensei que nunca mais teria a disposição de quando era mais novo. O manual me provou o contrário. Sensacional.",
                  stars: 5
                }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-2xl bg-white/[0.02] border border-white/5">
                  <div className="flex gap-1 mb-4">
                    {[...Array(item.stars)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />)}
                  </div>
                  <p className="text-gray-300 italic mb-6">"{item.text}"</p>
                  <div>
                    <p className="font-bold">{item.name}</p>
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">{item.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing / Offer Section */}
        <section id="oferta" className="py-24 px-4 bg-gradient-to-b from-[#050505] to-red-950/20 border-t border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-black/40 backdrop-blur-2xl border border-red-500/30 rounded-[2.5rem] p-8 md:p-16 shadow-[0_0_100px_rgba(239,68,68,0.1)] relative"
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-red-600 rounded-full text-sm font-black uppercase tracking-widest shadow-lg shadow-red-600/40">
                Oferta Exclusiva por Tempo Limitado
              </div>

              <h2 className="text-4xl md:text-6xl font-bold mb-4">Acesso <span className="text-red-500">Vitalício</span></h2>
              <p className="text-gray-400 mb-10 max-w-md mx-auto">Receba agora o acesso completo ao Manual da Potência Máxima.</p>

              <div className="flex flex-col items-center justify-center mb-10">
                <span className="text-gray-500 line-through text-lg">De 1.997 MT</span>
                <div className="flex items-start justify-center gap-1">
                  <div className="flex flex-col items-end pt-4">
                    <span className="text-xs md:text-sm font-bold text-white uppercase tracking-widest leading-none mb-1">Apenas</span>
                  </div>
                  <span className="text-8xl md:text-9xl font-black text-white tracking-tighter">227</span>
                  <span className="text-2xl mt-4 font-bold text-white pl-2">MT</span>
                </div>
                <p className="text-emerald-500 font-bold uppercase tracking-widest text-sm mt-2">Pagamento Único</p>
              </div>

              <button 
                onClick={scrollToOffer}
                className="group relative w-full py-6 text-2xl font-black text-white bg-red-600 rounded-2xl hover:bg-red-700 transition-all shadow-[0_15px_30px_rgba(239,68,68,0.3)] hover:-translate-y-1 mb-8 overflow-hidden"
              >
                 <span className="relative z-10 flex items-center justify-center gap-3">
                  QUERO O MANUAL AGORA <ArrowRight className="w-8 h-8" />
                 </span>
                 <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </button>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[10px] md:text-xs text-gray-500 font-bold uppercase tracking-widest">
                <div className="flex flex-col items-center gap-2">
                  <Award className="w-6 h-6 text-red-500" />
                  Garantia 30 Dias
                </div>
                <div className="flex flex-col items-center gap-2">
                  <ShieldCheck className="w-6 h-6 text-red-500" />
                  Checkout Seguro
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Lock className="w-6 h-6 text-red-500" />
                  Dados Protegidos
                </div>
                <div className="flex flex-col items-center gap-2">
                  <MessageSquare className="w-6 h-6 text-red-500" />
                  Suporte 24/7
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="py-24 px-4 bg-white/[0.01]">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-zinc-900/50 p-10 rounded-3xl border border-white/5">
            <div className="w-32 h-32 md:w-48 md:h-48 flex-shrink-0">
              <img 
                src="https://cdn-icons-png.flaticon.com/512/126/126162.png" 
                alt="30 Day Guarantee" 
                className="w-full h-full object-contain brightness-0 invert opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-4">Garantia Blindada de <span className="text-red-500">30 Dias</span></h2>
              <p className="text-gray-400 leading-relaxed text-lg italic">
                Você tem uma garantia de 30 dias com direito de pedir o reembolso
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight">Perguntas <span className="text-red-500">Frequentes</span></h2>
            
            <div className="space-y-4">
              {[
                { q: "Como receberei o conteúdo?", a: "O acesso é imediato logo após a confirmação do pagamento. Você receberá o Manual da Potência Máxima directamente no seu e-mail" },
                { q: "O manual é discreto?", a: "Totalmente. A fatura do cartão aparecerá com um nome genérico e todo o acesso é online e privado." },
                { q: "As técnicas são seguras?", a: "Sim, todas as técnicas são baseadas em fisiologia e métodos naturais, sem uso de substâncias químicas perigosas." },
                { q: "Quanto tempo para ver resultados?", a: "Muitos relatam melhora na disposição e controle já nos primeiros dias, mas a consistência nas técnicas é o segredo para a potência máxima. Contudo, as receitas dão um efeito quase que instantâneo" }
              ].map((item, i) => (
                <details key={i} className="group bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
                  <summary className="p-6 cursor-pointer flex items-center justify-between font-bold text-lg list-none">
                    {item.q}
                    <div className="w-6 h-6 rounded-full border border-white/20 flex items-center justify-center group-open:rotate-180 transition-transform">
                      <ChevronRight className="w-4 h-4 rotate-90" />
                    </div>
                  </summary>
                  <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 bg-black/20">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="w-6 h-6 text-red-500 fill-red-500" />
            <span className="text-sm font-bold tracking-tighter uppercase">Manual da Potência Máxima</span>
          </div>
          <p className="text-[10px] md:text-xs text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
            © 2026 Manual da Potência Máxima. Todos os direitos reservados. 
            <br />
            Este produto não substitui o aconselhamento médico profissional. Os resultados podem variar de pessoa para pessoa.
          </p>
          <div className="flex justify-center gap-6 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-red-500 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-red-500 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-red-500 transition-colors">Contato</a>
          </div>
        </div>
      </footer>

      {/* Sticky CTA (Mobile/Scroll) */}
      <AnimatePresence>
        {showStickyCTA && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 p-4 z-[60] md:hidden"
          >
            <button 
              onClick={scrollToOffer}
              className="w-full py-4 bg-red-600 text-white font-black rounded-xl shadow-2xl flex items-center justify-center gap-2"
            >
              OBTER ACESSO AGORA <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
