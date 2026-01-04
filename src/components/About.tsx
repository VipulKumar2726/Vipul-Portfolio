import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Code2, Database, Layout, Server } from 'lucide-react';

export default function About() {
  const floatingIcons = [
    { Icon: Code2, delay: 0, position: 'top-10 left-10' },
    { Icon: Database, delay: 0.2, position: 'top-20 right-20' },
    { Icon: Layout, delay: 0.4, position: 'bottom-20 left-20' },
    { Icon: Server, delay: 0.6, position: 'bottom-10 right-10' }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay, duration: 0.5 }}
          animate={{ y: [0, -20, 0] }}
          className={`absolute ${position} hidden lg:block`}
          style={{
            animation: `float ${3 + index}s ease-in-out infinite`
          }}
        >
          <Icon size={64} className="text-[#0093E9]" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="About Me"
          subtitle="Passionate about creating impactful digital experiences"
        />

        <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-1"
          >
            <div className="relative w-64 h-64 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] rounded-2xl rotate-6 glow-primary" />
              <div className="absolute inset-0 bg-slate-200 rounded-2xl overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-slate-600 text-6xl font-bold">
                  VK
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex-1"
          >
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Full-Stack MERN Developer & Front-End Engineer
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              I'm a passionate Full-Stack MERN Developer and Front-End Engineer with expertise in building modern web applications. I specialize in <span className="text-[#0093E9] font-semibold">React.js</span>, <span className="text-[#0093E9] font-semibold">Node.js</span>, <span className="text-[#0093E9] font-semibold">MongoDB</span>, and modern UI frameworks like <span className="text-[#0093E9] font-semibold">Tailwind CSS</span> and <span className="text-[#0093E9] font-semibold">Material UI</span>.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              My focus is on building responsive, fast, and user-friendly applications that provide exceptional user experiences. I thrive in collaborative environments and enjoy solving complex problems with elegant solutions.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-gradient-to-br from-[#0093E9]/10 to-[#00B4D8]/10 p-4 rounded-lg">
                <h4 className="text-2xl font-bold text-[#0093E9] mb-1">1.5+</h4>
                <p className="text-slate-600">Years Experience</p>
              </div>
              <div className="bg-gradient-to-br from-[#0093E9]/10 to-[#00B4D8]/10 p-4 rounded-lg">
                <h4 className="text-2xl font-bold text-[#0093E9] mb-1">10+</h4>
                <p className="text-slate-600">Projects Completed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
