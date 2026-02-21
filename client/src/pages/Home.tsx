import { motion, Variants } from "framer-motion";
import { Layers, Github, Server, Rocket, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  // Particle generation for hero background
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 300 + 50,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 20 + 10
  }));

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-x-hidden text-foreground selection:bg-primary/30">
      
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0 bg-slate-900">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="object-cover w-full h-full opacity-40 blur-[2px] scale-105"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Gradient Overlay for Readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10" />
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
          {particles.map((p) => (
            <div
              key={p.id}
              className="particle"
              style={{
                width: `${p.size}px`,
                height: `${p.size}px`,
                left: `${p.x}%`,
                top: `${p.y}%`,
                animationDelay: `-${p.delay}s`,
                animationDuration: `${p.duration}s`
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-6 text-center mt-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto"
          >
            <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-primary/30 text-sm font-medium text-primary-foreground/80 tracking-wide">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Cyaphire AI v1.0
            </motion.div>
            
            <motion.h1 
              variants={fadeUp}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight text-white drop-shadow-2xl"
              data-testid="hero-title"
            >
              India’s First <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary text-glow">
                AI Deployment Chatbot
              </span>
            </motion.h1>
            
            <motion.p 
              variants={fadeUp}
              className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed"
              data-testid="hero-subtitle"
            >
              Deploy applications through intelligent conversations. From GitHub to production in minutes.
            </motion.p>
            
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="w-full sm:w-auto text-lg h-14 px-8 bg-primary hover:bg-primary/90 text-white rounded-full shadow-[0_0_40px_rgba(15,82,186,0.4)] hover:shadow-[0_0_60px_rgba(15,82,186,0.6)] transition-all duration-300"
                data-testid="button-deploy-now"
              >
                Deploy Now
                <Rocket className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-white/20 text-white hover:bg-white/10 glass transition-all duration-300"
                data-testid="button-view-demo"
              >
                <Play className="mr-2 w-5 h-5" />
                View Demo
              </Button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-white/50"
        >
          <span className="text-sm tracking-widest uppercase mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
        </motion.div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-32 relative z-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" data-testid="section-title-how-it-works">
              How It Works
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto rounded-full shadow-[0_0_15px_rgba(15,82,186,0.6)]" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line for desktop */}
            <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent z-0" />

            {[
              {
                step: "01",
                icon: <Layers className="w-8 h-8 text-blue-400" />,
                title: "Choose Your Stack",
                desc: "Select Vite, React, NodeJS or custom applications."
              },
              {
                step: "02",
                icon: <Github className="w-8 h-8 text-blue-400" />,
                title: "Provide GitHub URL",
                desc: "Paste your repository link directly in the chat."
              },
              {
                step: "03",
                icon: <Server className="w-8 h-8 text-blue-400" />,
                title: "Enter Deployment Port",
                desc: "Configure server port instantly."
              },
              {
                step: "04",
                icon: <Rocket className="w-8 h-8 text-blue-400" />,
                title: "Deploy Instantly",
                desc: "Cyaphire AI builds, containers and launches your app."
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="glass-card group relative overflow-hidden z-10"
                data-testid={`card-step-${item.step}`}
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-transparent transition-all duration-500 rounded-2xl" />
                
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 group-hover:border-primary/50 transition-all duration-300">
                  {item.icon}
                </div>
                
                <div className="text-sm font-bold text-primary/80 tracking-wider mb-2">STEP {item.step}</div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">{item.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 relative z-20">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="glass rounded-[3rem] p-12 md:p-20 text-center max-w-5xl mx-auto border-primary/20 shadow-[0_0_100px_rgba(15,82,186,0.15)] relative overflow-hidden"
          >
            {/* Inner background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,rgba(15,82,186,0.15)_0%,transparent_60%)] pointer-events-none" />

            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight drop-shadow-lg" data-testid="cta-title">
              Launch Production <br className="hidden md:block"/> in Minutes.
            </h2>
            
            <Button 
              size="lg" 
              className="text-lg h-16 px-10 bg-white text-background hover:bg-slate-200 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)] transition-all duration-300 font-bold group"
              data-testid="button-start-deploying"
            >
              Start Deploying
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 border-t border-white/5 relative z-20 bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-500 text-sm font-light tracking-wide" data-testid="footer-text">
            © {new Date().getFullYear()} Cyaphire AI | Made in India
          </p>
        </div>
      </footer>

    </div>
  );
}