import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  text: string;
  rating?: number;
}

const TestimonialCard = ({ name, text, rating = 5 }: TestimonialCardProps) => {
  return (
    <motion.div 
      className="glass-card rounded-2xl p-5 min-w-[280px] max-w-[300px] flex-shrink-0"
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="text-primary-foreground/90 text-sm leading-relaxed mb-4">
        "{text}"
      </p>
      <p className="text-primary-foreground font-medium text-sm">{name}</p>
    </motion.div>
  );
};

export default TestimonialCard;
