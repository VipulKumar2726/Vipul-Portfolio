import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download, Briefcase } from 'lucide-react';
import Button from './Button';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const fullText = 'MERN Stack & Front-End Developer';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-[#0093E9]/20 to-[#00B4D8]/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-[#0093E9]/20 to-[#00B4D8]/20 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1 text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-4 py-2 bg-[#0093E9]/10 text-[#0093E9] rounded-full text-sm font-medium mb-6"
            >
              👋 Welcome to my portfolio
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-4">
              Vipul Kumar Kewat
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-[#0093E9] mb-6 h-12">
              {displayText}
              <span className="animate-pulse">|</span>
            </h2>

            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Building scalable, high-performance web applications with clarity and creativity.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
              <Button onClick={() => scrollToSection('projects')} size="lg">
                <Briefcase size={20} />
                View Projects
              </Button>
              <a href="Vipul-Kumar-Resume.pdf" download>
                <Button variant="outline" size="lg">
                  <Download size={20} className="mr-2" />
                  Download Resume
                </Button>
              </a>
              <Button variant="secondary" size="lg" onClick={() => scrollToSection('contact')}>
                <Mail size={20} />
                Contact Me
              </Button>
            </div>

            <div className="flex gap-4 justify-center lg:justify-start">
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="https://github.com/VipulKumar2726"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-700 hover:text-[#0093E9] hover:shadow-lg transition-all duration-300"
              >
                <Github size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="https://www.linkedin.com/in/vipul-kumar-k-1b5a48277/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-700 hover:text-[#0093E9] hover:shadow-lg transition-all duration-300"
              >
                <Linkedin size={24} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="mailto:kewatvipulkumar@gmail.com"
                className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-slate-700 hover:text-[#0093E9] hover:shadow-lg transition-all duration-300"
              >
                <Mail size={24} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1 flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-[#0093E9] to-[#00B4D8] p-2 glow-primary">
                <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center text-9xl overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center text-slate-600 text-7xl font-bold">
                    <img src="image/V3.jpg" alt="" className="object-cover rounded-lg" />
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg"
              >
                <span className="text-3xl">💻</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-[#0093E9] rounded-full flex justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-[#0093E9] rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
