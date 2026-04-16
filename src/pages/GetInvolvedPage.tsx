import { Link } from "react-router-dom";
import { Heart, HandHeart, Share2, Twitter, Facebook, Linkedin } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import { useState } from "react";

function VolunteerForm() {
  return (
    <FadeInSection>
      <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
            <Heart className="text-accent" size={24} />
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground">Volunteer</h2>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Full Name" />
          <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Email Address" />
          <input type="text" placeholder="Skills (e.g., legal, education, media)" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Skills" />
          <select className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Availability">
            <option value="">Availability</option>
            <option value="weekdays">Weekdays</option>
            <option value="weekends">Weekends</option>
            <option value="flexible">Flexible</option>
          </select>
          <button type="submit" className="w-full py-3 rounded-lg bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
            Sign Up to Volunteer
          </button>
        </form>
      </div>
    </FadeInSection>
  );
}

function PartnerForm() {
  return (
    <FadeInSection delay={0.15}>
      <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
            <HandHeart className="text-secondary" size={24} />
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground">Partner With Us</h2>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <input type="text" placeholder="Organisation Name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Organisation Name" />
          <input type="text" placeholder="Contact Person" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Contact Person" />
          <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent" aria-label="Email Address" />
          <textarea placeholder="How would you like to collaborate?" rows={3} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-none" aria-label="Collaboration details" />
          <button type="submit" className="w-full py-3 rounded-lg bg-secondary text-secondary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
            Submit Partnership Inquiry
          </button>
        </form>
      </div>
    </FadeInSection>
  );
}

function SpreadAwareness() {
  return (
    <FadeInSection delay={0.3}>
      <div className="bg-card rounded-xl p-8 shadow-lg border border-border">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
            <Share2 className="text-gold" size={24} />
          </div>
          <h2 className="text-2xl font-display font-bold text-foreground">Spread Awareness</h2>
        </div>
        <p className="text-muted-foreground text-sm mb-6">
          Share our mission on social media and download campaign kits to spread the word in your community.
        </p>
        <div className="flex gap-3 mb-6">
          <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent/10 transition-colors" aria-label="Share on Twitter">
            <Twitter size={18} className="text-foreground" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent/10 transition-colors" aria-label="Share on Facebook">
            <Facebook size={18} className="text-foreground" />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-accent/10 transition-colors" aria-label="Share on LinkedIn">
            <Linkedin size={18} className="text-foreground" />
          </a>
        </div>
        <button className="w-full py-3 rounded-lg bg-gold text-gold-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
          Download Campaign Kit
        </button>
      </div>
    </FadeInSection>
  );
}

export default function GetInvolvedPage() {
  return (
    <>
      <section className="bg-primary py-20 px-4">
        <div className="container mx-auto">
          <p className="text-primary-foreground/60 text-sm mb-2">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link> / Get Involved
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Get Involved</h1>
          <p className="mt-4 text-primary-foreground/70 max-w-2xl">
            Every action counts. Choose how you want to make a difference.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto grid md:grid-cols-3 gap-8">
          <VolunteerForm />
          <PartnerForm />
          <SpreadAwareness />
        </div>
      </section>
    </>
  );
}
