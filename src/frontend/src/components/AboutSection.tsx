import { Award, Heart, Leaf } from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description:
      "Every piece is handcrafted by master artisans with decades of experience in traditional Indian woodworking techniques, ensuring exceptional quality in every joint and finish.",
  },
  {
    icon: Leaf,
    title: "Premium Materials",
    description:
      "We source only the finest teak, sheesham, and rosewood from certified suppliers. Our wood is properly seasoned to prevent warping, guaranteeing furniture that lasts generations.",
  },
  {
    icon: Heart,
    title: "Trusted by Families",
    description:
      "Over 5,000 families across India trust Karigara furniture in their homes. Our commitment to after-sales service and craftsmanship warranty sets us apart.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background with subtle pattern */}
      <div
        className="absolute inset-0 z-0"
        style={{ background: "oklch(0.32 0.06 55)" }}
      />
      {/* Decorative circles */}
      <div
        className="absolute -top-20 -right-20 w-72 h-72 rounded-full opacity-10 blur-3xl z-0"
        style={{ background: "oklch(0.78 0.17 72)" }}
      />
      <div
        className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full opacity-8 blur-3xl z-0"
        style={{ background: "oklch(0.78 0.17 72)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <p
              className="font-body text-sm font-semibold tracking-widest uppercase mb-3"
              style={{ color: "oklch(0.78 0.17 72)" }}
            >
              Our Story
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              About Karigara
              <br />
              <span className="italic" style={{ color: "oklch(0.78 0.17 72)" }}>
                Private Limited
              </span>
            </h2>
            <div
              className="w-12 h-0.5 mb-6"
              style={{ background: "oklch(0.78 0.17 72)" }}
            />
            <p className="font-body text-base text-white/80 leading-relaxed mb-5">
              Founded with a deep passion for India's rich woodworking heritage,
              Karigara Private Limited has been creating heirloom-quality
              furniture for over two decades. Our name —{" "}
              <em className="text-white/90 not-italic font-semibold">
                Karigara
              </em>
              , meaning "craftsman" — reflects our commitment to the art of
              furniture making.
            </p>
            <p className="font-body text-base text-white/70 leading-relaxed">
              From magnificent beds carved in royal teak to sacred mandirs
              adorned with golden motifs, each creation tells a story of skill,
              love, and devotion to craft. We blend time-honored techniques with
              contemporary sensibilities to bring you furniture that is both
              beautiful and built to outlast generations.
            </p>
          </motion.div>

          {/* Right: Feature Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="flex flex-col gap-5"
          >
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="flex gap-5 p-5 rounded-sm bg-white/5 border border-white/10 hover:bg-white/8 transition-colors"
                >
                  <div
                    className="shrink-0 w-11 h-11 rounded-sm flex items-center justify-center"
                    style={{ background: "oklch(0.78 0.17 72 / 0.15)" }}
                  >
                    <Icon size={20} style={{ color: "oklch(0.78 0.17 72)" }} />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-white mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="font-body text-sm text-white/65 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: "25+", label: "Years in Business" },
            { value: "5000+", label: "Homes Furnished" },
            { value: "200+", label: "Unique Designs" },
            { value: "100%", label: "Solid Wood Guaranteed" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="font-display text-3xl font-bold mb-1"
                style={{ color: "oklch(0.78 0.17 72)" }}
              >
                {stat.value}
              </div>
              <div className="font-body text-xs tracking-wide text-white/60 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
