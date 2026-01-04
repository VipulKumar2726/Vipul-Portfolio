import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      company: 'Optiontown Software Technology',
      role: 'Front-End Developer',
      period: 'April 2025 – Present',
      location: 'Delhi, India',
      description: [
        'Developed responsive UIs with React.js and integrated REST APIs',
        'Ensured pixel-perfect implementation with design teams',
        'Optimized application performance and user experience'
      ]
    },
    {
      company: 'Mobiloitte Technology',
      role: 'Software Developer (MERN)',
      period: 'Feb 2024 – April 2025',
      location: 'New Delhi, India',
      description: [
        'Built full-stack web apps using MongoDB, Express.js, React.js, and Node.js',
        'Collaborated on feature design, development, and deployment',
        'Implemented responsive designs and integrated multiple APIs'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Work Experience"
          subtitle="My professional journey in software development"
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0093E9] to-[#00B4D8]" />

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative pl-20 pb-12 last:pb-0"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.2 + 0.2 }}
                  className="absolute left-5 top-0 w-8 h-8 bg-[#0093E9] rounded-full border-4 border-white shadow-lg flex items-center justify-center"
                >
                  <div className="w-3 h-3 bg-white rounded-full" />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-1">
                        {exp.role}
                      </h3>
                      <h4 className="text-xl font-semibold text-[#0093E9]">
                        {exp.company}
                      </h4>
                    </div>
                    <div className="mt-2 md:mt-0 flex flex-col gap-1 text-sm text-slate-600">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <span className="text-[#0093E9] mt-1.5 font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
