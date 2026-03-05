import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Clock, Loader2, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContactInquiry } from "../hooks/useQueries";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Visit Our Showroom",
    value: "123 Furniture Market, Sector 18, Noida, Uttar Pradesh — 201301",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: "+91 93062 59955",
  },
  {
    icon: Clock,
    label: "Showroom Hours",
    value: "Mon–Sat: 10:00 AM – 8:00 PM\nSunday: 11:00 AM – 6:00 PM",
  },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const submitInquiry = useSubmitContactInquiry();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await submitInquiry.mutateAsync(formData);
      setSubmitted(true);
      toast.success("Your inquiry has been sent! We'll get back to you soon.");
    } catch {
      toast.error("Failed to send inquiry. Please try again.");
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", phone: "", message: "" });
    setSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            We'd Love to Hear from You
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <div
            className="w-16 h-1 mx-auto rounded-full"
            style={{ background: "oklch(0.78 0.17 72)" }}
          />
          <p className="font-body text-muted-foreground mt-5 max-w-md mx-auto text-base leading-relaxed">
            Have a question about our furniture or want to place a custom order?
            Reach out — our team is happy to help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 flex flex-col gap-7"
          >
            <div
              className="p-6 rounded-sm border"
              style={{
                background: "oklch(0.32 0.06 55)",
                borderColor: "oklch(0.40 0.06 55)",
              }}
            >
              <h3 className="font-display text-xl font-bold text-white mb-6">
                Find Us
              </h3>
              <div className="flex flex-col gap-6">
                {CONTACT_INFO.map((info) => {
                  const Icon = info.icon;
                  return (
                    <div key={info.label} className="flex gap-4">
                      <div
                        className="shrink-0 w-9 h-9 rounded-sm flex items-center justify-center"
                        style={{ background: "oklch(0.78 0.17 72 / 0.15)" }}
                      >
                        <Icon
                          size={16}
                          style={{ color: "oklch(0.78 0.17 72)" }}
                        />
                      </div>
                      <div>
                        <p className="font-body text-xs font-semibold tracking-wide uppercase text-white/50 mb-1">
                          {info.label}
                        </p>
                        <p className="font-body text-sm text-white/85 leading-relaxed whitespace-pre-line">
                          {info.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Craftsmanship note */}
            <div
              className="p-5 rounded-sm border"
              style={{
                background: "oklch(0.78 0.17 72 / 0.08)",
                borderColor: "oklch(0.78 0.17 72 / 0.25)",
              }}
            >
              <p className="font-display text-sm italic text-foreground/80 leading-relaxed">
                "Each piece of furniture we craft is a testament to the
                tradition of Indian woodworking — built to be cherished for
                generations."
              </p>
              <p
                className="font-body text-xs font-semibold mt-3"
                style={{ color: "oklch(0.60 0.14 65)" }}
              >
                — Karigara Artisans
              </p>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center py-16 px-8 bg-card border border-border rounded-sm text-center"
                data-ocid="contact.success_state"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                  style={{ background: "oklch(0.78 0.17 72 / 0.12)" }}
                >
                  <CheckCircle2
                    size={32}
                    style={{ color: "oklch(0.60 0.14 65)" }}
                  />
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Thank You!
                </h3>
                <p className="font-body text-muted-foreground text-base mb-6 leading-relaxed max-w-sm">
                  Your inquiry has been received. Our team will contact you
                  within 24 hours.
                </p>
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="font-body font-semibold border-border hover:border-teak rounded-sm"
                  data-ocid="contact.secondary_button"
                >
                  Send Another Inquiry
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-border rounded-sm p-7 md:p-8 flex flex-col gap-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="name"
                      className="font-body text-sm font-medium"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Ramesh Kumar"
                      value={formData.name}
                      onChange={handleChange}
                      className="font-body rounded-sm border-border focus-visible:ring-1"
                      style={
                        {
                          "--tw-ring-color": "oklch(0.78 0.17 72)",
                        } as React.CSSProperties
                      }
                      required
                      data-ocid="contact.input"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="phone"
                      className="font-body text-sm font-medium"
                    >
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 93062 59955"
                      value={formData.phone}
                      onChange={handleChange}
                      className="font-body rounded-sm border-border"
                      data-ocid="contact.input"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="email"
                    className="font-body text-sm font-medium"
                  >
                    Email Address <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="ramesh@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="font-body rounded-sm border-border"
                    required
                    data-ocid="contact.input"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="message"
                    className="font-body text-sm font-medium"
                  >
                    Message <span className="text-destructive">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="I'm interested in a custom king bed in teak wood. Please share details..."
                    value={formData.message}
                    onChange={handleChange}
                    className="font-body rounded-sm border-border resize-none"
                    required
                    data-ocid="contact.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={submitInquiry.isPending}
                  className="font-body font-semibold text-base w-full py-5 rounded-sm transition-all"
                  style={{
                    background: "oklch(0.32 0.06 55)",
                    color: "oklch(0.97 0.012 82)",
                  }}
                  data-ocid="contact.submit_button"
                >
                  {submitInquiry.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    "Send Inquiry"
                  )}
                </Button>
                {submitInquiry.isError && (
                  <p
                    className="font-body text-sm text-destructive text-center"
                    data-ocid="contact.error_state"
                  >
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
