import { motion } from "framer-motion";

const MapWidget = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="w-full overflow-hidden rounded-2xl glass-button"
    >
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63134.10163879318!2d-35.74773063872527!3d-9.65533179121993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x70146fcd6688849%3A0xee2c725b43e07653!2sMacei%C3%B3%2C%20State%20of%20Alagoas!5e0!3m2!1sen!2sbr!4v1765676281858!5m2!1sen!2sbr"
        width="100%"
        height="180"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="grayscale-[30%] opacity-90"
      />
    </motion.div>
  );
};

export default MapWidget;
