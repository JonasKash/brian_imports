import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface LinkButtonProps {
  href: string;
  icon?: LucideIcon;
  iconSrc?: string;
  children: React.ReactNode;
  external?: boolean;
  delay?: number;
}

const LinkButton = ({ href, icon: Icon, iconSrc, children, external = true, delay = 0 }: LinkButtonProps) => {
  return (
    <motion.a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.5, 
        delay,
        ease: [0.22, 1, 0.36, 1] 
      }}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="glass-button w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-primary-foreground font-medium text-base"
    >
      {iconSrc ? (
        <img src={iconSrc} alt="" className="w-6 h-6" />
      ) : Icon ? (
        <Icon className="w-5 h-5" />
      ) : null}
      <span>{children}</span>
    </motion.a>
  );
};

export default LinkButton;
