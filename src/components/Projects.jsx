import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, Sparkles } from "lucide-react";

const project = {
  title: "MarkPilot AI",
  description:
    "AI-powered University of Madras marksheet analyzer using OCR, Google Gemini AI, Firebase, and React. Extracts marks from uploaded marksheets, allows editing, stores records, and supports structured data management.",
  tech: ["React", "Node.js", "Express", "Firebase", "Gemini AI", "OCR"],
  github: "https://github.com/tharun17-web/MarkPilot-AI",
  demo: "https://mark-pilot-80xzfh1mk-tharun17-webs-projects.vercel.app/",
};

function Projects() {
  return (
    <section id="projects" className="bg-panel/20 text-ink py-24 md:py-32 px-6 border-y border-line/60">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // featured project
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-14">
          Featured Project
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid lg:grid-cols-2 rounded-2xl border border-line bg-panel/50 overflow-hidden hover:border-accent-soft/50 transition-colors duration-300"
        >
          <div className="relative overflow-hidden bg-void">
  <img
    src="/images/markpilot-dashboard.png"
    alt="MarkPilot AI Dashboard"
    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
  />
</div>
          <div className="p-8 md:p-10">
            <h3 className="font-display text-3xl font-semibold">
              {project.title}
            </h3>

            <p className="text-muted mt-5 leading-8">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1 rounded-full border border-line text-accent-soft"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-accent hover:bg-accent-dim text-void font-semibold transition-colors"
              >
                <FaGithub size={16} />
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-line hover:border-accent-soft hover:text-accent-soft transition-colors"
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Projects;
