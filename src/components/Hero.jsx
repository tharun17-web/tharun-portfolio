import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Download, ArrowDown } from "lucide-react";

const stats = [
  { value: "1", label: "Featured Project" },
  { value: "1", label: "Internship" },
  { value: "2026", label: "Graduate" },
];

function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center bg-void text-ink px-6 pt-28 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 bg-glow-top" aria-hidden="true" />
      <div className="absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_20%,black,transparent)]" aria-hidden="true" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative max-w-5xl text-center"
      >
        <motion.div variants={item} className="flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/60 px-4 py-1.5 font-mono text-xs text-accent-soft">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            open to software engineer roles
          </span>
        </motion.div>

        <motion.p
          variants={item}
          className="font-mono mt-8 text-accent-soft text-sm tracking-[0.3em] uppercase"
        >
          $ whoami
        </motion.p>

        <motion.h1
          variants={item}
          className="font-display mt-4 text-6xl sm:text-7xl md:text-8xl font-semibold leading-[0.95] tracking-tight text-gradient"
        >
          Tharun
        </motion.h1>

        <motion.p
          variants={item}
          className="font-display mt-5 text-xl md:text-2xl text-ink/80"
        >
          Software Engineer &amp; Full-Stack Developer
        </motion.p>

        <motion.p
          variants={item}
          className="mt-6 text-base md:text-lg text-muted leading-relaxed max-w-2xl mx-auto"
        >
          BCA Graduate passionate about Java programming, Artificial Intelligence, and software development. Eager to build reliable, user-focused applications while continuously learning modern technologies and best practices.
        </motion.p>

        <motion.div
          variants={item}
          className="flex flex-wrap justify-center gap-4 mt-10"
        >
          <a
            href="/resume/Tharun_Resume.pdf"
            download
            className="group flex items-center gap-2 bg-accent hover:bg-accent-dim transition-colors px-6 py-3 rounded-xl font-semibold text-void"
          >
            <Download size={18} className="transition-transform group-hover:-translate-y-0.5" />
            Resume
          </a>

          <a
            href="https://github.com/tharun17-web"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-line hover:border-accent-soft hover:text-accent-soft transition-colors px-6 py-3 rounded-xl"
          >
            <FaGithub size={18} />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/tharunb07"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border border-line hover:border-accent-soft hover:text-accent-soft transition-colors px-6 py-3 rounded-xl"
          >
            <FaLinkedin size={18} />
            LinkedIn
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="grid grid-cols-3 gap-6 md:gap-10 mt-20 max-w-2xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-panel/40 py-6 hover:border-accent-soft/50 transition-colors"
            >
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-accent-soft">
                {stat.value}
              </h2>
              <p className="text-muted text-sm mt-2">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          variants={item}
          aria-label="Scroll to About section"
          className="mt-16 inline-flex flex-col items-center gap-2 text-muted hover:text-accent-soft transition-colors"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase">scroll</span>
          <ArrowDown size={16} className={reduceMotion ? "" : "animate-bounce"} />
        </motion.a>
      </motion.div>
    </section>
  );
}

export default Hero;
