import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronRight, IndianRupee } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useGetProductsByCategory } from "../hooks/useQueries";
import type { Product } from "../hooks/useQueries";

const CATEGORIES = [
  {
    id: "Beds",
    label: "Beds",
    description: "Handcrafted wooden beds for restful nights",
    image: "/assets/generated/bed.dim_800x600.jpg",
    icon: "🛏️",
  },
  {
    id: "Sofa",
    label: "Sofas",
    description: "Plush sofas with solid wood frames",
    image: "/assets/generated/sofa.dim_800x600.jpg",
    icon: "🛋️",
  },
  {
    id: "Almira",
    label: "Almira",
    description: "Elegant wardrobes with premium finishes",
    image: "/assets/generated/almira.dim_800x600.jpg",
    icon: "🚪",
  },
  {
    id: "Mandir",
    label: "Mandir",
    description: "Sacred home temples with intricate carvings",
    image: "/assets/generated/mandir.dim_800x600.jpg",
    icon: "🪔",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

function formatPrice(price: bigint): string {
  return new Intl.NumberFormat("en-IN").format(Number(price));
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  return (
    <motion.div
      variants={cardVariants}
      className="bg-card rounded-sm border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300 group"
      data-ocid={`products.item.${index + 1}`}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <h4 className="font-display text-base font-semibold text-foreground leading-snug group-hover:text-teak transition-colors">
            {product.name}
          </h4>
          {product.featured && (
            <Badge
              className="shrink-0 font-body text-xs rounded-sm"
              style={{
                background: "oklch(0.78 0.17 72 / 0.15)",
                color: "oklch(0.45 0.12 60)",
                border: "1px solid oklch(0.78 0.17 72 / 0.3)",
              }}
            >
              Featured
            </Badge>
          )}
        </div>
        <p className="font-body text-sm text-muted-foreground mb-4 leading-relaxed">
          {product.description}
        </p>
        <div className="flex items-center gap-1 font-body font-semibold text-teak">
          <IndianRupee size={14} />
          <span className="text-lg">{formatPrice(product.price)}</span>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryProductList({ categoryId }: { categoryId: string }) {
  const { data: products, isLoading } = useGetProductsByCategory(categoryId);

  if (isLoading) {
    return (
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
        data-ocid="products.loading_state"
      >
        {[1, 2].map((i) => (
          <div key={i} className="bg-card rounded-sm border border-border p-5">
            <Skeleton className="h-4 w-3/4 mb-3" />
            <Skeleton className="h-3 w-full mb-2" />
            <Skeleton className="h-3 w-5/6 mb-4" />
            <Skeleton className="h-5 w-1/3" />
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div
        className="mt-6 py-12 px-8 bg-muted/50 rounded-sm border border-dashed border-border text-center"
        data-ocid="products.empty_state"
      >
        <p className="font-display text-lg text-muted-foreground mb-1">
          Coming Soon
        </p>
        <p className="font-body text-sm text-muted-foreground/70">
          Products in this category will be available shortly.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
    >
      {products.map((product, idx) => (
        <ProductCard key={String(product.id)} product={product} index={idx} />
      ))}
    </motion.div>
  );
}

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section
      id="products"
      className="py-20 md:py-28 bg-background"
      data-ocid="products.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p
            className="font-body text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.60 0.14 65)" }}
          >
            Handcrafted Collections
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Collections
          </h2>
          <div
            className="w-16 h-1 mx-auto rounded-full"
            style={{ background: "oklch(0.78 0.17 72)" }}
          />
          <p className="font-body text-muted-foreground mt-5 max-w-lg mx-auto text-base leading-relaxed">
            Each piece is crafted by skilled artisans using premium solid wood,
            blending traditional techniques with modern aesthetics.
          </p>
        </motion.div>

        {/* Category Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          {CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.id}
              variants={cardVariants}
              onClick={() =>
                setActiveCategory((prev) => (prev === cat.id ? null : cat.id))
              }
              className={`group relative overflow-hidden rounded-sm border text-left transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "border-transparent shadow-xl ring-2"
                  : "border-border hover:shadow-lg hover:border-transparent"
              }`}
              style={
                activeCategory === cat.id
                  ? { boxShadow: "0 8px 32px oklch(0.78 0.17 72 / 0.18)" }
                  : {}
              }
              data-ocid={`products.item.${idx + 1}`}
            >
              {/* Category image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {activeCategory === cat.id && (
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ background: "oklch(0.78 0.17 72)" }}
                  />
                )}
                {/* Icon badge */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center text-sm shadow-sm">
                  {cat.icon}
                </div>
              </div>

              {/* Card content */}
              <div
                className={`p-4 transition-colors duration-300 ${
                  activeCategory === cat.id
                    ? "bg-teak text-primary-foreground"
                    : "bg-card"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <h3
                    className={`font-display text-lg font-bold ${
                      activeCategory === cat.id
                        ? "text-primary-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {cat.label}
                  </h3>
                  <ChevronRight
                    size={16}
                    className={`transition-transform duration-300 ${
                      activeCategory === cat.id
                        ? "rotate-90 text-primary-foreground/70"
                        : "text-muted-foreground group-hover:translate-x-1"
                    }`}
                  />
                </div>
                <p
                  className={`font-body text-xs leading-relaxed ${
                    activeCategory === cat.id
                      ? "text-primary-foreground/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {cat.description}
                </p>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {/* Product listing for selected category */}
        <AnimatePresence mode="wait">
          {activeCategory && (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="bg-secondary/50 rounded-sm border border-border p-6 md:p-8"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {CATEGORIES.find((c) => c.id === activeCategory)?.label}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveCategory(null)}
                  className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Close ✕
                </button>
              </div>
              <p className="font-body text-sm text-muted-foreground mb-2">
                {CATEGORIES.find((c) => c.id === activeCategory)?.description}
              </p>
              <CategoryProductList categoryId={activeCategory} />
            </motion.div>
          )}
        </AnimatePresence>

        {!activeCategory && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center font-body text-sm text-muted-foreground mt-4"
          >
            Click a category above to explore products
          </motion.p>
        )}
      </div>
    </section>
  );
}
