"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_DATA } from "@/constants/portfolio";

const typewriterWords = [
  "Full Stack MERN Developer",
  "React & Node.js Engineer",
  "Mobile App Developer",
];

export const Hero = () => {

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentWord = typewriterWords[wordIndex];
      const shouldDelete = isDeleting;

      setText((prev) =>
        shouldDelete
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      setTypingSpeed(shouldDelete ? 50 : 150);

      if (!shouldDelete && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (shouldDelete && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % typewriterWords.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, typingSpeed]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 z-0 bg-dots opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full z-0" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary/10 blur-[100px] rounded-full z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for Opportunities
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Hi, I&apos;m <br />
              <span className="text-gradient">Aman Singh Chauhan</span>
            </h1>
            <h2 className="text-xl md:text-3xl font-mono text-muted-foreground h-10">
              {text}
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            {PORTFOLIO_DATA.summary}
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 group" asChild>
              <a href={PORTFOLIO_DATA.resumeUrl} download="Aman_Singh_Chauhan_Resume.pdf" className="flex flex-row items-center justify-center gap-2">
                Download Resume <Download size={16} />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="group" asChild>
              <Link href="#projects" className="flex flex-row items-center justify-center gap-2">
                View My Work <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-5 pt-4">
            <a
              href={PORTFOLIO_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-muted/50 hover:bg-primary/20 hover:text-primary transition-all duration-300"
            >
              <GithubIcon size={24} />
            </a>
            <a
              href={PORTFOLIO_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full bg-muted/50 hover:bg-primary/20 hover:text-primary transition-all duration-300"
            >
              <LinkedinIcon size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 w-full aspect-square max-w-[500px] mx-auto rounded-3xl overflow-hidden border border-white/10 glass-card p-2">
             {/* Using the generated image */}
             <div className="w-full h-full rounded-2xl overflow-hidden relative">
                <Image 
                  src="/hero_illustration.png" 
                  alt="Abstract Illustration" 
                  fill 
                  className="object-cover opacity-80"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
             </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/30 blur-3xl rounded-full" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary/30 blur-3xl rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

