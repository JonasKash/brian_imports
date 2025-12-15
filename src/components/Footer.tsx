import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="w-full py-6 text-center"
    >
      <p className="text-sm text-primary-foreground/60">
        © 2025 Brian Imports
      </p>
      <p className="text-xs text-primary-foreground/40 mt-1">
        por{" "}
        <a 
          href="https://www.instagram.com/mateusmachadoprod/?hl=en" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hover:text-primary-foreground/60 transition-colors underline"
        >
          @mateus
        </a>
      </p>
    </motion.footer>
  );
};

export default Footer;
