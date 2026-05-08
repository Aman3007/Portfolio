"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { Badge } from "@/components/ui/badge";

export const Experience = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-gradient w-fit"
            >
              Professional Experience
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 w-20 bg-primary rounded-full origin-left"
            />
          </div>

          <div className="relative flex flex-col gap-12">
            {/* Timeline Line */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 w-0.5 bg-gradient-to-b from-primary via-purple-500 to-transparent z-0 hidden md:block"
            />

            {PORTFOLIO_DATA.experience.map((exp, index) => (
              <div
                key={index}
                className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0"
              >
                {/* Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                  className="absolute left-[-11px] md:left-1/2 md:-translate-x-1/2 top-0 w-6 h-6 rounded-full bg-background border-4 border-primary z-10"
                />

                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="w-full md:w-[45%] flex flex-col gap-4 order-2 md:order-1"
                >
                  <div className="glass-card p-6 rounded-2xl border-white/5 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                      <Briefcase size={80} />
                    </div>
                    
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h3 className="text-2xl font-bold text-primary">{exp.role}</h3>
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                          {exp.duration}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground font-medium">
                        <span className="text-foreground">{exp.company}</span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.1 }}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <CheckCircle2 size={16} className="text-primary mt-1 shrink-0" />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>

                {/* Empty side for desktop layout */}
                <div className="hidden md:block w-[45%] order-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
