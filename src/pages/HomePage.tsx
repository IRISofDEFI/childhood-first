import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Megaphone, Scale, GraduationCap,
  FileText, FileBarChart, Newspaper,
  Heart, HandHeart, Globe,
} from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import FloatingShapes from "@/components/FloatingShapes";
import { useCountUp } from "@/hooks/useCountUp";
import { useState } from "react";
import heroMain from "@/assets/hero/hero-main.png";
import slideFormsImg from "@/assets/slides/slide-forms-1.png";
import slideLawImg from "@/assets/slides/slide-law.png";
import childImg from "@/assets/children/child-pressing-issue.png";

/* ─── Hero ─── */
function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">
      <img
        src={heroMain}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ transform: 'scale(0.85)', transformOrigin: 'center center' }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(to right, rgba(0,0,0,0.85) 50%, rgba(0,0,0,0.4) 100%)" }}
      />
      <FloatingShapes />

      <div className="relative z-10 container mx-auto px-4 py-24 md:py-36">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-5xl lg:text-7xl font-display font-black text-white leading-tight"
            style={{ textTransform: 'none', letterSpacing: '-0.02em' }}
          >
            Every Nigerian Child Deserves a Childhood.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-white/80 max-w-xl leading-relaxed"
          >
            The Wisdom Umina Sumuko Foundation fights child labour through advocacy,
            education, and legal reform — because a child's future cannot wait.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/our-work"
              className="px-8 py-3 rounded-full border-2 border-white text-white font-semibold hover:bg-white/10 transition-colors text-center"
            >
              Our Work
            </Link>
            <Link
              to="/donate"
              className="px-8 py-3 rounded-full bg-accent text-white font-semibold hover:opacity-90 transition-opacity text-center"
            >
              Donate Now
            </Link>
          </motion.div>
        </div>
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
      <p className="mt-2 text-sm text-white font-medium">{label}</p>
    </div>
  );
}

function ImpactNumbers() {
  return (
    <section className="py-20 bg-[#0f0f0f] relative">
      <div className="w-full h-[2px] bg-accent absolute top-0 left-0" />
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
    <section className="bg-[#111] py-20 px-4 relative">
      <div className="w-20 h-0.5 bg-accent mx-auto mb-10" />
      <FadeInSection>
        <p className="text-center text-white text-2xl md:text-3xl lg:text-4xl font-display font-black italic max-w-3xl mx-auto leading-relaxed"
           style={{ textTransform: 'none' }}>
          "Child labour is not a tradition. It is a{" "}
          <span className="theft-underline">theft</span>. We are here to end it."
        </p>
      </FadeInSection>
      <div className="w-20 h-0.5 bg-accent mx-auto mt-10" />
    </section>
  );
}

/* ─── Reality Section ─── */
const realityForms = [
  {
    title: "Domestic Servitude",
    desc: "Children working as househelps in exploitative, abusive environments",
  },
  {
    title: "Street Hawking",
    desc: "Young children selling goods on highways, exposed to road hazards and abuse",
  },
  {
    title: "Agricultural Labour",
    desc: "Children working long hours on farms exposed to dangerous tools and chemicals",
  },
  {
    title: "Mining & Quarrying",
    desc: "Hazardous manual labour in illegal mining operations",
  },
  {
    title: "Begging & Alms Collection",
    desc: "Economic exploitation where children are forced to beg for alms",
  },
  {
    title: "Industrial Labour",
    desc: "Children working in factories, bakeries, or mechanic workshops",
  },
  {
    title: "Sexual Exploitation & Trafficking",
    desc: "A grievous form of child labour often hidden under the radar",
  },
  {
    title: "Child Labour in Artisanal Trades",
    desc: "Tailoring, carpentry, and vulcanizing under abusive apprenticeship conditions",
  },
];

function RealitySection() {
  return (
    <section className="py-20 bg-[#111] relative overflow-hidden">
      <FloatingShapes />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInSection>
          <h2 className="text-4xl md:text-6xl font-display font-black text-white text-center mb-2">
            The Reality
          </h2>
          <p className="text-center text-gold text-lg font-semibold mb-14 normal-case tracking-normal">
            8 forms stealing Nigerian childhoods
          </p>
        </FadeInSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {realityForms.map((form, i) => (
            <FadeInSection key={form.title} delay={i * 0.07}>
              <div className="rounded-xl p-6 border border-white/10 hover:border-accent/30 transition-colors h-full"
                   style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="text-gold font-display font-black text-4xl mb-4 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="font-display font-bold text-white text-base mb-2 leading-snug"
                  style={{ textTransform: 'none', letterSpacing: 'normal' }}
                >
                  {form.title}
                </h3>
                <p className="text-[#aaa] text-sm leading-relaxed">{form.desc}</p>
              </div>
            </FadeInSection>
          ))}
        </div>

        <div className="mt-16 relative h-[300px] rounded-xl overflow-hidden">
          <img
            src={slideFormsImg}
            alt="Forms of child labour in Nigeria"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <p className="text-white font-display text-xl md:text-3xl lg:text-4xl italic text-center leading-snug px-4"
               style={{ textTransform: 'none' }}>
              "These are not statistics. These are children."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── What the Law Says ─── */
function LawSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <img
        src={slideLawImg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/80" />
      <FloatingShapes />

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
          <FadeInSection>
            <h2 className="text-3xl md:text-5xl font-display font-black text-white leading-tight">
              ⚖️ What Does The Law Say?
            </h2>
          </FadeInSection>

          <div className="space-y-5">
            <FadeInSection delay={0.1}>
              <div
                className="rounded-xl p-6 border border-white/10"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <h3
                  className="font-display font-bold text-gold text-lg mb-3"
                  style={{ textTransform: 'none', letterSpacing: 'normal' }}
                >
                  Labour Act (Cap L1 LFN 2004)
                </h3>
                <p className="text-[#d4d4d4] text-sm leading-relaxed">
                  Prohibits employment of children under 12 in any public or industrial
                  undertaking. Only allows children 12+ to do light work not harmful to
                  development.
                </p>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div
                className="rounded-xl p-6 border border-white/10"
                style={{ background: 'rgba(255,255,255,0.05)' }}
              >
                <h3
                  className="font-display font-bold text-gold text-lg mb-3"
                  style={{ textTransform: 'none', letterSpacing: 'normal' }}
                >
                  Child's Rights Act 2003 (CRA)
                </h3>
                <p className="text-[#d4d4d4] text-sm leading-relaxed">
                  Section 28 expressly prohibits employment of children in exploitative,
                  hazardous work or work interfering with education. Prescribes fines of
                  up to ₦50,000 or 5 years imprisonment for offenders.
                </p>
              </div>
            </FadeInSection>
          </div>
        </div>

        <FadeInSection delay={0.3}>
          <div className="bg-accent rounded-xl py-6 px-8 text-center">
            <p
              className="text-white font-display font-black text-xl md:text-2xl"
              style={{ textTransform: 'none', letterSpacing: 'normal' }}
            >
              "The law exists. What's missing is enforcement. We are the pressure."
            </p>
          </div>
        </FadeInSection>
      </div>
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
    <section className="py-20 bg-[#0f0f0f]">
      <div className="container mx-auto px-4">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white text-center mb-4">
            What We Do
          </h2>
          <p className="text-center text-[#d4d4d4] mb-12 max-w-xl mx-auto normal-case tracking-normal">
            Our three pillars of impact drive meaningful change for Nigerian children.
          </p>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <FadeInSection key={p.title} delay={i * 0.15}>
              <div
                className="rounded-xl p-8 hover:border-accent/30 transition-all border border-white/10 h-full"
                style={{ background: 'rgba(255,255,255,0.04)' }}
              >
                <div className={`w-14 h-14 rounded-xl ${p.bgColor} flex items-center justify-center mb-5`}>
                  <p.icon className={p.color} size={28} />
                </div>
                <h3
                  className="font-display font-bold text-lg text-white mb-3"
                  style={{ textTransform: 'none', letterSpacing: 'normal' }}
                >
                  {p.title}
                </h3>
                <p className="text-[#aaa] text-sm leading-relaxed">{p.desc}</p>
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
    <section className="py-20 bg-[#0f0f0f]">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-stretch">
          <FadeInSection>
            <div className="relative rounded-2xl overflow-hidden min-h-[280px] md:min-h-[400px] h-full">
              <img
                src={childImg}
                alt="A child affected by labour in Nigeria"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/35" />
            </div>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <div className="flex flex-col justify-center">
              <blockquote
                className="text-3xl md:text-4xl font-display font-black italic text-white leading-snug mb-6"
                style={{ textTransform: 'none' }}
              >
                "Behind every statistic is a child with a name, a dream, and a right to be free."
              </blockquote>
              <p className="text-[#d4d4d4] leading-relaxed">
                Across Nigerian communities, from the bustling markets of Lagos to the rural
                farmlands of the North, children are being denied their most basic right — a
                childhood. The Wisdom Umina Sumuko Foundation works on the ground, meeting
                families where they are, connecting children with schools, and building pathways
                to a future free from exploitation.
              </p>
            </div>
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
    thumbnail: slideFormsImg,
  },
  {
    icon: Newspaper,
    title: "Understanding the Child Rights Act 2003",
    type: "Article",
    cta: "Read",
    thumbnail: null,
  },
  {
    icon: FileBarChart,
    title: "Annual Advocacy Report 2024",
    type: "Report",
    cta: "View Report",
    thumbnail: null,
  },
];

function ResourcesTeaser() {
  return (
    <section className="bg-primary py-20 px-4">
      <div className="container mx-auto">
        <FadeInSection>
          <h2 className="text-3xl md:text-4xl font-display font-black text-white text-center mb-12">
            Latest Publications & Advocacy Slides
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-6">
          {resources.map((r, i) => (
            <FadeInSection key={r.title} delay={i * 0.1}>
              <div
                className="rounded-xl border-t-4 border-gold hover:opacity-90 transition-opacity overflow-hidden"
                style={{ background: 'rgba(255,255,255,0.06)' }}
              >
                {r.thumbnail && (
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={r.thumbnail}
                      alt=""
                      className="w-full h-full object-cover"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-0 bg-black/40" />
                  </div>
                )}
                <div className="p-6">
                  {!r.thumbnail && <r.icon className="text-gold mb-4" size={24} />}
                  <span className="inline-block text-xs font-semibold bg-gold/20 text-gold px-2 py-1 rounded-full mb-3">
                    {r.type}
                  </span>
                  <h3
                    className="font-display font-bold text-white text-sm mb-4 leading-snug"
                    style={{ textTransform: 'none', letterSpacing: 'normal' }}
                  >
                    {r.title}
                  </h3>
                  <Link to="/resources" className="text-accent text-sm font-semibold hover:underline">
                    {r.cta} →
                  </Link>
                </div>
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
    <section className="bg-[#111] py-16 px-4">
      <div className="container mx-auto text-center">
        <FadeInSection>
          <h2 className="text-3xl font-display font-black text-white mb-10">
            Join the Movement
          </h2>
        </FadeInSection>
        <div className="grid md:grid-cols-3 gap-8">
          {involveItems.map((item, i) => (
            <FadeInSection key={item.title} delay={i * 0.1}>
              <Link
                to={item.to}
                className="block p-6 rounded-xl border border-white/10 hover:border-accent/40 hover:bg-white/5 transition-all group"
              >
                <item.icon
                  className="mx-auto text-accent mb-3 group-hover:scale-110 transition-transform"
                  size={36}
                />
                <h3
                  className="font-display font-bold text-white"
                  style={{ textTransform: 'none', letterSpacing: 'normal' }}
                >
                  {item.title}
                </h3>
                <p className="text-[#aaa] text-sm mt-1">{item.desc}</p>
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
    <section className="py-20 bg-[#0f0f0f] px-4">
      <div className="container mx-auto max-w-xl text-center">
        <FadeInSection>
          <h2
            className="text-2xl md:text-3xl font-display font-black text-white mb-3"
            style={{ textTransform: 'none', letterSpacing: 'normal' }}
          >
            Stay informed. Stay outraged. Stay active.
          </h2>
          <p className="text-[#aaa] mb-8 text-sm">
            Get updates on our campaigns, new publications, and ways to help.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 px-5 py-3 rounded-full border border-white/15 bg-white/5 text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-8 py-3 rounded-full bg-accent text-white font-semibold text-sm hover:opacity-90 transition-opacity"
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
      <RealitySection />
      <LawSection />
      <ThreePillars />
      <StorySection />
      <ResourcesTeaser />
      <GetInvolvedStrip />
      <Newsletter />
    </>
  );
}
