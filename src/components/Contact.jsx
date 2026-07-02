import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const links = [
  { href: "https://github.com/tharun17-web", label: "GitHub", icon: FaGithub },
  { href: "https://www.linkedin.com/in/tharunb07", label: "LinkedIn", icon: FaLinkedin },
  { href: "mailto:raghultharun72@gmail.com", label: "Email", icon: FaEnvelope },
];

function Contact() {
  return (
    <section id="contact" className="relative bg-void text-ink py-24 md:py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-glow-top opacity-60" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative max-w-3xl mx-auto text-center glass-panel rounded-3xl px-8 py-14 md:px-14"
      >
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // contact
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4">
          Let's Build Something Great Together
        </h2>

        <p className="text-muted mt-6 text-lg leading-8 max-w-xl mx-auto">
          I'm actively looking for Software Engineer and Full Stack Developer
          opportunities. Feel free to reach out.
        </p>

        <div className="flex justify-center gap-4 mt-10">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={link.label}
                className="flex items-center justify-center w-14 h-14 rounded-2xl border border-line text-xl text-ink hover:text-accent-soft hover:border-accent-soft hover:-translate-y-1 transition-all duration-300"
              >
                <Icon />
              </a>
            );
          })}
        </div>
      </motion.div>

      <footer className="relative max-w-3xl mx-auto text-center mt-14">
        <p className="font-mono text-xs text-muted tracking-wide">
          © {new Date().getFullYear()} Tharun. Built with React, Vite &amp; Tailwind CSS.
        </p>
      </footer>
    </section>
  );
}

export default Contact;
