import { Link } from "react-router-dom";
import { Megaphone, Scale, GraduationCap } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";

const programs = [
  {
    icon: Megaphone,
    color: "text-secondary",
    bg: "bg-secondary/10",
    title: "Advocacy & Awareness",
    desc: "We run media campaigns, school sensitization tours, and community town halls to shift public perception about child labour. In 2024, we reached over 50,000 people across Rivers, Lagos, and Abuja.",
    stats: "50,000+ people reached in 2024",
    reverse: false,
  },
  {
    icon: Scale,
    color: "text-accent",
    bg: "bg-accent/10",
    title: "Legal Reform",
    desc: "Our legal team monitors enforcement of the Child Rights Act, engages National Assembly members, and produces policy briefs for government agencies.",
    stats: "8 policy briefs produced since inception",
    reverse: true,
  },
  {
    icon: GraduationCap,
    color: "text-gold",
    bg: "bg-gold/10",
    title: "Education Support",
    desc: "Through our School Reintegration Initiative, we identify children removed from exploitative situations and support their enrollment and retention in school.",
    stats: "2,000+ children reintegrated into schools",
    reverse: false,
  },
];

export default function OurWorkPage() {
  return (
    <>
      <section className="bg-primary py-20 px-4">
        <div className="container mx-auto">
          <p className="text-primary-foreground/60 text-sm mb-2">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link> / Our Work
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Our Work</h1>
          <p className="mt-4 text-primary-foreground/70 max-w-2xl">
            Three interconnected programs that drive systemic change for Nigerian children.
          </p>
        </div>
      </section>

      {programs.map((p, i) => (
        <section key={p.title} className={`py-20 px-4 ${i % 2 === 1 ? "bg-muted/30" : "bg-background"}`}>
          <div className={`container mx-auto grid md:grid-cols-2 gap-12 items-center ${p.reverse ? "md:[direction:rtl]" : ""}`}>
            <FadeInSection>
              <div className={`${p.bg} rounded-2xl aspect-[4/3] flex items-center justify-center ${p.reverse ? "md:[direction:ltr]" : ""}`}>
                <p.icon className={p.color} size={80} />
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div className={p.reverse ? "md:[direction:ltr]" : ""}>
                <h2 className="text-3xl font-display font-bold text-foreground mb-4">{p.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                <div className="inline-block bg-gold/10 text-gold font-semibold text-sm px-4 py-2 rounded-full">
                  {p.stats}
                </div>
              </div>
            </FadeInSection>
          </div>
        </section>
      ))}
    </>
  );
}
