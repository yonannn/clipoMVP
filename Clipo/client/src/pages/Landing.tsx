import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Video, TrendingUp, ShieldCheck } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-body">
      {/* Navbar */}
      <nav className="border-b border-border/40 bg-background/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
              C
            </div>
            <span className="text-2xl font-display font-bold text-gradient">Clipo</span>
          </div>
          
          <div className="flex items-center gap-4">
            <a href="/api/login">
              <Button variant="ghost" className="font-semibold hover:bg-white/5">Log in</Button>
            </a>
            <a href="/api/login">
              <Button className="btn-gradient font-bold rounded-full px-6">
                Get Started
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col">
        <section className="py-24 md:py-32 lg:py-40 px-6 relative overflow-hidden">
          {/* Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-3xl opacity-30 pointer-events-none" />
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6 inline-block">
                Web3 Content Marketplace
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-tight mb-8">
                Where <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-accent">Clippers</span> Meet <span className="text-white">Brands</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Showcase your edits, build your reputation, and get hired by top Web3 protocols. The decentralized creative economy starts here.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a href="/api/login">
                  <Button size="lg" className="btn-gradient text-lg px-8 py-6 rounded-full w-full sm:w-auto">
                    Start Creating <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </a>
                <a href="/api/login">
                  <Button size="lg" variant="outline" className="bg-transparent border-white/20 hover:bg-white/5 text-lg px-8 py-6 rounded-full w-full sm:w-auto">
                    I'm a Brand
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-black/20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Video,
                  title: "Showcase Work",
                  desc: "Build a stunning portfolio of your best clips and edits."
                },
                {
                  icon: TrendingUp,
                  title: "Get Ranked",
                  desc: "Earn reputation scores based on verified brand reviews."
                },
                {
                  icon: ShieldCheck,
                  title: "Verified Gigs",
                  desc: "Connect securely with legitimate Web3 projects and brands."
                }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-2xl hover:border-primary/50 transition-colors"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold font-display mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-white/5 bg-background">
        <p>&copy; {new Date().getFullYear()} Clipo. All rights reserved.</p>
      </footer>
    </div>
  );
}
