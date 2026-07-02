import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <section id="education" className="bg-panel/20 text-ink py-24 md:py-32 px-6 border-y border-line/60">
      <div className="max-w-5xl mx-auto">
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // education
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-14">
          Academic Background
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
            <GraduationCap size={13} />
          </span>

          <div className="rounded-2xl border border-line bg-panel/50 p-8 hover:border-accent-soft/40 transition-colors">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Bachelor of Computer Applications (BCA)
                </h3>
                <p className="text-accent-soft mt-1">
                  St. Thomas College of Arts and Science
                </p>
              </div>

              <p className="font-mono text-xs md:text-sm text-muted rounded-full border border-line px-3 py-1 w-fit">
                2023 – 2026
              </p>
            </div>

            <p className="text-muted leading-8 mt-6">
              Studied software development, database management,
              programming, cloud computing and web technologies while
              actively participating in hackathons and building real-world
              software projects.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Education;
