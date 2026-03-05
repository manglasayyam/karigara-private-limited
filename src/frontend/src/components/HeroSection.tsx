import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";

export default function HeroSection() {
  const handleExplore = () => {
    const el = document.querySelector("#products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-banner.dim_1400x600.jpg"
          alt="Karigara Furniture Showroom"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Decorative geometric accent */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 z-0 hidden lg:block">
        <div
          className="absolute right-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl"
          style={{ background: "oklch(0.78 0.17 72)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 md:py-0">
        <div className="max-w-2xl">
          {/* Pre-heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="flex gap-0.5">
              {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                <Star
                  key={k}
                  size={12}
                  className="fill-current"
                  style={{ color: "oklch(0.78 0.17 72)" }}
                />
              ))}
            </div>
            <span className="font-body text-sm font-medium tracking-widest uppercase text-white/70">
              Premium Indian Craftsmanship
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Crafted with{" "}
            <span className="italic" style={{ color: "oklch(0.78 0.17 72)" }}>
              Passion,
            </span>
            <br />
            Built to Last
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="font-body text-lg md:text-xl text-white/80 mb-10 leading-relaxed"
          >
            Premium handcrafted furniture for your home — beds, sofas, almiras,
            and mandirs made by skilled artisans using the finest teak and
            sheesham wood.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              onClick={handleExplore}
              className="group font-body font-semibold text-base px-8 py-6 rounded-sm text-foreground gap-2 hover:gap-3 transition-all"
              style={{
                background: "oklch(0.78 0.17 72)",
                color: "oklch(0.15 0.04 50)",
              }}
              data-ocid="hero.primary_button"
            >
              Explore Our Collection
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                const el = document.querySelector("#contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-body font-semibold text-base px-8 py-6 rounded-sm border-white/40 text-white hover:bg-white/10 hover:border-white/70"
              data-ocid="hero.secondary_button"
            >
              Visit Showroom
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex gap-8 mt-12 pt-8 border-t border-white/20"
          >
            {[
              { value: "25+", label: "Years Experience" },
              { value: "5000+", label: "Homes Furnished" },
              { value: "100%", label: "Solid Wood" },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <div
                  className="font-display text-2xl md:text-3xl font-bold"
                  style={{ color: "oklch(0.78 0.17 72)" }}
                >
                  {stat.value}
                </div>
                <div className="font-body text-xs text-white/60 tracking-wide mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom wave / scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-body text-xs tracking-widest uppercase text-white/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 1.5,
            ease: "easeInOut",
          }}
          className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
