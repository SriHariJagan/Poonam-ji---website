import { Link } from "react-router-dom";
import { Leaf, Instagram, Facebook, Phone, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-sage text-primary-foreground dark:text-foreground [text-shadow:0_1px_2px_rgba(0,0,0,0.2)]">
      <div className="container-section py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-accent/30 backdrop-blur">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <div className="font-serif text-xl font-semibold">Poonam Ayurveda</div>
              <div className="text-xs uppercase tracking-[0.2em] text-accent/90">& Yogshala</div>
            </div>
          </div>
          <p className="text-sm text-primary-foreground/80 leading-relaxed">
            Holistic healing rooted in ancient wisdom. Guiding you toward balance of mind, body, and soul.
          </p>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4 text-accent">Explore</h4>
          <ul className="space-y-2 text-sm text-primary-foreground/80">
            {[
              { to: "/about", label: "About Dr. Poonam" },
              { to: "/services", label: "Services" },
              { to: "/programs", label: "Programs" },
              { to: "/shop", label: "Aakruti Collections" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}><Link to={l.to} className="hover:text-accent transition-colors">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4 text-accent">Contact</h4>
          <ul className="space-y-3 text-sm text-primary-foreground/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" /><span>Vitthal Wadi, Narayanguda,<br/>Hyderabad – 500029</span></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-accent" /><span>+91 99497 32081<br/>+91 91824 39041</span></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 shrink-0 text-accent" /><span>care@poonamayurveda.com</span></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-4 text-accent">Follow</h4>
          <div className="flex gap-3 mb-6">
            <a href="https://instagram.com/aakruti_collections" target="_blank" rel="noreferrer" aria-label="Instagram"
               className="grid h-10 w-10 place-items-center rounded-full bg-accent/20 hover:bg-accent hover:text-primary transition-all">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"
               className="grid h-10 w-10 place-items-center rounded-full bg-accent/20 hover:bg-accent hover:text-primary transition-all">
              <Facebook className="h-5 w-5" />
            </a>
          </div>
          <p className="text-xs text-primary-foreground/60">@aakruti_collections</p>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container-section py-5 text-xs text-primary-foreground/60 flex flex-col md:flex-row gap-2 justify-between items-center">
          <p>© {new Date().getFullYear()} Poonam Ayurveda & Yogshala. All rights reserved.</p>
          <p>Founded by Dr. Poonam Nomulwar (Ph.D.)</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
