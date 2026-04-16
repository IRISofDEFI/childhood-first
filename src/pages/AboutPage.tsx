import { Link } from "react-router-dom";
import { Eye, Target, Shield, Scale, Heart, Users } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";

function HeroBanner({ title, breadcrumb }: { title: string; breadcrumb: string }) {
  return (
    <section className="bg-primary py-20 px-4">
      <div className="container mx-auto">
        <p className="text-primary-foreground/60 text-sm mb-2">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link> / {breadcrumb}
        </p>
        <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">{title}</h1>
      </div>
    </section>
  );
}

const values = [
  { icon: Shield, label: "Dignity" },
  { icon: Scale, label: "Justice" },
  { icon: Eye, label: "Transparency" },
  { icon: Users, label: "Community" },
];

const team = [
  { name: "Wisdom Umina Sumuko", title: "Founder & Executive Director" },
  { name: "Adaeze Okonkwo", title: "Head of Legal Advocacy" },
  { name: "Emeka Nwosu", title: "Programs Coordinator" },
];

export default function AboutPage() {
  return (
    <>
      <HeroBanner title="About The Foundation" breadcrumb="About" />

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <FadeInSection>
            <div className="bg-gold/10 rounded-2xl aspect-[4/3] flex items-center justify-center">
              <Heart className="text-accent" size={80} />
            </div>
          </FadeInSection>
          <FadeInSection delay={0.2}>
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              The Wisdom Umina Sumuko Foundation was established with one conviction: that no Nigerian child should be robbed of their childhood by poverty, neglect, or exploitation. Named to honour wisdom, unity, and purpose, the foundation operates at the intersection of grassroots advocacy and legal reform — working with communities, lawmakers, and civil society to make child protection a national priority.
            </p>
          </FadeInSection>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-muted/30 px-4">
        <div className="container mx-auto grid md:grid-cols-2 gap-8">
          <FadeInSection>
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border h-full">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <Eye className="text-secondary" size={24} />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                A Nigeria where every child is safe, educated, and free from exploitation.
              </p>
            </div>
          </FadeInSection>
          <FadeInSection delay={0.15}>
            <div className="bg-card rounded-xl p-8 shadow-lg border border-border h-full">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <Target className="text-accent" size={24} />
              </div>
              <h3 className="font-display font-bold text-xl text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To eradicate child labour through advocacy, legal reform, education support, and community action.
              </p>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <FadeInSection>
            <h2 className="text-3xl font-display font-bold text-foreground mb-10">Core Values</h2>
          </FadeInSection>
          <div className="flex flex-wrap justify-center gap-4">
            {values.map((v, i) => (
              <FadeInSection key={v.label} delay={i * 0.1}>
                <div className="flex items-center gap-2 bg-gold/10 text-foreground px-5 py-3 rounded-full font-semibold text-sm">
                  <v.icon size={18} className="text-gold" />
                  {v.label}
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30 px-4">
        <div className="container mx-auto text-center">
          <FadeInSection>
            <h2 className="text-3xl font-display font-bold text-foreground mb-12">Our Team</h2>
          </FadeInSection>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {team.map((t, i) => (
              <FadeInSection key={t.name} delay={i * 0.15}>
                <div className="flex flex-col items-center">
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="text-primary" size={36} />
                  </div>
                  <h3 className="font-display font-bold text-foreground">{t.name}</h3>
                  <p className="text-muted-foreground text-sm">{t.title}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
