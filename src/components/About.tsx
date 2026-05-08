"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, User, Calendar, Award } from "lucide-react";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { Card } from "@/components/ui/card";

export const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-gradient w-fit"
            >
              About Me
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 w-20 bg-primary rounded-full origin-left"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 flex flex-col gap-6"
            >
              <p className="text-xl text-muted-foreground leading-relaxed">
                I am a dedicated <span className="text-primary font-medium">Full Stack MERN Developer</span> with a strong foundation in mechanical engineering, which gives me a unique perspective on problem-solving and systematic design.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My expertise lies in building scalable web applications using React, Node.js, Express, and MongoDB. I am passionate about creating seamless user experiences and optimizing backend performance. I thrive in agile environments and love tackling complex challenges that push my technical boundaries.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">{PORTFOLIO_DATA.phone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium break-all">{PORTFOLIO_DATA.email}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 grid grid-cols-2 gap-4"
            >
              {PORTFOLIO_DATA.stats.map((stat, i) => (
                <Card key={i} className="glass-card p-6 flex flex-col items-center justify-center gap-2 text-center border-white/5">
                  <motion.span
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-4xl font-bold text-gradient"
                  >
                    {stat.value}
                  </motion.span>
                  <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                    {stat.label}
                  </span>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
