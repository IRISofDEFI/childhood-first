import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Megaphone, Scale, GraduationCap, BookOpen, Users, Share2, Mail, FileText, FileBarChart, Newspaper, Heart, HandHeart, Globe } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import { useCountUp } from "@/hooks/useCountUp";
import { useState } from "react";

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative bg-primary overflow-hidden py-24 md:py-36 px-4">
      {/* Floating circles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="float-circle-1 absolute top-[10%] left-[15%] w-40 h-40 rounded-full bg-accent" />
        <div className="float-circle-2 absolute top-[60%] right-[10%] w-56 h-56 rounded-full bg-secondary" />
        <div className="float-circle-3 absolute bottom-[20%] left-[50%] w-32 h-32 rounded-full bg-gold" />
        <div className="float-circle-4 absolute top-[30%] right-[30%] w-24 h-24 rounded-full bg-accent/60" />
      </div>

      <div className="container mx-auto relative z-10 text-center max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground leading-tight text-balance"
        >
          Every Nigerian Child Deserves a Childhood.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed"
        >
          The Wisdom Umina Sumuko Foundation fights child labour through advocacy, education, and legal reform — because a child's future cannot wait.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/our-work"
            className="px-8 py-3 rounded-full border-2 border-primary-foreground text-primary-foreground font-semibold hover:bg-primary-foreground/10 transition-colors"
          >
            Our Work
          </Link>
          <Link
            to="/donate"
            className="px-8 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            Donate Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Impact Numbers ─── */
function StatCard({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end);
  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-4xl md:text-5xl font-display font-bold text-gold">
        {count.toLocaleString()}{suffix}
      </div>
      <p className="mt-2 text-sm text-foreground font-medium">{label}</p>
    </div>
  );
}

function ImpactNumbers() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <FadeInSection>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard end={43} suffix=" Million" label="Children in child labour in Africa" />
            <StatCard end={15} suffix="+" label="States reached by our advocacy" />
            <StatCard end={2000} suffix="+" label="Children supported" />
            <StatCard end={8} suffix="" label="Legal reform campaigns" />
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}

/* ─── Mission Strip ─── */
function MissionStrip() {
  return (
    <section className="bg-primary py-16 px-4 relative">
      <div className="w-20 h-0.5 bg-accent mx-auto mb-8" />
      <FadeInSection>
        <p className="text-center text-primary-foreground text-xl md:text-2xl font-display italic max-w-3xl mx-auto leading-relaxed">
          "Child labour is not a tradition. It is a theft. We are here to end it."
        </p>
      </FadeInSection>
      <div className="w-20 h-0.5 bg-accent mx-auto mt-8" />
    </section>
  );
}

/* ─── Three Pillars ─── */
const pillars = [
  {
    icon: Megaphone,
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    title: "Advocacy & Awareness",
    desc: "We amplify the voices of vulnerable children through public campaigns, media engagement, and community sensitization across Nigeria.",
  },
  {
    icon: Scale,
    color: "text-accent",
    bgColor: "bg-accent/10",
    title: "Legal Reform",
    desc: "We engage lawmakers, publish research, and push for stronger enforcement of Nigeria's Child Rights Act and ILO Convention compliance.",
  },
  {
    icon: GraduationCap,
    color: "text-gold",
    bgColor: "bg-gold/10",
    title: "Education Support",
    desc: "We work to keep children in school and out of exploitative labour through scholarships, family outreach, and school enrollment drives.",
  },
];

function ThreePillars() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-4">
            What We Do
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
            Our three pillars of impact drive meaningful change for Nigerian children.
          </p>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <FadeInSection key={p.title} delay={i * 0.15}>
              <div className="bg-card rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border h-full">
                <div className={`w-14 h-14 rounded-xl ${p.bgColor} flex items-center justify-center mb-5`}>
                  <p.icon className={`${p.color}`} size={28} />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Story Section ─── */
function StorySection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <FadeInSection>
            <div className="bg-secondary/10 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <div className="text-center">
                <GraduationCap className="mx-auto text-secondary" size={80} />
                <p className="mt-4 text-muted-foreground text-sm">A child learning, dreaming, growing</p>
              </div>
            </div>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <blockquote className="text-2xl md:text-3xl font-display italic text-foreground leading-snug mb-6">
              "Behind every statistic is a child with a name, a dream, and a right to be free."
            </blockquote>
            <p className="text-muted-foreground leading-relaxed">
              Across Nigerian communities, from the bustling markets of Lagos to the rural farmlands of the North, children are being denied their most basic right — a childhood. The Wisdom Umina Sumuko Foundation works on the ground, meeting families where they are, connecting children with schools, and building pathways to a future free from exploitation.
            </p>
          </FadeInSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Resources Teaser ─── */
const resources = [
  {
    icon: FileText,
    title: "Child Labour in Nigeria: Forms, Legal Framework & Urgency of Enforcement",
    type: "PDF Slides",
    cta: "Download",
  },
  {
    icon: Newspaper,
    title: "Understanding the Child Rights Act 2003",
    type: "Article",
    cta: "Read",
  },
  {
    icon: FileBarChart,
    title: "Annual Advocacy Report 2024",
    type: "Report",
    cta: "View Report",
  },
];

function ResourcesTeaser() {
  return (
    <section className="bg-primary py-20 px-4">
      <div className="container mx-auto">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground text-center mb-12">
            Latest Publications & Advocacy Slides
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((r, i) => (
            <FadeInSection key={r.title} delay={i * 0.1}>
              <div className="bg-primary-foreground/5 backdrop-blur rounded-xl p-6 border-t-4 border-gold hover:bg-primary-foreground/10 transition-colors">
                <r.icon className="text-gold mb-4" size={24} />
                <span className="inline-block text-xs font-semibold bg-gold/20 text-gold px-2 py-1 rounded-full mb-3">
                  {r.type}
                </span>
                <h3 className="font-display font-bold text-primary-foreground text-sm mb-4 leading-snug">
                  {r.title}
                </h3>
                <Link to="/resources" className="text-accent text-sm font-semibold hover:underline">
                  {r.cta} →
                </Link>
              </div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Get Involved Strip ─── */
const involveItems = [
  { icon: Heart, title: "Volunteer", desc: "Give your time and skills", to: "/get-involved" },
  { icon: HandHeart, title: "Partner With Us", desc: "Collaborate for impact", to: "/get-involved" },
  { icon: Globe, title: "Spread Awareness", desc: "Share our mission", to: "/get-involved" },
];

function GetInvolvedStrip() {
  return (
    <section className="bg-secondary/15 py-16 px-4">
      <div className="container mx-auto text-center">
        <FadeInSection>
          <h2 className="text-3xl font-display font-bold text-foreground mb-10">
            Join the Movement
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-8">
          {involveItems.map((item, i) => (
            <FadeInSection key={item.title} delay={i * 0.1}>
              <Link to={item.to} className="block p-6 rounded-xl hover:bg-secondary/10 transition-colors group">
                <item.icon className="mx-auto text-secondary mb-3 group-hover:scale-110 transition-transform" size={36} />
                <h3 className="font-display font-bold text-foreground">{item.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{item.desc}</p>
              </Link>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Newsletter ─── */
function Newsletter() {
  const [email, setEmail] = useState("");
  return (
    <section className="py-20 bg-background px-4">
      <div className="container mx-auto max-w-xl text-center">
        <FadeInSection>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
            Stay informed. Stay outraged. Stay active.
          </h2>
          <p className="text-muted-foreground mb-8 text-sm">
            Get updates on our campaigns, new publications, and ways to help.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-full border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-accent text-accent-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Subscribe
            </button>
          </form>
        </FadeInSection>
      </div>
    </section>
  );
}

/* ─── Page ─── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <ImpactNumbers />
      <MissionStrip />
      <ThreePillars />
      <StorySection />
      <ResourcesTeaser />
      <GetInvolvedStrip />
      <Newsletter />
    </>
  );
}
