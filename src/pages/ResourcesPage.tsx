import { Link } from "react-router-dom";
import { FileText, Newspaper, FileBarChart, Gavel } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import { useState } from "react";

type Category = "All" | "Slides" | "Reports" | "Articles" | "Legal Briefs";

const categories: Category[] = ["All", "Slides", "Reports", "Articles", "Legal Briefs"];

const allResources = [
  {
    icon: FileText,
    title: "Child Labour in Nigeria: Forms, Legal Framework & Urgency of Enforcement",
    category: "Slides" as Category,
    date: "March 2025",
    desc: "A comprehensive slide deck covering the forms, prevalence, and legal framework around child labour in Nigeria.",
    featured: true,
  },
  {
    icon: Newspaper,
    title: "Understanding the Child Rights Act 2003",
    category: "Articles" as Category,
    date: "January 2025",
    desc: "An in-depth article exploring the provisions, gaps, and enforcement challenges of the Child Rights Act.",
    featured: false,
  },
  {
    icon: FileBarChart,
    title: "Annual Advocacy Report 2024",
    category: "Reports" as Category,
    date: "December 2024",
    desc: "A full review of the foundation's advocacy campaigns, partnerships, and outcomes for the year.",
    featured: false,
  },
  {
    icon: Gavel,
    title: "Policy Brief: Strengthening ILO Convention Compliance in Nigeria",
    category: "Legal Briefs" as Category,
    date: "November 2024",
    desc: "Recommendations for aligning Nigerian labour law with international standards on child protection.",
    featured: false,
  },
  {
    icon: FileText,
    title: "Community Sensitization Toolkit",
    category: "Slides" as Category,
    date: "October 2024",
    desc: "A practical toolkit for community leaders and educators to raise awareness about child labour.",
    featured: false,
  },
  {
    icon: FileBarChart,
    title: "State-by-State Child Labour Data Report",
    category: "Reports" as Category,
    date: "September 2024",
    desc: "Data-driven report mapping child labour prevalence across Nigerian states.",
    featured: false,
  },
];

const categoryColors: Record<Category, string> = {
  All: "bg-primary/10 text-foreground",
  Slides: "bg-secondary/10 text-secondary",
  Reports: "bg-gold/10 text-gold",
  Articles: "bg-accent/10 text-accent",
  "Legal Briefs": "bg-primary/10 text-primary",
};

export default function ResourcesPage() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? allResources : allResources.filter((r) => r.category === active);
  const featured = allResources.find((r) => r.featured);

  return (
    <>
      <section className="bg-primary py-20 px-4">
        <div className="container mx-auto">
          <p className="text-primary-foreground/60 text-sm mb-2">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link> / Resources
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Resources</h1>
          <p className="mt-4 text-primary-foreground/70 max-w-2xl">
            Publications, research, and advocacy materials to inform and inspire action.
          </p>
        </div>
      </section>

      {/* Featured */}
      {featured && (
        <section className="py-12 px-4 bg-gold/5">
          <div className="container mx-auto">
            <FadeInSection>
              <div className="bg-card rounded-xl p-8 shadow-lg border border-gold/20 flex flex-col md:flex-row gap-8 items-center">
                <div className="w-20 h-20 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                  <featured.icon className="text-gold" size={36} />
                </div>
                <div className="flex-1">
                  <span className={`inline-block text-xs font-semibold px-2 py-1 rounded-full mb-2 ${categoryColors[featured.category]}`}>
                    Featured • {featured.category}
                  </span>
                  <h2 className="text-xl font-display font-bold text-foreground mb-2">{featured.title}</h2>
                  <p className="text-muted-foreground text-sm mb-4">{featured.desc}</p>
                  <button className="px-6 py-2 rounded-full bg-accent text-accent-foreground text-sm font-semibold hover:opacity-90 transition-opacity">
                    Download
                  </button>
                </div>
              </div>
            </FadeInSection>
          </div>
        </section>
      )}

      {/* Filter + Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r, i) => (
              <FadeInSection key={r.title} delay={i * 0.05}>
                <div className="bg-card rounded-xl p-6 shadow-md border border-border hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <r.icon className="text-muted-foreground" size={20} />
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${categoryColors[r.category]}`}>
                      {r.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-foreground text-sm mb-2 leading-snug">{r.title}</h3>
                  <p className="text-muted-foreground text-xs mb-1">{r.date}</p>
                  <p className="text-muted-foreground text-sm mt-2 flex-1">{r.desc}</p>
                  <button className="mt-4 text-accent text-sm font-semibold hover:underline self-start">
                    Download →
                  </button>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
