import { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Zap, 
  TrendingDown, 
  Wrench, 
  ShieldCheck, 
  MapPin, 
  Headset, 
  BatteryCharging, 
  Gauge, 
  Clock, 
  ChevronRight,
  Droplets,
  VolumeX,
  Clock4,
  AlertTriangle,
  CheckCircle2,
  Phone,
  Mail,
  Instagram,
  Youtube,
  Facebook
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const scrollToForm = () => {
    const formEl = document.getElementById("formulario");
    if (formEl) {
      formEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true },
    transition: { staggerChildren: 0.1 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      
      {/* 1. Sticky Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-primary fill-primary" />
            <span className="font-display text-3xl italic tracking-wider uppercase">Voltrix</span>
          </div>
          <Button 
            onClick={scrollToForm}
            className="font-bold font-display uppercase tracking-wide hover:shadow-[0_0_15px_rgba(255,214,10,0.5)] transition-all"
          >
            Quero saber mais
          </Button>
        </div>
      </nav>

      {/* 2. Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              className="max-w-2xl"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                A NOVA ERA DA MOBILIDADE
              </div>
              <h1 className="text-5xl md:text-7xl font-display uppercase leading-[0.9] tracking-wide mb-6">
                Mobilidade elétrica que <span className="text-primary block mt-2">paga por si mesma</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Saia da gasolina. Fuja do trânsito. Veículos elétricos de alta performance para uso urbano, delivery e frotas empresariais.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button 
                  size="lg" 
                  onClick={scrollToForm}
                  className="h-16 px-8 text-lg font-bold font-display uppercase tracking-wide hover:shadow-[0_0_20px_rgba(255,214,10,0.6)] transition-all"
                >
                  Garantir minha Voltrix
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-border">
                    <TrendingDown className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">Economia de até<br/>R$ 1.200/mês</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-card flex items-center justify-center border border-border">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium">Garantia total de<br/>12 meses</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="relative lg:h-[600px] flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-50 rounded-full blur-3xl"></div>
              <img 
                src="/images/hero.png" 
                alt="Voltrix Electric Motorcycle" 
                className="relative z-10 w-full max-w-lg object-contain drop-shadow-2xl"
              />
              {/* Decorative elements */}
              <div className="absolute top-1/4 right-0 w-24 h-1 bg-primary transform rotate-45 -z-10"></div>
              <div className="absolute bottom-1/4 left-10 w-32 h-1 bg-primary transform -rotate-12 -z-10"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Logos */}
      <section className="py-10 border-y border-border bg-card/50">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground font-semibold uppercase tracking-widest mb-6">
            Empresas que já confiam na Voltrix
          </p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            {/* Simple geometric placeholders to represent logos */}
            <div className="flex items-center gap-2 text-xl font-display tracking-widest"><div className="w-6 h-6 bg-current rounded-sm"></div> LOGIPRO</div>
            <div className="flex items-center gap-2 text-xl font-display tracking-widest"><div className="w-6 h-6 border-2 border-current rounded-full"></div> RAPIDENTREGA</div>
            <div className="flex items-center gap-2 text-xl font-display tracking-widest"><div className="w-6 h-6 bg-current rotate-45"></div> URBANX</div>
            <div className="flex items-center gap-2 text-xl font-display tracking-widest"><div className="w-8 h-4 bg-current"></div> FOODFLUX</div>
            <div className="flex items-center gap-2 text-xl font-display tracking-widest"><div className="w-6 h-6 border-l-4 border-b-4 border-current"></div> VELOX</div>
          </div>
        </div>
      </section>

      {/* 4. Pain Points */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center max-w-3xl mx-auto mb-16"
            {...fadeIn}
          >
            <h2 className="text-4xl md:text-5xl font-display uppercase leading-none mb-6">
              A combustão está <span className="text-destructive">quebrando seu caixa</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Todo dia que você liga um motor a gasolina, você perde dinheiro. A conta não fecha mais.
            </p>
          </motion.div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-destructive/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
              <Droplets className="w-12 h-12 text-destructive mb-6" />
              <h3 className="text-xl font-bold mb-3">Gasolina nas Alturas</h3>
              <p className="text-muted-foreground">Preço do combustível imprevisível. Você trabalha para pagar o posto e sua margem de lucro desaparece no tanque.</p>
            </motion.div>

            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
              <AlertTriangle className="w-12 h-12 text-orange-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Manutenção Constante</h3>
              <p className="text-muted-foreground">Troca de óleo, filtro, relação, vela. Veículos a combustão têm centenas de peças móveis prontas para quebrar.</p>
            </motion.div>

            <motion.div variants={fadeIn} className="bg-card border border-border p-8 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
              <VolumeX className="w-12 h-12 text-yellow-500 mb-6" />
              <h3 className="text-xl font-bold mb-3">Barulho e Estresse</h3>
              <p className="text-muted-foreground">Horas no trânsito vibrando e respirando fumaça acabam com a sua energia. O desgaste físico é real.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. How it works */}
      <section className="py-24 bg-card/30 border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-display uppercase leading-none mb-6">
              Como começar a economizar
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Processo simples, rápido e sem burocracia. Do clique até a rua em tempo recorde.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-0.5 bg-border -translate-y-1/2 z-0"></div>
            
            {[
              { num: "1", title: "Preencha o formulário", desc: "Leve menos de 1 minuto para nos dizer o que você precisa." },
              { num: "2", title: "Fale com um especialista", desc: "Receba uma proposta personalizada e tire todas as dúvidas." },
              { num: "3", title: "Receba sua Voltrix", desc: "Entregamos pronta para rodar. É só ligar e acelerar." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                className="relative z-10 flex flex-col items-center text-center bg-background p-8 rounded-xl border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="w-16 h-16 bg-primary text-primary-foreground font-display text-3xl flex items-center justify-center rounded-full mb-6 shadow-[0_0_15px_rgba(255,214,10,0.4)]">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Products */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-display uppercase leading-none mb-6">
              A máquina certa para o seu corre
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <motion.div 
              className="bg-card border border-border rounded-xl overflow-hidden group flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="h-64 bg-secondary p-6 relative flex items-center justify-center">
                <img src="/images/product-moto.png" alt="Moto Elétrica" className="w-full h-full object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
                  Mais vendida
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-display uppercase tracking-wide mb-2">Moto Voltrix V1</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">Perfeita para trajetos longos e uso diário intenso com conforto e estabilidade.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8 flex-grow">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><BatteryCharging className="w-4 h-4"/> Autonomia</div>
                    <div className="font-bold">Até 120km</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><Gauge className="w-4 h-4"/> Velocidade</div>
                    <div className="font-bold">85 km/h</div>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors" onClick={scrollToForm}>
                  Ver detalhes
                </Button>
              </div>
            </motion.div>

            {/* Product 2 */}
            <motion.div 
              className="bg-card border border-border rounded-xl overflow-hidden group flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="h-64 bg-secondary p-6 relative flex items-center justify-center">
                <img src="/images/product-scooter.png" alt="Patinete Elétrico" className="w-full h-full object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-display uppercase tracking-wide mb-2">Scooter S-Pro</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">Agilidade máxima para curtas distâncias. Dobre e leve para qualquer lugar.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8 flex-grow">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><BatteryCharging className="w-4 h-4"/> Autonomia</div>
                    <div className="font-bold">Até 45km</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><Gauge className="w-4 h-4"/> Velocidade</div>
                    <div className="font-bold">35 km/h</div>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors" onClick={scrollToForm}>
                  Ver detalhes
                </Button>
              </div>
            </motion.div>

            {/* Product 3 */}
            <motion.div 
              className="bg-card border border-border rounded-xl overflow-hidden group flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div className="h-64 bg-secondary p-6 relative flex items-center justify-center">
                <img src="/images/product-bike.png" alt="Bike Cargo" className="w-full h-full object-contain mix-blend-screen transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-display uppercase tracking-wide mb-2">Cargo C1</h3>
                <p className="text-muted-foreground mb-6 line-clamp-2">A força de trabalho para entregas pesadas. Sem CNH, sem IPVA, muito lucro.</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8 flex-grow">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><BatteryCharging className="w-4 h-4"/> Autonomia</div>
                    <div className="font-bold">Até 80km</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1 flex items-center gap-1"><Wrench className="w-4 h-4"/> Carga</div>
                    <div className="font-bold">Até 150kg</div>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors" onClick={scrollToForm}>
                  Ver detalhes
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. Benefits */}
      <section className="py-24 bg-card/50 border-y border-border">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-display uppercase leading-none mb-6">
              Por que escolher a Voltrix
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: TrendingDown, title: "Economia Real", desc: "Custos de recarga até 90% menores que abastecer com gasolina." },
              { icon: Zap, title: "Zero Emissão", desc: "Não emite gases poluentes. Bom para você, bom para a cidade." },
              { icon: Wrench, title: "Manutenção Mínima", desc: "Motor elétrico quase não tem peças móveis. Adeus troca de óleo." },
              { icon: ShieldCheck, title: "Sem Licenciamento*", desc: "Diversos modelos não exigem emplacamento ou IPVA." },
              { icon: Headset, title: "Suporte 7 dias", desc: "Assistência técnica rápida. Se quebrar, nós resolvemos." },
              { icon: MapPin, title: "Entrega Brasil", desc: "Enviamos sua Voltrix para qualquer estado com segurança." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                className="bg-background p-6 rounded-xl border border-border flex items-start gap-4"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="bg-primary/10 p-3 rounded-lg text-primary shrink-0">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold mb-1 text-lg">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Impact Numbers */}
      <section className="py-24 bg-black relative overflow-hidden border-y border-primary/20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[200px] bg-primary/20 blur-[100px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { value: "+2.000", label: "Clientes Ativos" },
              { value: "R$ 1.2K", label: "Economia média/mês" },
              { value: "98%", label: "Taxa de Satisfação" },
              { value: "12", label: "Meses de Garantia" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-4xl md:text-6xl font-display text-primary tracking-wider mb-2">{stat.value}</div>
                <div className="text-gray-400 font-medium uppercase tracking-wide text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div className="text-center mb-16" {...fadeIn}>
            <h2 className="text-4xl md:text-5xl font-display uppercase leading-none mb-6">
              Quem usa, não volta pra gasolina
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Troquei minha moto 150cc pela V1. A prestação da Voltrix se paga só com o que eu deixei de gastar no posto de gasolina. É absurdo.",
                name: "Carlos Eduardo",
                role: "Entregador",
                city: "São Paulo, SP",
                img: "/images/avatar-1.png"
              },
              {
                quote: "Comprei o patinete para ir da loja até minha casa. Não pego mais trânsito, não pago estacionamento e chego sempre sorrindo no trabalho.",
                name: "Mariana Costa",
                role: "Dona de Pet Shop",
                city: "Curitiba, PR",
                img: "/images/avatar-2.png"
              },
              {
                quote: "Substituímos 5 motos da nossa frota por elétricas. O custo de manutenção caiu a quase zero. A plataforma é confiável e as motos aguentam o tranco.",
                name: "Roberto Silva",
                role: "Gestor de Frota",
                city: "Belo Horizonte, MG",
                img: "/images/avatar-3.png"
              }
            ].map((t, i) => (
              <motion.div 
                key={i}
                className="bg-card p-8 rounded-xl border border-border flex flex-col"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
              >
                <div className="flex gap-1 mb-6 text-primary">
                  {[1,2,3,4,5].map(star => <Zap key={star} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-muted-foreground italic mb-8 flex-grow leading-relaxed">"{t.quote}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={t.img} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary/20" />
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.role} • {t.city}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Form Section */}
      <section id="formulario" className="py-24 bg-primary relative">
        <div className="absolute inset-0 bg-black/5 mix-blend-overlay pointer-events-none"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto bg-black text-white rounded-2xl shadow-2xl overflow-hidden grid md:grid-cols-2">
            <div className="p-10 md:p-12 flex flex-col justify-center border-r border-white/10">
              <h2 className="text-4xl md:text-5xl font-display uppercase leading-none mb-6">
                Pronto para a evolução?
              </h2>
              <p className="text-gray-400 text-lg mb-8">
                Deixe seus dados e nosso time entrará em contato em até 24h com a melhor solução para o seu perfil.
              </p>
              
              <div className="space-y-6 mt-auto">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Sem compromisso</h4>
                    <p className="text-sm text-gray-400">Orçamento 100% gratuito</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Resposta rápida</h4>
                    <p className="text-sm text-gray-400">Prioridade no WhatsApp</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-2 sm:p-6 md:p-8 bg-card border-l border-border/50 text-foreground">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <motion.div className="text-center mb-16" {...fadeIn}>
            <h2 className="text-4xl font-display uppercase leading-none mb-6">
              Dúvidas Frequentes
            </h2>
          </motion.div>

          <Accordion type="single" collapsible className="w-full">
            {[
              {
                q: "Quanto custa carregar uma bateria?",
                a: "Muito pouco! Em média, uma carga completa que roda até 80km consome cerca de R$ 1,50 a R$ 2,50 na conta de luz, dependendo da sua região."
              },
              {
                q: "Precisa de CNH para dirigir?",
                a: "Depende do modelo. Nossos patinetes e bikes elétricas não exigem CNH. Já as motos elétricas mais potentes exigem CNH categoria A ou ACC (Autorização para Conduzir Ciclomotor)."
              },
              {
                q: "Funciona bem para delivery?",
                a: "Sim! Temos modelos desenvolvidos especificamente para delivery, com maior capacidade de carga, baterias de longa duração e baús adaptáveis. A economia gerada aumenta direto o seu lucro diário."
              },
              {
                q: "Como é feita a manutenção?",
                a: "A manutenção é mínima comparada a veículos a combustão. Você só se preocupa com freios, pneus e itens de desgaste natural. Temos rede credenciada nas principais capitais."
              },
              {
                q: "As baterias viciam?",
                a: "Não. Utilizamos baterias de lítio de última geração que não sofrem do 'efeito memória'. A vida útil média é de 1.500 a 2.000 ciclos de carga completa."
              },
              {
                q: "Vocês entregam em todo o Brasil?",
                a: "Sim, enviamos por transportadoras parceiras especializadas para todas as regiões do Brasil. Consulte o valor do frete com nossos especialistas."
              },
              {
                q: "Qual a forma de pagamento?",
                a: "Aceitamos Pix, cartão de crédito em até 12x, financiamento bancário e consórcio para veículos elétricos."
              }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left text-lg font-medium hover:text-primary transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 12. Final CTA */}
      <section className="py-24 bg-card border-t border-border text-center">
        <div className="container mx-auto px-4 max-w-4xl">
          <Zap className="w-16 h-16 text-primary mx-auto mb-8" />
          <h2 className="text-5xl md:text-7xl font-display uppercase leading-none mb-8">
            O futuro não espera. <br/>Acelere agora.
          </h2>
          <Button 
            size="lg" 
            onClick={scrollToForm}
            className="h-16 px-10 text-xl font-bold font-display uppercase tracking-wide hover:shadow-[0_0_30px_rgba(255,214,10,0.6)] transition-all"
          >
            Falar com um Especialista
          </Button>
        </div>
      </section>

      {/* 13. Footer */}
      <footer className="bg-background border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="w-8 h-8 text-primary fill-primary" />
                <span className="font-display text-3xl italic tracking-wider uppercase">Voltrix</span>
              </div>
              <p className="text-muted-foreground max-w-sm mb-6">
                Acelerando a transição para a mobilidade elétrica no Brasil. Economia, performance e sustentabilidade.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:text-primary hover:border-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:text-primary hover:border-primary transition-colors">
                  <Youtube className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:text-primary hover:border-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Contato</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  (11) 99999-9999
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  contato@voltrix.com.br
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                  Av. Paulista, 1000<br/>São Paulo - SP
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 uppercase tracking-wider text-sm">Links Úteis</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><button onClick={scrollToForm} className="hover:text-primary transition-colors">Modelos</button></li>
                <li><button onClick={scrollToForm} className="hover:text-primary transition-colors">Para Delivery</button></li>
                <li><button onClick={scrollToForm} className="hover:text-primary transition-colors">Frotas Corporativas</button></li>
                <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Voltrix Mobilidade Elétrica. Todos os direitos reservados.</p>
            <p>CNPJ: 00.000.000/0001-00</p>
          </div>
        </div>
      </footer>
    </div>
  );
}