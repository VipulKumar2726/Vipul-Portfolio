import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { ExternalLink, Github, X } from 'lucide-react';
import { useState } from 'react';
import Button from './Button';

interface Project {
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  projectLink?: string;
  codeLink?: string;
  features: string[];
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
    title: 'AVED | Property Listing Platform',
    description: 'End-to-end property listing platform for the Saudi Arabian market with dynamic lead generation.',
    longDescription: 'Solely developed a full-stack property listing platform targeting the Saudi Arabian market. Implemented dynamic property listing features including pricing, detailed descriptions, and real-time user interaction tracking. Integrated a lead generation system that increased qualified property inquiries by 50%, significantly improving sales pipeline efficiency. Achieved 500+ active users within 3 months of launch.',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'MUI 5', 'Mongoose', 'ODM'],
    projectLink: 'https://aved-sa.com/', 
    features: [
      'Dynamic property listings with pricing & detailed descriptions',
      'Real-time tracking of user interactions',
      'Lead generation system for qualified inquiries (+50%)',
      'Scalable full-stack architecture using MERN',
      '500+ active users within 3 months of launch'
    ]
  },
   {
      title: 'Health2Mama',
      description: 'Enhanced responsive and user-friendly healthcare platform for maternal health.',
      longDescription: 'A comprehensive healthcare platform focused on maternal health services. Redesigned the entire front-end to improve user experience, accessibility, and mobile responsiveness. Integrated various health tracking features and appointment scheduling.',
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Material UI', 'REST API'],
      projectLink: 'https://mamahero.com/',
      features: [
        'Responsive design for all devices',
        'Health tracking dashboard',
        'Appointment scheduling system',
        'Real-time notifications',
        'User-friendly interface'
      ]
    },
    {
      title: 'Orbital-Inventory Admin Panel',
      description: 'Comprehensive admin panel with document scanning & image processing capabilities.',
      longDescription: 'Developed a full-featured admin panel for inventory management with advanced document scanning and image processing using WebTWAIN SDK. The system handles real-time inventory tracking, automated reporting, and seamless document digitization.',
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux', 'REST API', 'WebTWAIN SDK'],

      features: [
        'Real-time inventory management',
        'Document scanning and OCR integration',
        'Advanced image processing',
        'Role-based access control',
        'Automated reporting system'
      ]
    },
   
    // {
    //   title: 'Taddy-Teals Admin Panel',
    //   description: 'Improved admin panel with enhanced UI and multiple API integrations.',
    //   longDescription: 'Built and enhanced an admin panel for Taddy-Teals with focus on user experience and functionality. Integrated multiple third-party APIs for payment processing, analytics, and customer management. Implemented advanced filtering and search capabilities.',
    //   techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Redux', 'REST API'],
    //   features: [
    //     'Multi-API integration',
    //     'Advanced search and filtering',
    //     'Payment gateway integration',
    //     'Analytics dashboard',
    //     'Customer management system'
    //   ]
    // },
    {
      title: 'Recruiting Platform',
      description: 'Full-featured recruitment platform with responsive design and API integration.',
      longDescription: 'Developed a comprehensive recruitment platform connecting job seekers with employers. Features include job posting, candidate screening, interview scheduling, and application tracking. Built with modern responsive design principles.',
      techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'REST API'],
      features: [
        'Job posting and management',
        'Candidate application tracking',
        'Real-time chat functionality',
        'Interview scheduling',
        'Resume parsing and matching'
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <SectionTitle
          title="Featured Projects"
          subtitle="Showcasing my best work and technical expertise"
        />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="h-48 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] relative overflow-hidden">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="absolute inset-0 bg-white/10"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-white text-6xl font-bold opacity-50">
                    {project.title.charAt(0)}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-[#0093E9] transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.techStack.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    <ExternalLink size={16} />
                    View Details
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] p-6 flex justify-between items-start z-10">
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {selectedProject.title}
                  </h2>
                  <p className="text-white/90">
                    {selectedProject.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="ml-4 w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">About This Project</h3>
                  <p className="text-slate-600 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Key Features</h3>
                  <ul className="space-y-2">
                    {selectedProject.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600">
                        <span className="text-[#0093E9] mt-1 font-bold">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-gradient-to-br from-[#0093E9]/10 to-[#00B4D8]/10 text-[#0093E9] rounded-lg text-sm font-medium border border-[#0093E9]/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-slate-200">
                 {selectedProject.projectLink && (
                  <Button className="flex-1" onClick={() => window.open(selectedProject.projectLink, "_blank")}>
                    <ExternalLink size={16} />
                    View Project
                  </Button>
                )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
