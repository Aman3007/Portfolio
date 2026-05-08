"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar, CheckCircle2 } from "lucide-react";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { Card } from "@/components/ui/card";

export const Education = () => {
  return (
    <section id="education" className="py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-gradient w-fit"
            >
              Education & Certifications
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 w-20 bg-primary rounded-full origin-left"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <GraduationCap className="text-primary" /> Education
              </h3>
              <Card className="glass-card p-8 border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <GraduationCap size={120} />
                </div>
                
                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="text-xl font-bold text-primary">{PORTFOLIO_DATA.education.degree}</h4>
                    <p className="text-lg font-medium">{PORTFOLIO_DATA.education.institution}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-6">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar size={18} />
                      <span>{PORTFOLIO_DATA.education.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Award size={18} />
                      <span>GPA: {PORTFOLIO_DATA.education.gpa}</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground leading-relaxed pt-2">
                    Focused on analytical problem solving and technical fundamentals during my undergraduate studies at DTU.
                  </p>
                </div>
              </Card>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <Award className="text-primary" /> Certifications
              </h3>
              <div className="flex flex-col gap-4">
                {PORTFOLIO_DATA.certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="glass-card p-5 border-white/5 flex items-center gap-4 group hover:bg-primary/5 transition-colors">
                      <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <CheckCircle2 size={20} />
                      </div>
                      <span className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {cert}
                      </span>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
