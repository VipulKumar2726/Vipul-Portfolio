import { motion } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { Mail, Phone, Send, Github, Linkedin, CheckCircle } from 'lucide-react';
import Button from './Button';
import { useState, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_name: 'Vipul Kumar Kewat'
        },
        'YOUR_PUBLIC_KEY'
      );

      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setIsSuccess(false);
      }, 3000);
    } catch (error) {
      console.error('Error sending email:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute -bottom-40 -right-40 w-96 h-96 bg-gradient-to-br from-[#0093E9]/10 to-[#00B4D8]/10 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10">
        <SectionTitle
          title="Get In Touch"
          subtitle="Let's work together on your next project"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Let's Connect
            </h3>
            <p className="text-lg text-slate-600 mb-8">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
            </p>

            <div className="space-y-6">
              <motion.a
                whileHover={{ x: 10 }}
                href="mailto:kewatvipulkumar@gmail.com"
                className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-lg transition-all duration-300 border border-slate-100 group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Email</p>
                  <p className="text-slate-900 font-semibold">kewatvipulkumar@gmail.com</p>
                </div>
              </motion.a>

              <motion.a
                whileHover={{ x: 10 }}
                href="tel:+919993812726"
                className="flex items-center gap-4 p-4 bg-white rounded-xl hover:shadow-lg transition-all duration-300 border border-slate-100 group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#0093E9] to-[#00B4D8] rounded-lg flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 font-medium">Phone</p>
                  <p className="text-slate-900 font-semibold">+91-9993812726</p>
                </div>
              </motion.a>
            </div>

            <div className="flex gap-4 mt-8">
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="https://github.com/VipulKumar2726"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-slate-700 hover:text-[#0093E9] hover:shadow-lg transition-all duration-300 border border-slate-100"
              >
                <Github size={28} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="https://www.linkedin.com/in/vipul-kumar-k-1b5a48277/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-slate-700 hover:text-[#0093E9] hover:shadow-lg transition-all duration-300 border border-slate-100"
              >
                <Linkedin size={28} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1, y: -5 }}
                href="mailto:kewatvipulkumar@gmail.com"
                className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-slate-700 hover:text-[#0093E9] hover:shadow-lg transition-all duration-300 border border-slate-100"
              >
                <Mail size={28} />
              </motion.a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-xl border border-slate-100">
              <div className="mb-6">
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-[#0093E9] focus:ring-2 focus:ring-[#0093E9]/20 outline-none transition-all"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-[#0093E9] focus:ring-2 focus:ring-[#0093E9]/20 outline-none transition-all"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-[#0093E9] focus:ring-2 focus:ring-[#0093E9]/20 outline-none transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full"
                size="lg"
              >
                {isSubmitting ? (
                  <>Sending...</>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </Button>

              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3 text-green-700"
                >
                  <CheckCircle size={20} />
                  <span className="font-medium">Message sent successfully!</span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
