import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { GraduationCap, Award } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'RGPV University',
      year: '2020 - 2024',
      grade: 'CGPA: 8.65',
      icon: GraduationCap
    },
    {
      degree: 'Class XII (Higher Secondary)',
      institution: 'MP Board',
      year: '2020',
      grade: '83.2%',
      icon: Award
    },
    {
      degree: 'Class X (Secondary)',
      institution: 'MP Board',
      year: '2018',
      grade: '93.6%',
      icon: Award
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Education"
          subtitle="My academic background and achievements"
        />

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#0093E9] to-[#00B4D8]" />

            {education.map((edu, index) => (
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
                  className="absolute left-4 top-0 w-10 h-10 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] rounded-full border-4 border-white shadow-lg flex items-center justify-center"
                >
                  <edu.icon className="text-white" size={20} />
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, x: 10 }}
                  className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0093E9] text-white rounded-full text-sm font-semibold mt-2 md:mt-0 w-fit">
                      {edu.grade}
                    </span>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between text-slate-600">
                    <p className="text-lg font-medium">{edu.institution}</p>
                    <p className="text-sm">{edu.year}</p>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
