import { Toaster } from "@/components/ui/sonner";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProductsSection from "./components/ProductsSection";
import { useAddProduct, useGetFeaturedProducts } from "./hooks/useQueries";

const SAMPLE_PRODUCTS = [
  {
    name: "Royal Teak King Bed",
    description: "Handcrafted solid teak wood with intricate carvings",
    price: 45000n,
    category: "Beds",
    featured: true,
  },
  {
    name: "Classic Queen Bed",
    description: "Premium sheesham wood with smooth finish",
    price: 32000n,
    category: "Beds",
    featured: false,
  },
  {
    name: "Milano 5-Seater Sofa",
    description: "Plush velvet upholstery with solid wood frame",
    price: 55000n,
    category: "Sofa",
    featured: true,
  },
  {
    name: "Comfort L-Shape Sofa",
    description: "Premium fabric with high-density foam",
    price: 48000n,
    category: "Sofa",
    featured: false,
  },
  {
    name: "Grand Teak Almira",
    description: "4-door wardrobe with mirror, handcrafted teak",
    price: 28000n,
    category: "Almira",
    featured: true,
  },
  {
    name: "Sliding Door Wardrobe",
    description: "Modern design with 3 sliding doors",
    price: 22000n,
    category: "Almira",
    featured: false,
  },
  {
    name: "Sheesham Wood Mandir",
    description: "Intricately carved home temple with gold accents",
    price: 18000n,
    category: "Mandir",
    featured: true,
  },
  {
    name: "Compact Pooja Mandir",
    description: "Space-saving design with detailed carvings",
    price: 12000n,
    category: "Mandir",
    featured: false,
  },
];

export default function App() {
  const { data: featuredProducts, isSuccess } = useGetFeaturedProducts();
  const addProduct = useAddProduct();
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    if (
      isSuccess &&
      !seeded &&
      featuredProducts &&
      featuredProducts.length === 0
    ) {
      setSeeded(true);
      const mutateAsync = addProduct.mutateAsync;
      const seedProducts = async () => {
        for (const product of SAMPLE_PRODUCTS) {
          try {
            await mutateAsync(product);
          } catch {
            // ignore individual seeding errors
          }
        }
        toast.success("Showroom ready! Sample products loaded.");
      };
      seedProducts();
    }
  }, [isSuccess, featuredProducts, seeded, addProduct.mutateAsync]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
