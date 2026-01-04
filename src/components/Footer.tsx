import { motion } from 'framer-motion';
import { Heart, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white py-12 relative overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#0093E9]/20 to-transparent rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#0093E9] to-[#00B4D8] bg-clip-text text-transparent">
              Vipul Kumar Kewat
            </h3>
            <p className="text-slate-400 leading-relaxed">
              Full-Stack MERN Developer crafting beautiful and functional web experiences.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['about', 'experience', 'skills', 'projects', 'services', 'contact'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollToSection(item)}
                    className="text-slate-400 hover:text-[#0093E9] transition-colors capitalize"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="space-y-2 text-slate-400">
              <p>kewatvipulkumar@gmail.com</p>
              <p>+91-9993812726</p>
              <div className="flex gap-2 mt-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleTheme}
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-[#0093E9] transition-colors"
                >
                  {isDark ? <Sun size={20} /> : <Moon size={20} />}
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-slate-400 flex items-center justify-center gap-2 flex-wrap">
            © {currentYear} Vipul Kumar Kewat — Built with
            <Heart size={16} className="text-red-500 fill-red-500" />

          </p>
        </div>
      </div>
    </footer>
  );
}
