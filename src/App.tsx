/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Terminal, Settings, Github, Linkedin, Cpu, Activity, Zap, Bug } from "lucide-react";

const navLinks = ["Archive", "Essays", "Photography", "Dispatch"];

const stats = [
  { label: "Code Velocity", value: "240", unit: "WPM", color: "primary" },
  { label: "System Uptime", value: "99.9", unit: "%", color: "secondary" },
  { label: "Nitrous Commits", value: "4.2k", unit: "", color: "primary" },
  { label: "Bug Drift", value: "0.02", unit: "", color: "secondary" },
];

const projects = [
  {
    title: "NITRO FRAMEWORK",
    tag: "FEATURE",
    description: "High-performance UI engine optimized for low-latency data visualization and real-time telemetry streaming in competitive environments.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbNqnhDh3WPkKWhjhdqvBv7EmvVnRb7-ZxlU2PbR9C7cF5FgFbdvSxUEBVO4IiBYVqFNRLmIuwdO12cQdPQWnFuCSJvDBQTrH2kA1VdSTrZIMJn1b89ugVvS4Nx2BwmUeJbsEJ5DKoTwnMbuUkjeBcH8znAT0ystTEj-52AH6OL306RsDOSaG3Y2sYs1gco1z7T7dH1mjABjJZUU2gP2aVeWE67CyGpvwoAd9gX6XAHg0YOK4i7RljmWJWZlu313mE4CQegjD1aA",
    color: "primary",
    icon: <Activity className="w-4 h-4" />
  },
  {
    title: "VELOCITY UI",
    tag: "MATERIAL",
    description: "A decentralized design token system for automotive dashboards, integrating blockchain-verified telemetry components.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJE6HWLc5uXRvq25SUfX_EPckho7ZLgSIlxapBmTvGiUopVrRGbL-8s1Admuki-dU4OOjDFjR-Ri3AX-fk5VYNDx762qguL6gxTdVIuBzSYnBKtiQithzOz44BPAizoMYE7orUsuk91ddgTKXS0ns31N1nCQvB87s3VGRGTFJd4vxy_iy-BZgqi7vHMUmH5W_dvowAPXCH-6Xb-jh_YKfpXfh3nIGYNZuyQbQAUgLOTpltc2SnTjT4InQR2AldQC7ukCruxR4eRg",
    color: "secondary",
    icon: <Zap className="w-4 h-4" />
  },
  {
    title: "DRIFT LOGIC",
    tag: "STUDY",
    description: "Algorithmic state management library designed to handle unpredictable user flows with buttery smooth transitions.",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwqNx737Py7UrFVpq31BqfnIcbYymPU6S_LpKhZDbh8nSA9p3CHUGXROD-oqkyZoJGdPkvz8TwQxxBezunUWZHTH9QwziaZymagxXG-5Cue0GUcQTwqmAs8m4HfqcMzo7oFMT-x-1gW5lqP_4l6Xu4KFhZPl0-4-wvCoXpeQrz6hwLr4-Jdx5vyqnWClYaY1V9tfV2QcDQvpID0zRHiF_dsReGX1JH4xohRjx7sbA1X7vp_fhUvEaO7Z4xFSHr9UlooYlZK9j8KQ",
    color: "primary",
    icon: <Bug className="w-4 h-4" />
  },
];

const technicalSpecs = [
  {
    id: "01",
    title: "Engine Specs",
    color: "primary",
    items: [
      { key: "Architecture", value: "Micro-Service" },
      { key: "Core Library", value: "React 18.x" },
      { key: "State Valve", value: "Zustand//Turbo" },
    ],
  },
  {
    id: "02",
    title: "Aero Dynamics",
    color: "primary",
    items: [
      { key: "Styling", value: "Tailwind//JIT" },
      { key: "Animations", value: "Framer//Nitro" },
      { key: "Layout", value: "Bento Grid" },
    ],
  },
  {
    id: "03",
    title: "Transmission",
    color: "primary",
    items: [
      { key: "Protocols", value: "GraphQL//gRPC" },
      { key: "Pipeline", value: "Github//CI-CD" },
      { key: "Hosting", value: "Vercel//Edge" },
    ],
  },
];

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-body selection:bg-primary selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-baseline px-12 h-24 bg-surface/90 backdrop-blur-sm border-b border-primary/20">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-3xl font-headline font-bold italic tracking-tighter text-primary"
        >
          MONOGRAPH
        </motion.div>

        <nav className="hidden md:flex gap-10">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href={`#${link.toLowerCase()}`}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
                i === 0 
                  ? "border-b border-primary pb-1" 
                  : "opacity-40 hover:opacity-100"
              }`}
            >
              {link}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest font-bold">
          <span>ISSUE NO. 042</span>
          <div className="flex gap-2">
            <button className="opacity-40 hover:opacity-100 transition-opacity">
              <Terminal className="w-4 h-4" />
            </button>
            <button className="opacity-40 hover:opacity-100 transition-opacity">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-40 pb-24 px-4 md:px-12 max-w-7xl mx-auto w-full flex-grow">
        {/* Editorial Hero Section */}
        <section className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Featured Info */}
          <div className="lg:col-span-4 flex flex-col justify-between py-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <span className="inline-block px-2 py-0.5 bg-primary text-surface text-[9px] uppercase tracking-widest font-bold mb-6">
                  DEVELOPMENT
                </span>
                <h1 className="text-7xl md:text-8xl font-headline italic leading-[0.85] tracking-tighter mb-8">
                  The <br/>Architecture <br/>of Velocity
                </h1>
                <p className="text-sm leading-relaxed opacity-70 max-w-[300px]">
                  An exploration of minimalist digital structures and high-performance telemetry, where light and code define the human experience.
                </p>
              </div>
              
              <div className="pt-6">
                <button className="flex items-center gap-6 group">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold border-b border-primary pb-1 group-hover:pr-4 transition-all transition-duration-500">
                    Full Telemetry Essay
                  </span>
                  <div className="w-12 h-px bg-primary group-hover:w-16 transition-all transition-duration-500"></div>
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="border-t border-primary/10 pt-6 space-y-1 mt-12 lg:mt-0"
            >
              <div className="text-[9px] uppercase tracking-[0.2em] opacity-40 font-bold">Profile by</div>
              <div className="text-sm font-headline italic">Velocity Dev / Rank S-Class</div>
            </motion.div>
          </div>

          {/* Hero Visual */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="lg:col-span-8 relative aspect-video lg:aspect-auto h-full min-h-[500px] overflow-hidden"
          >
            <img 
              src="https://picsum.photos/seed/editorial-minimalism/1920/1080?grayscale"
              alt="Editorial Visual"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale opacity-90"
            />
            <div className="absolute inset-0 bg-primary/5 mix-blend-multiply"></div>
            <div className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.3em] font-bold opacity-60">
              Personal Telemetry V.4.0.2 / New Mexico Study
            </div>
            {/* Overlapping Profile Image (as an insert) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="absolute top-12 -left-6 w-48 aspect-[3/4] bg-surface-container p-0.5 editorial-border hidden lg:block"
            >
               <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKO7gtL-OQfNBhe5_eRkX5dEyaZZmquLaZluEUrcPPAlTvJXQltP6zqVNx3c54aVQrKA5boknzMXuI4YHuFLmagHgofc7kbZ1dIuzZ-nakCDEJ-tG7s2kdT9_RP-D0rrAy1pKe8SuofnJCAQVXTUXGLxmLMTJjUWrSiIpD2O1poJ2X_0uuCHXkzJUgF-l4phRfRcFy9J_awK8w8l5p-VOErsocdr7F1ciV-skRRaiXD6gtUiLocBoV8yMCrUGoE6o-a_w36I-p_g" 
                alt="Profile Insert" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale" 
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Stats Grid - Minimal Editorial style */}
        <section className="mb-32">
           <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-4 gap-px bg-primary/10"
            >
              {stats.map((stat) => (
                <motion.div 
                  key={stat.label}
                  variants={itemVariants}
                  className="bg-surface p-10 flex flex-col justify-between"
                >
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-4">
                    {stat.label}
                  </p>
                  <div>
                    <span className="text-5xl font-headline italic">{stat.value}</span>
                    <span className="text-xs uppercase tracking-widest ml-2 opacity-30">{stat.unit}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
        </section>

        {/* Project Section - Clean Grid */}
        <section className="mt-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <h2 className="text-5xl font-headline italic tracking-tighter uppercase">Project Garage</h2>
            <div className="flex items-center gap-4">
              <div className="h-px w-24 bg-primary/20"></div>
              <p className="text-[10px] tracking-[0.4em] opacity-40 uppercase font-bold">
                // 作品集 01-03
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
             {projects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`flex flex-col ${
                  idx === 1 ? 'md:col-span-8' : 'md:col-span-4'
                } border-t border-primary pt-8`}
              >
                <div className={`relative ${idx === 1 ? 'h-[400px]' : 'h-[240px]'} bg-surface-container overflow-hidden mb-6`}>
                   <img 
                    src={project.img} 
                    alt={project.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 grayscale hover:grayscale-0 transition-all transition-duration-700" 
                  />
                   <div className="absolute top-4 right-4 text-[9px] uppercase tracking-[0.3em] font-bold opacity-40 mix-blend-difference">
                    {project.tag}
                  </div>
                </div>
                
                <h3 className="text-2xl font-headline italic mb-2">{project.title}</h3>
                <p className="text-xs leading-relaxed opacity-60 mb-8 max-w-[400px]">
                  {project.description}
                </p>
                
                <div className="flex gap-8 mt-auto lowercase font-headline italic text-sm border-t border-primary/5 pt-4">
                  <button className="opacity-40 hover:opacity-100 transition-opacity">view_source</button>
                  <button className="opacity-40 hover:opacity-100 transition-opacity">live_demo</button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Technical Specs - Editorial List */}
        <section className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-24">
          {technicalSpecs.map((spec) => (
            <motion.div 
              key={spec.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col"
            >
              <div className="text-[40px] font-headline font-bold opacity-5 mb-2 leading-none">{spec.id}</div>
              <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold border-b border-primary pb-4 mb-8">
                {spec.title}
              </h4>
              <ul className="space-y-4">
                {spec.items.map((item) => (
                  <li key={item.key} className="flex justify-between items-baseline gap-4">
                    <span className="text-[10px] uppercase tracking-widest opacity-40 font-bold whitespace-nowrap">{item.key}</span> 
                    <div className="h-px flex-grow bg-primary/5"></div>
                    <span className="text-sm font-headline italic whitespace-nowrap">{item.value}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full px-12 py-24 border-t border-primary/10 bg-surface mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="space-y-4">
            <div className="text-2xl font-headline font-bold italic tracking-tighter text-primary/40 uppercase">
              // STATIC_VOID
            </div>
            <p className="text-[9px] tracking-[0.4em] uppercase opacity-30 font-bold max-w-sm leading-relaxed">
              AN INDEPENDENT EXPLORATION OF DIGITAL MATERIALISM AND HIGH-FIDELITY SYNTAX.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-[10px] uppercase tracking-[0.3em] font-bold">
            <div className="space-y-4">
              <div className="opacity-20">Contact</div>
              <a href="#" className="block hover:opacity-40 transition-opacity">Direct Query</a>
              <a href="#" className="block hover:opacity-40 transition-opacity">Dispatch</a>
            </div>
            <div className="space-y-4">
              <div className="opacity-20">Archive</div>
              <a href="#" className="block hover:opacity-40 transition-opacity">Github</a>
              <a href="#" className="block hover:opacity-40 transition-opacity">Linkedin</a>
            </div>
            <div className="space-y-4">
              <div className="opacity-20">System</div>
              <div className="opacity-40">Running on Nitrous 4x</div>
              <div className="opacity-40 text-[8px]">© 2024 STATIC_VOID</div>
            </div>
          </div>
        </div>
      </footer>

      {/* Vertical Side labels for Editorial feel */}
      <div className="fixed right-6 bottom-32 hidden xl:block pointer-events-none">
        <div className="writing-vertical-rl rotate-180 text-[8px] uppercase tracking-[0.8em] opacity-20 font-bold">
          SPRING COLLECTION // SYNC: 18:42:07
        </div>
      </div>
    </div>
  );
}
