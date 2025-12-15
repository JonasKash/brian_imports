import { motion } from "framer-motion";

interface ResultCardProps {
  value: string;
  label: string;
  delay?: number;
}

const ResultCard = ({ value, label, delay = 0 }: ResultCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="glass-card rounded-2xl p-3 sm:p-6 text-center flex-1"
    >
      <p className="text-xl sm:text-3xl font-bold text-primary-foreground mb-1">{value}</p>
      <p className="text-xs sm:text-sm text-primary-foreground/70">{label}</p>
    </motion.div>
  );
};

export default ResultCard;
