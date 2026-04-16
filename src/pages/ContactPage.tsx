import { Link } from "react-router-dom";
import { MapPin, Mail, Phone, Twitter, Linkedin, Facebook, Instagram } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";

export default function ContactPage() {
  return (
    <>
      <section className="bg-primary py-20 px-4">
        <div className="container mx-auto">
          <p className="text-primary-foreground/60 text-sm mb-2">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link> / Contact
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Contact Us</h1>
          <p className="mt-4 text-primary-foreground/70 max-w-2xl">
            Have a question, partnership idea, or want to learn more? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto grid md:grid-cols-3 gap-12">
          {/* Form */}
          <div className="md:col-span-2">
            <FadeInSection>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Name" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Email" />
                </div>
                <input type="text" placeholder="Subject" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Subject" />
                <textarea placeholder="Your Message" rows={6} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none" aria-label="Message" />
                <button type="submit" className="px-8 py-3 rounded-full bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
                  Send Message
                </button>
              </form>
            </FadeInSection>
          </div>

          {/* Sidebar */}
          <div>
            <FadeInSection delay={0.2}>
              <div className="space-y-6">
                <div className="flex items-start gap-3">
                  <MapPin className="text-accent shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-display font-bold text-foreground text-sm">Address</h4>
                    <p className="text-muted-foreground text-sm">Port Harcourt, Rivers State, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="text-accent shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-display font-bold text-foreground text-sm">Email</h4>
                    <p className="text-muted-foreground text-sm">info@wisdomsumuko.org</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-accent shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-display font-bold text-foreground text-sm">Phone</h4>
                    <p className="text-muted-foreground text-sm">+234 XXX XXX XXXX</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-display font-bold text-foreground text-sm mb-3">Follow Us</h4>
                  <div className="flex gap-3">
                    {[Twitter, Linkedin, Facebook, Instagram].map((Icon, i) => (
                      <a key={i} href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent/10 transition-colors" aria-label="Social link">
                        <Icon size={16} className="text-foreground" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Map placeholder */}
                <div className="bg-muted rounded-xl aspect-video flex items-center justify-center mt-4">
                  <p className="text-muted-foreground text-sm">Google Maps embed</p>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>
    </>
  );
}
