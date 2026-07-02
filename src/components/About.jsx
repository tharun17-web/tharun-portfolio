import { motion } from "framer-motion";

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const profile = [
  { key: "role", value: '"Software Engineer"' },
  { key: "degree", value: '"BCA — 2026"' },
  { key: "focus", value: "[\"AI\", \"Full-Stack\", \"Cloud\"]" },
  { key: "stack", value: '"Java · React · Node.js · Firebase"' },
  { key: "status", value: '"open_to_work"' },
];

function About() {
  return (
    <section id="about" className="relative bg-void text-ink py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-start">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={reveal}
        >
          <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
            // about
          </p>

          <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 leading-tight">
            Passionate about building software that solves real problems.
          </h2>

          <p className="text-muted text-lg mt-8 leading-8 max-w-xl">
            I am a BCA graduate with a strong interest in Java, software development, and Artificial Intelligence. I enjoy learning new technologies, solving real-world problems, and continuously improving my programming skills.

My goal is to begin my career as a Software Engineer where I can contribute, learn from experienced professionals, and build impactful software solutions.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={reveal}
          transition={{ delay: 0.15 }}
          className="glass-panel rounded-2xl p-6 md:p-8 font-mono text-sm leading-7"
        >
          <div className="flex items-center gap-2 pb-4 mb-4 border-b border-line">
            <span className="w-3 h-3 rounded-full bg-accent-2/70" />
            <span className="w-3 h-3 rounded-full bg-accent-soft/70" />
            <span className="w-3 h-3 rounded-full bg-accent-dim/70" />
            <span className="ml-2 text-muted text-xs">profile.json</span>
          </div>

          <p className="text-muted">{"{"}</p>
          {profile.map((line) => (
            <p key={line.key} className="pl-4">
              <span className="text-accent-2">{line.key}</span>
              <span className="text-muted">: </span>
              <span className="text-accent-soft">{line.value}</span>
              <span className="text-muted">,</span>
            </p>
          ))}
          <p className="text-muted">{"}"}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
