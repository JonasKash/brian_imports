import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";
import LinkButton from "@/components/LinkButton";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import brianBackground from "@/assets/brian-background.jpg";
import brianLogo from "@/assets/brian-logo.jpg";

const Index = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Static Background Placeholder */}
      <div 
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${videoLoaded ? 'opacity-0' : 'opacity-100'}`}
        style={{ backgroundImage: `url(${brianBackground})` }}
      />
      
      {/* Video Background - Lazy loaded */}
      <div className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <iframe
          src="https://player.vimeo.com/video/1146249214?background=1&autoplay=1&loop=1&muted=1&badge=0&autopause=0&player_id=0&app_id=58479"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto object-cover"
          style={{ aspectRatio: '9/16' }}
          allow="autoplay; fullscreen; picture-in-picture"
          title="Brian Imports Video Background"
          loading="lazy"
          onLoad={() => setVideoLoaded(true)}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1 flex flex-col justify-end pb-16 px-6 max-w-md mx-auto w-full">
          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Instagram Button */}
            <LinkButton 
              href="https://instagram.com/brian_imports"
              iconSrc="https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png"
              delay={0.1}
            >
              Siga no Instagram
            </LinkButton>

            {/* Site Button */}
            <Link to="/site" className="block">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1] 
                }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="glass-button w-full flex items-center justify-center gap-3 px-6 py-4 rounded-2xl text-primary-foreground font-medium text-base"
              >
                <img src={brianLogo} alt="Brian Logo" className="w-6 h-6 rounded-full object-cover" />
                <span>Conheça o Brian</span>
              </motion.div>
            </Link>

            {/* WhatsApp Button */}
            <LinkButton 
              href="https://wa.me/5511999999999?text=Olá!"
              iconSrc="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              delay={0.3}
            >
              WhatsApp
            </LinkButton>
          </motion.div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Index;
