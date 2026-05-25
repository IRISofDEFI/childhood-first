import { Link } from "react-router-dom";
import { Twitter, Linkedin, Facebook, Instagram } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Our Work", to: "/our-work" },
  { label: "Resources", to: "/resources" },
  { label: "Get Involved", to: "/get-involved" },
  { label: "Contact", to: "/contact" },
  { label: "Donate", to: "/donate" },
];

const socials = [
  { icon: Twitter, label: "X/Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0a' }} className="text-white border-t border-white/10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-3 mb-4">
              <img src="/placeholder.svg" alt="Foundation Logo" className="h-10 w-auto" />
              <span className="font-display font-bold text-sm leading-tight text-white">
                The Wisdom Umina<br />Sumuko Foundation
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Fighting child labour in Nigeria through advocacy, education, and legal reform.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-display font-bold mb-4 text-white" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-white/50 hover:text-accent transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="font-display font-bold mb-4 text-white" style={{ textTransform: 'none', letterSpacing: 'normal' }}>
              Connect With Us
            </h4>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-accent"
                  style={{ background: 'rgba(255,255,255,0.08)' }}
                >
                  <s.icon size={18} />
                </a>
              ))}
            </div>
            <p className="text-sm text-white/35 mt-6">
              Port Harcourt, Rivers State, Nigeria
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-xs text-white/30">
          © 2025 The Wisdom Umina Sumuko Foundation. Registered in Nigeria. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
