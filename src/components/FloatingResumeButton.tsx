"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_DATA } from "@/constants/portfolio";
import { useEffect, useState } from "react";

export const FloatingResumeButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.5 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.5 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <Button
            size="lg"
            className="rounded-full shadow-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-105 transition-transform"
            asChild
          >
            <a href={PORTFOLIO_DATA.resumeUrl} download="Aman_Singh_Chauhan_Resume.pdf" className="flex flex-row items-center justify-center gap-2">
              <Download size={18} />
              Download CV
            </a>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
