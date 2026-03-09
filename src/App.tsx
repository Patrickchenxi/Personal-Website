import { motion } from "motion/react";
import { ArrowRight, Briefcase, GraduationCap, Mail, MapPin, Terminal, User } from "lucide-react";
import { PROFILE } from "./data";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#00FF00] selection:text-black">
      {/* Header / Hero */}
      <header className="border-b-2 border-white relative overflow-hidden">
        <div className="p-6 md:p-12 lg:p-24">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display text-6xl md:text-8xl lg:text-[12vw] leading-[0.85] uppercase tracking-tighter"
          >
            {PROFILE.name.split(' ')[0]} <br />
            <span className="text-[#00FF00]">{PROFILE.name.split(' ').slice(1).join(' ')}</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-xl">
              <h2 className="font-mono text-xl md:text-2xl text-gray-400 mb-4">
                {PROFILE.headline}
              </h2>
              <div className="flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-[#00FF00]">
                <MapPin size={16} />
                <span>{PROFILE.location}</span>
              </div>
            </div>
            
            <div className="flex gap-4">
              <a 
                href={PROFILE.contact.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="group flex items-center gap-2 border-2 border-white px-6 py-3 font-mono text-sm uppercase tracking-widest hover:bg-[#00FF00] hover:text-black hover:border-[#00FF00] transition-colors"
              >
                LinkedIn
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={`mailto:${PROFILE.contact.email}`}
                className="group flex items-center gap-2 border-2 border-white px-6 py-3 font-mono text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
              >
                <Mail size={16} />
                Email
              </a>
            </div>
          </motion.div>
        </div>

        {/* Marquee */}
        <div className="border-t-2 border-white bg-[#00FF00] text-black py-3 overflow-hidden flex whitespace-nowrap">
          <div className="animate-marquee flex gap-8 font-display text-4xl uppercase tracking-wider">
            {PROFILE.skills.map((skill, i) => (
              <span key={i} className="flex items-center gap-8">
                {skill} <span className="text-xl">✦</span>
              </span>
            ))}
            {/* Duplicate for seamless loop */}
            {PROFILE.skills.map((skill, i) => (
              <span key={`dup-${i}`} className="flex items-center gap-8">
                {skill} <span className="text-xl">✦</span>
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 border-b-2 border-white">
        
        {/* Left Column - About & Education */}
        <div className="lg:col-span-5 border-b-2 lg:border-b-0 lg:border-r-2 border-white">
          {/* About Section */}
          <section className="p-6 md:p-12 border-b-2 border-white">
            <div className="flex items-center gap-4 mb-8">
              <User size={32} className="text-[#00FF00]" />
              <h3 className="font-display text-5xl uppercase tracking-tight">About</h3>
            </div>
            <p className="font-sans text-lg leading-relaxed text-gray-300">
              {PROFILE.about}
            </p>
          </section>

          {/* Education Section */}
          <section className="p-6 md:p-12">
            <div className="flex items-center gap-4 mb-8">
              <GraduationCap size={32} className="text-[#00FF00]" />
              <h3 className="font-display text-5xl uppercase tracking-tight">Education</h3>
            </div>
            <div className="space-y-12">
              {PROFILE.education.map((edu, i) => (
                <div key={i} className="relative group">
                  <div className="absolute -inset-4 border-2 border-transparent group-hover:border-[#00FF00] transition-colors pointer-events-none" />
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h4 className="font-mono text-xl font-bold text-[#00FF00]">{edu.school}</h4>
                    <span className="font-mono text-sm text-gray-500 shrink-0">{edu.date}</span>
                  </div>
                  <p className="font-sans text-lg font-medium mb-4">{edu.degree}</p>
                  <ul className="space-y-2">
                    {edu.details.map((detail, j) => (
                      <li key={j} className="font-mono text-sm text-gray-400 flex gap-2">
                        <span className="text-[#00FF00]">›</span> {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column - Experience & Projects */}
        <div className="lg:col-span-7">
          {/* Experience Section */}
          <section className="p-6 md:p-12 border-b-2 border-white">
            <div className="flex items-center gap-4 mb-12">
              <Briefcase size={32} className="text-[#00FF00]" />
              <h3 className="font-display text-5xl uppercase tracking-tight">Experience</h3>
            </div>
            <div className="space-y-16">
              {PROFILE.experience.map((exp, i) => (
                <div key={i} className="relative">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 mb-4">
                    <h4 className="font-display text-3xl uppercase tracking-wide">{exp.role}</h4>
                    <span className="font-mono text-sm text-[#00FF00] border border-[#00FF00] px-2 py-1">
                      {exp.date}
                    </span>
                  </div>
                  <div className="font-mono text-lg text-gray-300 mb-2">
                    {exp.company} <span className="text-gray-600">//</span> {exp.type}
                  </div>
                  <div className="font-mono text-xs text-gray-500 mb-6 uppercase tracking-widest">
                    {exp.location}
                  </div>
                  <ul className="space-y-3">
                    {exp.description.map((desc, j) => (
                      <li key={j} className="font-sans text-gray-400 flex items-start gap-3">
                        <div className="w-1.5 h-1.5 bg-[#00FF00] mt-2 shrink-0" />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects Section */}
          <section className="p-6 md:p-12 bg-white text-black">
            <div className="flex items-center gap-4 mb-12">
              <Terminal size={32} className="text-black" />
              <h3 className="font-display text-5xl uppercase tracking-tight">Projects</h3>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {PROFILE.projects.map((proj, i) => (
                <div key={i} className="border-4 border-black p-6 md:p-8 hover:bg-black hover:text-white transition-colors group">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
                    <h4 className="font-display text-2xl uppercase leading-tight group-hover:text-[#00FF00] transition-colors">
                      {proj.name}
                    </h4>
                    <span className="font-mono text-sm font-bold border-2 border-black group-hover:border-white px-3 py-1 shrink-0">
                      {proj.date}
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {proj.description.map((desc, j) => (
                      <li key={j} className="font-sans text-sm md:text-base flex items-start gap-3">
                        <span className="font-mono font-bold group-hover:text-[#00FF00] transition-colors">0{j+1}</span>
                        <span className="opacity-80 group-hover:opacity-100 transition-opacity">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-sm text-gray-500 uppercase tracking-widest">
        <div>© {new Date().getFullYear()} {PROFILE.name}</div>
        <div className="flex gap-6">
          <a href={PROFILE.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#00FF00] transition-colors">LinkedIn</a>
          <a href={`mailto:${PROFILE.contact.email}`} className="hover:text-[#00FF00] transition-colors">Email</a>
        </div>
        <div>Built for the future</div>
      </footer>
    </div>
  );
}
