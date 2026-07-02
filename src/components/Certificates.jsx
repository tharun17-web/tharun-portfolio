import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certificates = [
  { title: "NPTEL Cloud Computing", issuer: "NPTEL" },
  { title: "IBM SkillBuild", issuer: "IBM" },
  { title: "Java Full Stack Training", issuer: "Training Program" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const card = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Certificates() {
  return (
    <section id="certificates" className="bg-void text-ink py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-soft text-sm tracking-[0.3em] uppercase">
          // certifications
        </p>

        <h2 className="font-display text-4xl md:text-5xl font-semibold mt-4 mb-14">
          Learning &amp; Certifications
        </h2>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
          className="grid sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {certificates.map((certificate) => (
            <motion.div
              key={certificate.title}
              variants={card}
              className="bg-panel/40 border border-line rounded-2xl p-7 hover:border-accent-soft/60 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-accent/10 border border-accent-soft/30 text-accent-soft mb-5">
                <Award size={20} />
              </span>
              <h3 className="text-lg font-semibold leading-snug">
                {certificate.title}
              </h3>
              <p className="text-muted text-sm mt-2">{certificate.issuer}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Certificates;
