"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Send, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full z-0 animate-pulse" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center gap-12">
          <div className="flex flex-col items-center gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold tracking-tight text-gradient"
            >
              Let&apos;s Build Something Together
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-muted-foreground max-w-2xl"
            >
              Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[
              { icon: Phone, label: "Phone", value: PORTFOLIO_DATA.phone, href: `tel:${PORTFOLIO_DATA.phone}` },
              { icon: Mail, label: "Email", value: PORTFOLIO_DATA.email, href: `mailto:${PORTFOLIO_DATA.email}` },
              { icon: GithubIcon, label: "GitHub", value: "Aman3007", href: PORTFOLIO_DATA.github },
              { icon: LinkedinIcon, label: "LinkedIn", value: "Aman Chauhan", href: PORTFOLIO_DATA.linkedin },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  <Card className="glass-card p-6 flex flex-col items-center gap-3 group border-white/5 h-full">
                    <div className="p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                      <item.icon size={24} />
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-sm text-muted-foreground">{item.label}</span>
                      <span className="font-bold group-hover:text-primary transition-colors truncate max-w-full">
                        {item.value}
                      </span>
                    </div>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button size="xl" className="bg-primary hover:bg-primary/90 px-10 rounded-full group" asChild>
              <a href={`mailto:${PORTFOLIO_DATA.email}`} className="flex flex-row items-center justify-center gap-2">
                Send Me an Email <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-background relative z-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="text-xl font-mono font-bold tracking-tighter">
              <span className="text-primary">&lt;</span>
              <span className="text-gradient">Aman</span>
              <span className="text-primary"> /&gt;</span>
            </div>
            <p className="text-sm text-muted-foreground text-center md:text-left">
              Designed & Built by Aman Singh Chauhan
            </p>
          </div>

          <div className="flex items-center gap-6">
             <a href={PORTFOLIO_DATA.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <GithubIcon size={20} />
             </a>
             <a href={PORTFOLIO_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <LinkedinIcon size={20} />
             </a>
          </div>

          <p className="text-sm text-muted-foreground">
            © 2026 Aman Singh Chauhan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
