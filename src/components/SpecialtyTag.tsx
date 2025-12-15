import { motion } from "framer-motion";

interface SpecialtyTagProps {
  label: string;
  delay?: number;
}

const SpecialtyTag = ({ label, delay = 0 }: SpecialtyTagProps) => {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay }}
      className="inline-block px-4 py-2 rounded-full text-sm font-medium text-primary-foreground/90 border border-primary-foreground/20 bg-primary-foreground/5"
    >
      {label}
    </motion.span>
  );
};

export default SpecialtyTag;
