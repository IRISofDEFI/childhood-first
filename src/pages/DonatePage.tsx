import { Link } from "react-router-dom";
import { Heart, Shield, BarChart3, Check } from "lucide-react";
import FadeInSection from "@/components/FadeInSection";
import { useState } from "react";

const tiers = [
  { amount: "₦5,000", impact: "Buys school materials for one child" },
  { amount: "₦20,000", impact: "Funds community sensitization for 50 families" },
  { amount: "₦50,000", impact: "Supports one legal advocacy brief" },
];

const trustBadges = [
  { icon: Heart, label: "100% of donations go to programs" },
  { icon: Shield, label: "Registered NGO" },
  { icon: BarChart3, label: "Transparent Reporting" },
];

export default function DonatePage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [custom, setCustom] = useState("");

  return (
    <>
      <section className="bg-primary py-20 px-4 text-center">
        <div className="container mx-auto max-w-3xl">
          <FadeInSection>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
              Your gift changes a child's story.
            </h1>
            <p className="text-primary-foreground/70 text-lg">
              Every naira you give goes directly to protecting children from exploitation and keeping them in school.
            </p>
          </FadeInSection>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="container mx-auto max-w-3xl">
          <FadeInSection>
            <div className="grid sm:grid-cols-3 gap-4 mb-6">
              {tiers.map((t, i) => (
                <button
                  key={i}
                  onClick={() => { setSelected(i); setCustom(""); }}
                  className={`p-6 rounded-xl border-2 text-left transition-all ${
                    selected === i
                      ? "border-accent bg-accent/5 shadow-lg"
                      : "border-border hover:border-accent/50"
                  }`}
                >
                  <div className="text-2xl font-display font-bold text-gold mb-2">{t.amount}</div>
                  <p className="text-muted-foreground text-sm">{t.impact}</p>
                </button>
              ))}
            </div>

            <div className="mb-10">
              <input
                type="text"
                placeholder="Or enter a custom amount (₦)"
                value={custom}
                onChange={(e) => { setCustom(e.target.value); setSelected(null); }}
                className="w-full px-5 py-4 rounded-xl border-2 border-border bg-background text-foreground text-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
                aria-label="Custom donation amount"
              />
            </div>

            {/* Payment placeholder */}
            <div id="paystack-button-container" className="bg-muted/50 rounded-xl p-8 text-center border-2 border-dashed border-border mb-12">
              <p className="text-muted-foreground text-sm">Payment integration (Paystack) will be connected here.</p>
              <button className="mt-4 px-8 py-3 rounded-full bg-accent text-accent-foreground font-semibold hover:opacity-90 transition-opacity">
                Donate Now
              </button>
            </div>
          </FadeInSection>

          {/* Trust badges */}
          <FadeInSection delay={0.2}>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              {trustBadges.map((b) => (
                <div key={b.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center">
                    <b.icon size={16} className="text-gold" />
                  </div>
                  {b.label}
                </div>
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>
    </>
  );
}
