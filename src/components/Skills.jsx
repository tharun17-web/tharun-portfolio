import { motion } from "framer-motion";
import { FaJava, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiJavascript, SiReact, SiExpress, SiFirebase, SiMysql, SiVercel } from "react-icons/si";

const groups = [
  {
    label: "Languages",
    skills: [
      { name: "Java", icon: FaJava },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    label: "Frontend",
    skills: [
      
      { name: "HTML5", icon: FaHtml5 },
      { name: "CSS3", icon: FaCss3Alt },
    ],
  },
  {
    label: "Backend & Data",
    skills: [
     
     
      { name: "Firebase", icon: SiFirebase },
      { name: "MySQL", icon: SiMysql },
    ],
  },
  {
    label: "Tooling & Deploy",
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const card = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
};

function Skills() {
  return (
    <section id="skills" className="bg-panel/20 text-ink py-24 md:py-32 px-6 border-y border-line/60">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // skills
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-14">
          Technologies I work with
        </h2>

        <div className="space-y-12">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-muted mb-5">
                {group.label}
              </h3>

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={container}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
              >
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      variants={card}
                      className="group flex items-center gap-3 bg-panel border border-line rounded-xl p-5 hover:border-accent-soft hover:-translate-y-1 hover:shadow-[0_0_0_1px_var(--color-accent-soft),0_12px_30px_-12px_var(--color-accent-dim)] transition-all duration-300"
                    >
                      <Icon
                        size={22}
                        className="text-accent-soft group-hover:text-accent-2 transition-colors shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-medium text-sm md:text-base">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
