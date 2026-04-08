/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Mail, 
  Phone, 
  Terminal, 
  GitBranch, 
  Webhook, 
  Layers, 
  Hammer, 
  Brush, 
  CloudUpload,
  School,
  Menu,
  ChevronRight,
  Linkedin,
  Github,
  MessageSquare,
  MessageCircle,
  Copy,
  Check,
  Send,
  ExternalLink,
  MapPin,
  Play,
  Smartphone,
  Lock
} from "lucide-react";
import { useState, MouseEvent, FormEvent } from "react";

// Note: Using standard Lucide icons
const SkillIcon = ({ name, className }: { name: string, className?: string }) => {
  switch (name) {
    case 'terminal': return <Terminal className={className} />;
    case 'tree': return <GitBranch className={className} />;
    case 'api': return <Webhook className={className} />;
    case 'architecture': return <Layers className={className} />;
    case 'build': return <Hammer className={className} />;
    case 'brush': return <Brush className={className} />;
    case 'cloud': return <CloudUpload className={className} />;
    default: return <Terminal className={className} />;
  }
};

const ContactItem = ({ item }: { item: any, key?: any }) => {
  const [copied, setCopied] = useState(false);
  
  const handleCopy = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(item.copyValue || item.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="group relative flex items-center gap-4 p-4 rounded-2xl bg-surface-container-low/30 border border-white/5 hover:bg-surface-container-low/50 hover:border-primary/20 hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.05)] transition-all duration-300"
    >
      <a 
        href={item.link}
        target={item.link.startsWith('http') ? "_blank" : undefined}
        rel={item.link.startsWith('http') ? "noopener noreferrer" : undefined}
        className="flex items-center gap-4 flex-grow"
      >
        <div className="w-12 h-12 flex-shrink-0 bg-surface-container-high flex items-center justify-center rounded-xl text-primary border border-white/5 group-hover:scale-110 group-hover:bg-primary/10 transition-all duration-300">
          {item.icon}
        </div>
        <div className="flex-grow min-w-0">
          <p className="font-label text-[10px] uppercase text-secondary font-semibold tracking-[0.25em] mb-1">{item.label}</p>
          <p className="font-body font-bold text-on-surface text-sm md:text-base truncate">{item.value}</p>
        </div>
      </a>
      
      <button 
        onClick={handleCopy}
        className={`p-2.5 rounded-lg transition-all duration-200 ${
          copied 
            ? "bg-primary/20 text-primary scale-110" 
            : "bg-surface-container text-on-surface-variant hover:text-primary hover:bg-surface-container-high"
        }`}
        title="Copy to clipboard"
      >
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </button>
    </motion.div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const emailTo = 'mohamedibrahim7553@gmail.com';
    const subject = encodeURIComponent(`New Portfolio Contact Message from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n\n` +
      `Message:\n${formData.message}`
    );

    window.location.href = `mailto:${emailTo}?subject=${subject}&body=${body}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-surface-container rounded-3xl p-8 md:p-10 border border-white/5 shadow-2xl relative overflow-hidden"
    >
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block font-label text-[10px] uppercase text-secondary font-semibold tracking-[0.25em] ml-1">Name</label>
            <input 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={`w-full bg-surface-container-high border-2 rounded-xl focus:ring-0 text-on-surface px-4 py-3.5 outline-none transition-all duration-300 ${
                errors.name ? 'border-error/50' : 'border-transparent focus:border-primary/50'
              }`} 
              placeholder="Your Name" 
              type="text"
            />
            {errors.name && <p className="text-[10px] text-error font-medium ml-1">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <label className="block font-label text-[10px] uppercase text-secondary font-semibold tracking-[0.25em] ml-1">Email</label>
            <input 
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className={`w-full bg-surface-container-high border-2 rounded-xl focus:ring-0 text-on-surface px-4 py-3.5 outline-none transition-all duration-300 ${
                errors.email ? 'border-error/50' : 'border-transparent focus:border-primary/50'
              }`} 
              placeholder="your@email.com" 
              type="email"
            />
            {errors.email && <p className="text-[10px] text-error font-medium ml-1">{errors.email}</p>}
          </div>
        </div>
        <div className="space-y-2">
          <label className="block font-label text-[10px] uppercase text-secondary font-semibold tracking-[0.25em] ml-1">Message</label>
          <textarea 
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={`w-full bg-surface-container-high border-2 rounded-xl focus:ring-0 text-on-surface px-4 py-4 outline-none resize-none transition-all duration-300 ${
              errors.message ? 'border-error/50' : 'border-transparent focus:border-primary/50'
            }`} 
            placeholder="Tell me about your project..." 
            rows={5}
          ></textarea>
          {errors.message && <p className="text-[10px] text-error font-medium ml-1">{errors.message}</p>}
        </div>

        <button 
          type="submit"
          className="group w-full py-4 bg-primary text-on-primary rounded-xl font-bold text-lg hover:shadow-[0_0_20px_rgba(var(--primary-rgb),0.3)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-3"
        >
          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface selection:bg-primary/30">
      {/* Navigation */}
      <header className="sticky top-0 z-50 glass-nav border-b border-white/5">
        <nav className="max-w-7xl mx-auto px-6 md:px-8 py-4 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold text-primary font-headline tracking-tight"
          >
            Mohamed Ibrahim
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                className="text-on-surface-variant hover:text-secondary transition-colors font-label text-sm uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="https://drive.google.com/uc?export=download&id=1Hla6UqyhxQ61x286KBcgqG2YSHbut6Ih"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-primary text-on-primary rounded-xl font-bold text-sm inline-block"
            >
              Download CV
            </motion.a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu />
          </button>
        </nav>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-surface-container border-b border-white/5 px-6 py-4 flex flex-col gap-4"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-on-surface-variant hover:text-secondary font-label text-sm uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://drive.google.com/uc?export=download&id=1Hla6UqyhxQ61x286KBcgqG2YSHbut6Ih"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-primary text-on-primary rounded-xl font-bold text-sm text-center block"
            >
              Download CV
            </a>
          </motion.div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center px-6 md:px-8 max-w-7xl mx-auto overflow-hidden py-20">
          <div className="z-10 w-full md:w-2/3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20"
            >
              <span className="w-2 h-2 rounded-full bg-secondary node-glow"></span>
              <span className="font-label text-xs uppercase tracking-tighter text-on-surface-variant">Senior Flutter Developer</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-headline text-6xl md:text-8xl font-extrabold tracking-tight mb-4 leading-[1.1]"
            >
              Mohamed <span className="text-primary text-glow">Ibrahim</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-label text-xl md:text-2xl text-secondary mb-8 font-medium"
            >
              Senior Flutter Developer
            </motion.p>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-headline text-2xl md:text-3xl font-bold text-on-surface mb-6 max-w-2xl leading-snug"
            >
              Building high-performance, scalable mobile applications for Android and iOS
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-body text-lg text-on-surface-variant mb-10 max-w-2xl leading-relaxed"
            >
              Senior Flutter Developer with over 5 years of experience building and maintaining high-performance mobile applications for Android and iOS. Strong background in clean architecture, state management (Bloc), multi-module structures, and CI/CD.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <a 
                href="#projects"
                className="px-8 py-4 bg-primary text-on-primary rounded-xl font-bold text-lg hover:bg-secondary transition-all hover:scale-105 duration-300 inline-block"
              >
                View Projects
              </a>
              <a 
                href="#contact"
                className="px-8 py-4 bg-surface-container-high text-on-surface border border-outline-variant/30 rounded-xl font-bold text-lg hover:border-primary transition-all inline-block"
              >
                Contact Me
              </a>
              <div className="flex items-center gap-2 ml-0 md:ml-4 text-on-surface-variant font-label text-sm uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-secondary" />
                Cairo, Egypt
              </div>
            </motion.div>
          </div>

          {/* Abstract Backgrounds */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/5 blur-[120px] rounded-full -z-10"></div>
          <div className="absolute -right-20 top-20 w-64 md:w-96 h-64 md:h-96 border border-primary/10 rounded-full -z-10"></div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 bg-surface-container-low">
          <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-label text-secondary text-sm uppercase tracking-[0.2em] mb-4">Summary</p>
              <h3 className="font-headline text-4xl font-bold mb-8">Professional Profile</h3>
              <p className="font-body text-on-surface-variant text-lg leading-relaxed mb-6">
                Senior Flutter Developer with over 5 years of experience building and maintaining high-performance mobile applications for Android and iOS. Strong background in clean architecture, state management (Bloc), multi-module structures, and CI/CD.
              </p>
              <p className="font-body text-on-surface-variant text-lg leading-relaxed">
                Proven expertise in integrating third-party services, improving app performance, and delivering scalable, user-centric solutions across multiple industries including healthcare, home services, and education.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-20">
              <p className="font-label text-secondary text-sm uppercase tracking-[0.2em] mb-4">Toolkit</p>
              <h3 className="font-headline text-5xl font-bold">Technical Expertise</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Languages */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:col-span-2 bg-surface-container rounded-xl p-8 border border-white/5"
              >
                <Terminal className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">Languages & Frameworks</h4>
                <div className="flex flex-wrap gap-2">
                  {['Dart', 'Flutter', 'Swift'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>

              {/* State Management */}
              <motion.div whileHover={{ y: -5 }} className="bg-surface-container rounded-xl p-8 border border-white/5">
                <GitBranch className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">State Management</h4>
                <div className="flex flex-wrap gap-2">
                  {['Bloc', 'RxDart'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>

              {/* APIs */}
              <motion.div whileHover={{ y: -5 }} className="bg-surface-container rounded-xl p-8 border border-white/5">
                <Webhook className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">APIs</h4>
                <div className="flex flex-wrap gap-2">
                  {['REST', 'GraphQL'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>

              {/* Architecture - Large Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="md:row-span-2 md:col-span-2 bg-primary-container/20 border border-primary/20 rounded-xl p-10"
              >
                <motion.div animate={{ rotate: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
                  <Layers className="text-primary mb-6 w-10 h-10" />
                </motion.div>
                <h4 className="font-headline text-2xl font-bold mb-6 text-primary">Architecture</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Clean Architecture', 'Multi-Module', 
                    'Dependency Injection (Get_It)', 'Flavor Architecture', 
                    'OOP', 'Design Patterns', 'SOLID', 'TDD'
                  ].map(item => (
                    <div key={item} className="flex items-center gap-2 text-on-surface-variant font-body text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span> {item}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Tools */}
              <motion.div whileHover={{ y: -5 }} className="md:col-span-2 bg-surface-container rounded-xl p-8 border border-white/5">
                <Hammer className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">Tools & Platforms</h4>
                <div className="flex flex-wrap gap-2">
                  {['Git/GitHub', 'Firebase', 'Google Services', 'CI/CD (CodeMagic)', 'SQLite', 'Floor'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>

              {/* UI UX */}
              <motion.div whileHover={{ y: -5 }} className="bg-surface-container rounded-xl p-8 border border-white/5">
                <Brush className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">UI/UX</h4>
                <div className="flex flex-wrap gap-2">
                  {['Adobe XD', 'Figma'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>

              {/* Integrations */}
              <motion.div whileHover={{ y: -5 }} className="bg-surface-container rounded-xl p-8 border border-white/5">
                <ExternalLink className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">Integrations</h4>
                <div className="flex flex-wrap gap-2">
                  {['Third-party libraries', 'Maps', 'Push Notifications', 'Pusher', 'Socket.IO'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>

              {/* Deployment */}
              <motion.div whileHover={{ y: -5 }} className="bg-surface-container rounded-xl p-8 border border-white/5">
                <CloudUpload className="text-secondary mb-4 w-8 h-8" />
                <h4 className="font-headline text-xl font-bold mb-4">Deployment</h4>
                <div className="flex flex-wrap gap-2">
                  {['Google Play', 'Apple Store'].map(skill => (
                    <span key={skill} className="px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-full font-label text-xs">{skill}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Experience Timeline */}
        <section id="experience" className="py-32 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="mb-20">
              <p className="font-label text-secondary text-sm uppercase tracking-[0.2em] mb-4">Journey</p>
              <h3 className="font-headline text-5xl font-bold">Professional Experience</h3>
            </div>

            <div className="space-y-12">
              {[
                {
                  role: "Senior Mobile Developer",
                  company: "Andalusia Group",
                  period: "Aug 2024 – Present",
                  desc: [
                    "Leading the Flutter development team and supervising technical decisions",
                    "Responsible for restructuring and rebuilding the Andalusia Health and Dot Care app application using Clean Architecture to ensure scalability and maintainability",
                    "Re-architected core modules to improve testability, performance, and future feature expansion",
                    "Implemented best practices to enhance code quality and reduce technical debt"
                  ],
                  active: true
                },
                {
                  role: "Mid-Level Mobile Developer",
                  company: "Moltaqa Company",
                  period: "Jan 2024 – Aug 2024",
                  desc: [
                    "Reviewed and improved codebase quality on GitHub",
                    "Managed deployments and updates on both App Store and Google Play",
                    "Integrated third-party libraries and REST APIs",
                    "Built high-quality mobile apps with optimized performance"
                  ]
                },
                {
                  role: "Mobile Developer",
                  company: "Baianat",
                  period: "Jan 2022 – Jan 2024",
                  desc: [
                    "Built multi-module project structures for scalable mobile apps",
                    "Integrated GraphQL APIs and third-party libraries",
                    "Delivered high-performance applications across iOS and Android",
                    "Managed store releases and application updates"
                  ]
                },
                {
                  role: "Mobile Developer (Remote)",
                  company: "Berries",
                  period: "Part-time Remote Work (1 Year)",
                  desc: [
                    "Implemented Bloc architecture and clean architecture principles",
                    "Developed feature-rich apps with focus on usability and reliability",
                    "Set up and maintained CI/CD pipelines using CodeMagic"
                  ]
                }
              ].map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative pl-8 md:pl-12 border-l border-outline-variant/30 py-4"
                >
                  <div className={`absolute -left-[9px] top-8 w-4 h-4 rounded-full ${exp.active ? 'bg-secondary node-glow' : 'bg-outline-variant'}`}></div>
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                    <div>
                      <h4 className="font-headline text-2xl font-bold text-on-surface">{exp.role}</h4>
                      <p className="font-label text-primary">{exp.company}</p>
                    </div>
                    <div className="mt-2 md:mt-0 font-label text-on-surface-variant text-sm bg-surface-container-high px-4 py-1 rounded-full">
                      {exp.period}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.desc.map((bullet, bIdx) => (
                      <li key={bIdx} className="font-body text-on-surface-variant max-w-3xl leading-relaxed flex gap-2">
                        <span className="text-secondary mt-1.5">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 bg-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="mb-16">
              <p className="font-label text-secondary text-sm uppercase tracking-[0.2em] mb-4">Portfolio</p>
              <h3 className="font-headline text-5xl font-bold">Featured Projects</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Dotcare ESS",
                  category: "Employee Self-Service App",
                  desc: "Cross-platform employee self-service application for Andalusia employees, built to simplify HR operations and internal workflows. Worked on bug fixes, feature development, performance improvements, and overall app stability while continuously enhancing the user experience.",
                  tags: ["Flutter", "HR Tech", "Feature Development"],
                  playStore: "https://play.google.com/store/apps/details?id=com.andalusia.ess&hl=ar",
                  appStore: "https://apps.apple.com/eg/app/dotcare-ess/id1624893971"
                },
                {
                  title: "Andalusia Health",
                  category: "Healthcare Application",
                  desc: "Andalusia Health is a healthcare mobile application built to provide users with a smooth and reliable digital health experience. I contributed to improving the app structure, fixing issues, enhancing maintainability, and supporting performance and user experience improvements across the application.",
                  tags: ["Flutter", "Healthcare", "Maintainability"],
                  playStore: "https://play.google.com/store/apps/details?id=com.andalusia.health&hl=en",
                  appStore: "https://apps.apple.com/us/app/andalusia-health/id6462872140"
                },
                {
                  title: "Dot Care",
                  category: "Healthcare & Lifestyle Application",
                  desc: "Dot Care is a healthcare and lifestyle mobile application focused on improving usability and overall product quality. I worked on bug fixing, application enhancements, maintainability improvements, and continuous performance optimization to support a better user experience.",
                  tags: ["Flutter", "Healthcare", "Product Enhancement"],
                  playStore: "https://play.google.com/store/apps/details?id=net.andalusiagroup.andalusiabooking&hl=en",
                  appStore: "https://apps.apple.com/eg/app/dotcare-for-health-lifestyle/id972029385"
                },
                {
                  title: "Berries",
                  category: "Home Repair Services App",
                  desc: "Built the entire application from scratch, designing a scalable architecture using Clean Architecture, Bloc, and a multi-module structure. Developed core features including authentication, booking, contractor dashboards, payments, real-time updates, and notifications, while integrating Google Maps, Firebase, REST APIs, push notifications, and Socket.IO.",
                  tags: ["Flutter", "Firebase", "Google Maps", "CI/CD"],
                  playStore: "#",
                  appStore: "#",
                  status: "Private Project"
                },
                {
                  title: "Tatmeen",
                  category: "Counseling App",
                  desc: "Tatmeen is an online psychological and family counseling application designed for users seeking consultations and support through a smooth digital experience. I contributed to developing core user flows, improving booking and consultation experiences, enhancing app quality, and supporting a reliable multi-role product experience.",
                  tags: ["Flutter", "Counseling", "Booking"],
                  playStore: "https://play.google.com/store/apps/details?id=com.TatmeenApp.user&hl=en",
                  appStore: "https://apps.apple.com/eg/app/%D8%AA%D8%B7%D9%85%D9%8A%D9%86-tatmeen/id6473836983?l=ar"
                },
                {
                  title: "Tatmeen Provider",
                  category: "Provider App",
                  desc: "Tatmeen Provider is the companion application for consultants and service providers, designed to support consultation management and provider workflows. I worked on developing provider-side features, improving usability, supporting notifications and scheduling flows, and enhancing the overall multi-role system experience.",
                  tags: ["Flutter", "Provider App", "Consultation Management"],
                  playStore: "https://play.google.com/store/apps/details?id=com.TatmeenApp.consultant&hl=en",
                  appStore: "https://apps.apple.com/eg/app/tatmeen-provider/id6473837088?l=ar"
                },
                {
                  title: "Tmeny",
                  category: "Parenting & Pediatric App",
                  desc: "Tmeny is a parenting and pediatric mobile application designed to help parents access reliable medical guidance and consultation support throughout their child’s development journey. I contributed to improving app performance, maintaining key features, supporting feature development, and enhancing the overall user experience for a production mobile product.",
                  tags: ["Flutter", "Medical", "Performance", "Maintenance"],
                  playStore: "https://play.google.com/store/apps/details?id=com.drwlady.app&pli=1",
                  appStore: "#"
                },
                {
                  title: "Ajmal App",
                  category: "Muslim Well-Being App",
                  desc: "Ajmal is a Muslim well-being and productivity mobile application designed to support personal growth, emotional well-being, meaningful relationships, and purposeful living. I contributed to developing and maintaining major features, improving stability and app quality, and supporting a smoother overall user experience across the product.",
                  tags: ["Flutter", "Well-Being", "Productivity", "Maintenance"],
                  playStore: "https://play.google.com/store/apps/details?id=com.AjmalApp&pli=1",
                  appStore: "https://apps.apple.com/eg/app/ajmal/id6633426653"
                },
                {
                  title: "Otluo",
                  category: "Quran & Audio Platform",
                  desc: "Otluo is a Quran and Islamic content mobile application built to provide a rich reading and listening experience through audio recitations, digital Mushaf features, translations, tafsir, search, and daily reading support. I contributed to architecture and major feature development, and supported both Android and iOS releases while helping improve overall product quality and user experience.",
                  tags: ["Flutter", "Architecture", "Feature Development", "Cross-Platform"],
                  playStore: "https://play.google.com/store/apps/details?id=com.quran7m.free.main",
                  appStore: "https://apps.apple.com/eg/app/quran7m-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86-%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85/id1112583129"
                },
                {
                  title: "Nota",
                  category: "Notes, Tasks & Memories App",
                  desc: "Nota is a productivity mobile application designed to help users manage notes, tasks, and personal memories in one simple experience. I contributed to developing and maintaining core features, improving app usability, and supporting a polished Android release for a lightweight real-world product.",
                  tags: ["Flutter", "Productivity", "Notes", "Android"],
                  playStore: "https://play.google.com/store/apps/details?id=com.nota.notes_app",
                  appStore: "#"
                }
              ].map((project, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -8 }}
                  className="group bg-surface-container-low rounded-2xl overflow-hidden border border-white/5 flex flex-col"
                >
                  <div className="p-7 flex-grow">
                    <div className="flex gap-2 mb-4">
                      <span className="px-2 py-1 bg-primary/10 text-primary font-label text-[10px] uppercase tracking-wider rounded">{project.category}</span>
                    </div>
                    <h4 className="font-headline text-xl font-bold mb-3">{project.title}</h4>
                    <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">{project.desc}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2 py-1 bg-surface-container-high rounded font-label text-[10px]">{tag}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-5 pt-0 grid grid-cols-2 gap-3">
                    {project.playStore !== "#" && (
                      <a 
                        href={project.playStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 bg-surface-container-high text-on-surface rounded-xl font-bold text-xs hover:bg-primary hover:text-on-primary transition-all duration-300"
                      >
                        <Play className="w-3.5 h-3.5" />
                        Google Play
                      </a>
                    )}
                    {project.appStore !== "#" && (
                      <a 
                        href={project.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 bg-surface-container-high text-on-surface rounded-xl font-bold text-xs hover:bg-secondary hover:text-on-primary transition-all duration-300"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        App Store
                      </a>
                    )}
                    {project.playStore === "#" && project.appStore === "#" && (
                      <div className="col-span-2 flex items-center justify-center gap-2 py-3 bg-surface-container-high/50 text-on-surface-variant rounded-xl font-medium text-xs border border-white/5">
                        <Lock className="w-3.5 h-3.5 opacity-50" />
                        {project.status || "Private Project"}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-16 bg-surface">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-5 top-10 bottom-0 w-px bg-outline-variant/10" />
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 items-start"
              >
                {/* Timeline Icon Container */}
                <div className="relative z-10 flex-shrink-0 w-10 h-10 rounded-full bg-surface-container-high border border-white/10 flex items-center justify-center text-primary shadow-sm">
                  <School className="w-5 h-5" />
                </div>
                
                {/* Subtle Content Container */}
                <div className="flex-grow bg-surface-container-low/30 backdrop-blur-sm border border-white/5 rounded-2xl p-6 md:p-8 transition-all duration-300 hover:bg-surface-container-low/50 hover:border-white/10">
                  <h4 className="font-headline text-xl md:text-2xl font-bold text-on-surface mb-2">
                    Bachelor of Computer Science
                  </h4>
                  <p className="text-on-surface-variant font-body text-sm md:text-base opacity-80 leading-relaxed">
                    Faculty of Computers and Information Sciences - Mansoura University, 09/2017 - 08/2021
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 bg-surface relative overflow-hidden">
          {/* Subtle Background Glow */}
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,45%)_minmax(0,1fr)] gap-12 lg:gap-20 items-start">
              <div className="space-y-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <p className="font-label text-secondary text-sm uppercase tracking-[0.3em] mb-4">Get In Touch</p>
                  <h3 className="font-headline text-4xl md:text-5xl font-bold mb-6 leading-tight">Let's build something <span className="text-primary">extraordinary</span> together.</h3>
                  <p className="text-on-surface-variant font-body text-lg max-w-md leading-relaxed">
                    Whether you have a project in mind or just want to say hello, my inbox is always open.
                  </p>
                </motion.div>
                
                <div className="flex flex-col gap-4 w-full">
                  {[
                    { 
                      icon: <Mail className="w-5 h-5" />, 
                      label: "EMAIL ADDRESS", 
                      value: "mohamedibrahim7553@gmail.com",
                      link: "mailto:mohamedibrahim7553@gmail.com"
                    },
                    { 
                      icon: <MessageCircle className="w-5 h-5" />, 
                      label: "WHATSAPP", 
                      value: "+20 115 368 0579",
                      link: "https://wa.me/201153680579"
                    },
                    { 
                      icon: <MessageCircle className="w-5 h-5" />, 
                      label: "ALTERNATE WHATSAPP", 
                      value: "+20 109 025 1984",
                      link: "https://wa.me/201090251984"
                    },
                    { 
                      icon: <Linkedin className="w-5 h-5" />, 
                      label: "LINKEDIN", 
                      value: "Mohamed Ibrahim",
                      copyValue: "https://www.linkedin.com/in/mohamed-ibrahim-1366041bb/",
                      link: "https://www.linkedin.com/in/mohamed-ibrahim-1366041bb/"
                    },
                    { 
                      icon: <Github className="w-5 h-5" />, 
                      label: "GITHUB", 
                      value: "github.com/mohamedebrahim4399",
                      link: "https://github.com/mohamedebrahim4399"
                    }
                  ].map((item, idx) => (
                    <ContactItem key={idx} item={item} />
                  ))}
                </div>
              </div>

              <div className="w-full">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1c1b1b] py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <div className="text-xl font-bold text-primary font-headline mb-2">Mohamed Ibrahim</div>
            <p className="text-on-surface-variant text-sm font-body">
              © {new Date().getFullYear()} Mohamed Ibrahim. Senior Flutter Developer.
            </p>
          </div>
          
          <div className="flex items-center gap-8 md:gap-10">
            <a 
              href="https://github.com/mohamedebrahim4399" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-on-surface-variant hover:text-primary transition-all duration-300 text-[10px] font-label uppercase tracking-[0.25em] hover:-translate-y-0.5"
            >
              GitHub
            </a>
            <a 
              href="https://www.linkedin.com/in/mohamed-ibrahim-1366041bb/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-on-surface-variant hover:text-primary transition-all duration-300 text-[10px] font-label uppercase tracking-[0.25em] hover:-translate-y-0.5"
            >
              LinkedIn
            </a>
            <a 
              href="mailto:mohamedibrahim7553@gmail.com" 
              className="text-on-surface-variant hover:text-primary transition-all duration-300 text-[10px] font-label uppercase tracking-[0.25em] hover:-translate-y-0.5"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
