"use client";

import { motion } from "framer-motion";
import { ExternalLink, Code2, Layers } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-gradient w-fit"
            >
              Featured Projects
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="h-1 w-20 bg-primary rounded-full origin-left"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_DATA.projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="h-full"
              >
                <Card className="glass-card h-full flex flex-col overflow-hidden border-white/5 group">
                  <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                  
                  <div className="p-6 flex flex-col flex-grow gap-4">
                    <div className="flex items-center justify-between">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Layers size={20} />
                      </div>
                      {project.timeline && (
                        <span className="text-xs text-muted-foreground font-mono">{project.timeline}</span>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tech.map((t, i) => (
                        <Badge key={i} variant="outline" className="text-[10px] py-0 px-2 bg-muted/30 border-white/5">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                      <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90" asChild>
                        <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex flex-row items-center justify-center gap-2">
                          <ExternalLink size={16} /> Live Demo
                        </a>
                      </Button>
                      {project.github && (
                        <Button size="sm" variant="outline" className="flex-1 border-white/10" asChild>
                          <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex flex-row items-center justify-center gap-2">
                            <GithubIcon size={16} /> GitHub
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
