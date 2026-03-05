import { Facebook, Instagram, Twitter } from "lucide-react";

const FOOTER_LINKS = [
  {
    group: "Products",
    links: ["Beds", "Sofas", "Almira", "Mandir"],
  },
  {
    group: "Company",
    links: ["About Us", "Our Process", "Testimonials", "Careers"],
  },
  {
    group: "Support",
    links: ["Contact Us", "Warranty Policy", "Delivery Info", "Custom Orders"],
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  const handleScrollTo = (section: string) => {
    const el = document.querySelector(`#${section.toLowerCase()}`);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{ background: "oklch(0.18 0.04 50)" }}
    >
      {/* Decorative top border */}
      <div
        className="h-0.5 w-full"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.78 0.17 72), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <span className="font-display text-2xl font-bold text-white">
                Karigara
              </span>
              <div className="font-body text-[10px] font-semibold tracking-widest text-white/40 uppercase leading-none mt-0.5">
                Private Limited
              </div>
            </div>
            <p className="font-body text-sm text-white/60 leading-relaxed mb-6 max-w-xs">
              Crafting premium handmade furniture for Indian homes since 1999.
              Where tradition meets contemporary design.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: Twitter, label: "Twitter" },
              ].map(({ Icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 rounded-sm flex items-center justify-center transition-colors"
                  style={{
                    background: "oklch(0.78 0.17 72 / 0.10)",
                    color: "oklch(0.78 0.17 72 / 0.70)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.78 0.17 72 / 0.22)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.78 0.17 72 / 0.10)";
                  }}
                  data-ocid="nav.link"
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Nav Link Groups */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.group}>
              <h4 className="font-body text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
                {group.group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => {
                        const catMap: Record<string, string> = {
                          Beds: "products",
                          Sofas: "products",
                          Almira: "products",
                          Mandir: "products",
                          "About Us": "about",
                          "Contact Us": "contact",
                        };
                        const section = catMap[link];
                        if (section) handleScrollTo(section);
                      }}
                      className="font-body text-sm text-white/55 hover:text-white/90 transition-colors cursor-pointer"
                      data-ocid="nav.link"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "oklch(1 0 0 / 0.08)" }}
        >
          <p className="font-body text-xs text-white/40 text-center sm:text-left">
            © {currentYear} Karigara Private Limited. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/35">
            Built with ♥ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 hover:text-white/80 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
