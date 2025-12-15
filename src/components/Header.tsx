import { motion } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import brianLogo from "@/assets/brian-logo.jpg";

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex flex-col items-center py-8"
    >
      <img 
        src={brianLogo} 
        alt="Brian Imports" 
        className="w-28 h-28 object-cover rounded-full shadow-lg border-2 border-primary-foreground/20"
      />
      <a 
        href="https://instagram.com/brian_imports" 
        target="_blank" 
        rel="noopener noreferrer"
        className="mt-3 flex items-center gap-1.5 text-primary-foreground font-medium text-sm hover:opacity-80 transition-opacity"
      >
        <span>@brian_imports</span>
        <BadgeCheck className="w-4 h-4 text-[#3897f0] fill-[#3897f0]" />
      </a>
    </motion.header>
  );
};

export default Header;
