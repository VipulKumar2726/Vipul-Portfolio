import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Code2, Smartphone, TrendingUp, Trophy } from 'lucide-react';

export default function Services() {
  const services = [
    {
      Icon: Code2,
      title: 'Web Development',
      description: 'Building scalable, secure, and fast full-stack websites using the MERN stack with modern design patterns and best practices.'
    },
    {
      Icon: Smartphone,
      title: 'App Development',
      description: 'Developing cross-platform mobile applications using React Native with smooth performance and native-like user experience.'
    },
    {
      Icon: TrendingUp,
      title: 'Brand Promotion',
      description: 'Helping brands grow online through creative visuals, SEO-friendly websites, and effective social media promotion strategies.'
    },
    {
      Icon: Trophy,
      title: 'Product Hunt Hunter Services',
      description: 'Promoting and upvoting products on Product Hunt to increase visibility, reach, and engagement with the tech community.'
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Services"
          subtitle="What I can do for you"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border border-slate-100 group cursor-pointer relative overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-[#0093E9]/0 to-[#00B4D8]/0 group-hover:from-[#0093E9]/5 group-hover:to-[#00B4D8]/5 transition-all duration-300"
              />

              <div className="relative z-10">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg glow-primary-hover"
                >
                  <service.Icon className="text-white" size={32} />
                </motion.div>

                <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-[#0093E9] transition-colors">
                  {service.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '60px' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                  className="h-1 bg-gradient-to-r from-[#0093E9] to-[#00B4D8] rounded-full mt-6"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
