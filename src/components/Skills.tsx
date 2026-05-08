"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { Code2, Globe, Database, Layout, Wrench } from "lucide-react";

const iconMap: Record<string, any> = {
  "Core Competencies": Globe,
  "Languages": Code2,
  "Frontend": Layout,
  "Backend & Databases": Database,
  "Tools & Platforms": Wrench,
};

export const Skills = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-gradient w-fit"
            >
              Technical Arsenal
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 w-20 bg-primary rounded-full origin-left"
            />
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {PORTFOLIO_DATA.skills.map((skillGroup, index) => {
              const Icon = iconMap[skillGroup.category] || Code2;
              return (
                <motion.div key={index} variants={item}>
                  <Card className="glass-card h-full p-6 flex flex-col gap-6 group">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
                        <Icon size={24} />
                      </div>
                      <h3 className="text-xl font-bold">{skillGroup.category}</h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, i) => (
                        <Badge
                          key={i}
                          variant="secondary"
                          className="bg-muted/50 hover:bg-primary/20 hover:text-primary transition-all duration-300 border-white/5 py-1 px-3"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
