import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "ProjectForge AI",
    description:
      "AI-powered software engineering workspace that generates personalized project blueprints, architecture guidance, development roadmaps, and interview preparation based on developer skills and career goals.",
    tech: [
      "Java",
      "Spring Boot",
      "React",
      "MySQL",
      "Groq API",
      "JWT",
    ],
    github: "https://github.com/tharun17-web/projectforge-ai",
    image: "/images/projectforge-dashboard.png",
    alt: "ProjectForge AI Dashboard",
  },
  {
    title: "MarkPilot AI",
    description:
      "AI-powered University of Madras marksheet analyzer using OCR, Google Gemini AI, Firebase, and React. Extracts marks from uploaded marksheets, allows editing, stores records, and supports structured data management.",
    tech: [
      "React",
      "Node.js",
      "Express",
      "Firebase",
      "Gemini AI",
      "OCR",
    ],
    github: "https://github.com/tharun17-web/MarkPilot-AI",
    image: "/images/markpilot-dashboard.png",
    alt: "MarkPilot AI Dashboard",
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="bg-panel/20 text-ink py-24 md:py-32 px-6 border-y border-line/60"
    >
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // selected works
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-14">
          Selected Works
        </h2>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -60 : 60,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                margin: "-80px",
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="grid lg:grid-cols-2 rounded-2xl border border-line bg-panel/50 overflow-hidden hover:border-accent-soft/50 transition-colors duration-300"
            >
              <div
                className={`relative overflow-hidden bg-void ${
                  index % 2 !== 0 ? "lg:order-2" : ""
                }`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className="w-full h-full min-h-[300px] object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div
                className={`p-8 md:p-10 ${
                  index % 2 !== 0 ? "lg:order-1" : ""
                }`}
              >
                <h3 className="font-display text-3xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-muted mt-5 leading-8">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-3 py-1 rounded-full border border-line text-accent-soft"
                    >
                      {tech}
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
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;