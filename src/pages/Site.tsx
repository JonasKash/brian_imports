import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, Phone, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ResultCard from "@/components/ResultCard";
import TestimonialCard from "@/components/TestimonialCard";
import FAQItem from "@/components/FAQItem";
import SpecialtyTag from "@/components/SpecialtyTag";
import brianBackground from "@/assets/brian-background.jpg";

const specialties = [
  "Estética",
  "Performance", 
  "Acessórios"
];

const carLogos = [
  { name: "Mercedes-Benz", url: "https://www.carlogos.org/car-logos/mercedes-benz-logo.png" },
  { name: "BMW", url: "https://www.carlogos.org/car-logos/bmw-logo.png" },
  { name: "Audi", url: "https://www.carlogos.org/car-logos/audi-logo.png" },
  { name: "Volvo", url: "https://www.carlogos.org/car-logos/volvo-logo.png" },
  { name: "Volkswagen", url: "https://www.carlogos.org/car-logos/volkswagen-logo.png" },
  { name: "Porsche", url: "https://www.carlogos.org/car-logos/porsche-logo.png" },
  { name: "Ferrari", url: "https://www.carlogos.org/car-logos/ferrari-logo.png" },
  { name: "McLaren", url: "https://www.carlogos.org/car-logos/mclaren-logo.png" },
  { name: "Lamborghini", url: "https://www.carlogos.org/car-logos/lamborghini-logo.png" },
  { name: "Mini", url: "https://www.carlogos.org/car-logos/mini-logo.png" }
];

const testimonials = [
  {
    name: "Carlos Mendes",
    text: "Produtos de altíssima qualidade! Comprei acessórios para minha BMW e ficou sensacional. Atendimento top!",
    rating: 5
  },
  {
    name: "Rafael Lima",
    text: "Brian Imports é referência em acessórios automotivos. Entrega rápida e produtos originais. Super recomendo!",
    rating: 5
  },
  {
    name: "Lucas Ferreira",
    text: "Personalizei meu carro todo aqui. Qualidade impecável e preço justo. Virei cliente fiel!",
    rating: 5
  },
  {
    name: "Thiago Santos",
    text: "Atendimento excepcional! Me ajudaram a escolher os melhores acessórios para o meu Audi. Nota 10!",
    rating: 5
  }
];

const faqs = [
  {
    question: "Como faço para comprar?",
    answer: "Você pode entrar em contato pelo WhatsApp ou Instagram. Enviamos para todo o Brasil!"
  },
  {
    question: "Os produtos são originais?",
    answer: "Sim! Trabalhamos apenas com produtos de alta qualidade, importados diretamente."
  },
  {
    question: "Qual o prazo de entrega?",
    answer: "O prazo varia de acordo com a sua localização. Geralmente de 5 a 15 dias úteis."
  },
  {
    question: "Quais formas de pagamento?",
    answer: "Aceitamos PIX, cartões de crédito e débito, e parcelamos em até 12x."
  }
];

const Site = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <div className="relative min-h-screen w-full">
      {/* Static Background Placeholder */}
      <div 
        className={`fixed inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${videoLoaded ? 'opacity-0' : 'opacity-100'}`}
        style={{ backgroundImage: `url(${brianBackground})` }}
      />
      
      {/* Video Background - Lazy loaded */}
      <div className={`fixed inset-0 overflow-hidden transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <iframe
          src="https://player.vimeo.com/video/1146252918?background=1&autoplay=1&loop=1&muted=1&badge=0&autopause=0&player_id=0&app_id=58479"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto object-cover"
          style={{ aspectRatio: '9/16' }}
          allow="autoplay; fullscreen; picture-in-picture"
          title="Brian Imports Video Background"
          loading="lazy"
          onLoad={() => setVideoLoaded(true)}
        />
      </div>
      
      {/* Fixed Overlay */}
      <div className="fixed inset-0 bg-black/40" />

      {/* Scrollable Content */}
      <div className="relative z-10">
        {/* Back Button */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed top-6 left-6 z-20"
        >
          <Link 
            to="/"
            className="glass-button flex items-center gap-2 px-4 py-2 rounded-full text-primary-foreground text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>
        </motion.div>

        <div className="min-h-screen flex flex-col">
          <Header />
          
          <main className="flex-1 px-6 pb-8 max-w-lg mx-auto w-full space-y-8">
            {/* Sobre Nós */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-6"
            >
              <h2 className="text-2xl font-bold text-primary-foreground mb-4">Sobre Nós</h2>
              <p className="text-primary-foreground/80 leading-relaxed">
                A Brian Imports é especializada em acessórios automotivos, oferecendo produtos selecionados para quem busca estilo, performance e personalização no seu veículo. Atuamos com foco em qualidade, variedade e atendimento direto, conectando nossos clientes às melhores soluções do mercado automotivo.
              </p>
            </motion.section>

            {/* Especialidades */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-primary-foreground text-center">
                Nossas Especialidades
              </h3>
              <div className="flex flex-wrap justify-center gap-2">
                {specialties.map((specialty, index) => (
                  <SpecialtyTag key={specialty} label={specialty} delay={index * 0.05} />
                ))}
              </div>
            </motion.section>

            {/* Resultados */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-primary-foreground text-center">
                Nossos Resultados
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:gap-3 sm:justify-center">
                <ResultCard value="780+" label="Clientes" delay={0} />
                <ResultCard value="2+" label="Anos" delay={0.1} />
                <ResultCard value="98%" label="Satisfação" delay={0.2} />
              </div>
            </motion.section>

            {/* Depoimentos Carousel */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-primary-foreground text-center">
                O que dizem nossos clientes
              </h3>
              <div className="relative -mx-6">
                <div className="overflow-x-auto no-scrollbar px-6">
                  <div className="flex gap-4 pb-4">
                    {testimonials.map((testimonial, index) => (
                      <TestimonialCard 
                        key={index} 
                        {...testimonial} 
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Car Logos Carousel */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-primary-foreground text-center">
                Marcas que atendemos
              </h3>
              <div className="relative overflow-hidden -mx-6">
                <div className="flex animate-scroll-left gap-8 px-6" style={{ width: 'max-content' }}>
                  {[...carLogos, ...carLogos].map((car, index) => (
                    <div 
                      key={`${car.name}-${index}`}
                      className="flex-shrink-0 w-16 h-16 flex items-center justify-center glass-card rounded-xl p-3"
                    >
                      <img 
                        src={car.url} 
                        alt={car.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.section>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <a
                href="https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os produtos."
                target="_blank"
                rel="noopener noreferrer"
                className="shimmer-button block w-full bg-primary-foreground text-primary font-semibold text-center py-4 px-6 rounded-2xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span className="flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  Fale Conosco
                </span>
              </a>
            </motion.div>

            {/* FAQ */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-primary-foreground text-center">
                Perguntas Frequentes
              </h3>
              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <FAQItem key={index} {...faq} />
                ))}
              </div>
            </motion.section>

            {/* Second CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <a
                href="https://wa.me/5511999999999?text=Olá! Tenho uma dúvida."
                target="_blank"
                rel="noopener noreferrer"
                className="glass-button flex items-center justify-center gap-2 w-full py-4 px-6 rounded-2xl text-primary-foreground font-medium"
              >
                <MessageCircle className="w-5 h-5" />
                Tire suas dúvidas
              </a>
            </motion.div>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Site;
