import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Languages',
      skills: ['JavaScript (ES6+)', 'Java (Basic)', 'TypeScript', 'HTML5', 'CSS3']
    },
    {
      category: 'Frontend',
      skills: ['React.js', 'React Native', 'Tailwind CSS', 'Material UI', 'Redux', 'Framer Motion']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'Express.js', 'REST API', 'Socket.IO', 'WebTWAIN SDK']
    },
    {
      category: 'Databases',
      skills: ['MongoDB', 'MySQL', 'Supabase']
    },
    {
      category: 'Tools & Other',
      skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite', 'npm']
    },
    {
      category: 'Concepts',
      skills: ['Full-Stack Development', 'API Design', 'DSA (Java)', 'Responsive Design', 'State Management']
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Skills & Expertise"
          subtitle="Technologies and tools I work with"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#0093E9] rounded-full" />
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skillIndex}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="px-3 py-1.5 bg-white text-slate-700 rounded-lg text-sm font-medium hover:bg-[#0093E9] hover:text-white transition-all duration-300 cursor-pointer border border-slate-200 hover:border-[#0093E9] glow-primary-hover"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
