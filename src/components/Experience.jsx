import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

function Experience() {
  return (
    <section id="experience" className="bg-void text-ink py-24 md:py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // experience
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-14">
          Internship Experience
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative pl-10"
        >
          <span className="absolute left-3 top-2 bottom-2 w-px bg-line" aria-hidden="true" />
          <span className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-accent/15 border border-accent-soft/50 text-accent-soft">
            <Briefcase size={13} />
          </span>

          <div className="rounded-2xl border border-line bg-panel/40 p-8 hover:border-accent-soft/40 transition-colors">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Junior Software Trainee
                </h3>
                <p className="text-accent-soft mt-1">
                  Eagle High Tech Softclou Pvt. Ltd.
                </p>
              </div>

              <p className="font-mono text-xs md:text-sm text-muted rounded-full border border-line px-3 py-1 w-fit">
                May 2025 – June 2025
              </p>
            </div>

            <p className="text-muted leading-8 mt-6">
              Worked on full-stack web development, collaborated with the
              development team, improved application features, fixed bugs,
              and gained hands-on experience with modern web technologies
              and software development practices.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
