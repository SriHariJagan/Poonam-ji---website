import { Link } from "react-router-dom";
import { Heart, Leaf, Salad, Flower2, Sun, Baby, Footprints, GraduationCap, Hand, ArrowRight, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";

const services = [
  { icon: Heart, title: "Nadi Pariksha", desc: "Traditional pulse diagnosis to read your unique constitution and current imbalances.",
    benefits: ["Identifies root cause", "Personalised insight", "Non-invasive"] },
  { icon: Leaf, title: "Ayurvedic Medicines", desc: "Pure, classical herbal formulations prepared with utmost authenticity.",
    benefits: ["100% natural", "Side-effect free", "Tailored prescriptions"] },
  { icon: Salad, title: "Nutrition & Diet Consultation", desc: "Dosha-aligned meal plans that support healing and lasting wellbeing.",
    benefits: ["Sustainable weight goals", "Better digestion", "Increased energy"] },
  { icon: Flower2, title: "Marma Therapy", desc: "Healing through 107 vital energy points — releasing blockages, restoring flow.",
    benefits: ["Deep relaxation", "Pain relief", "Energy rebalance"] },
  { icon: Sun, title: "Yoga Therapies (Women & Kids)", desc: "Therapeutic yoga modules designed for hormonal balance and child development.",
    benefits: ["Hormonal harmony", "Posture & focus", "Confidence building"] },
  { icon: Baby, title: "Prenatal & Postnatal Yoga", desc: "Gentle, safe practice supporting mother and baby across every trimester.",
    benefits: ["Easier delivery", "Postpartum recovery", "Emotional support"] },
  { icon: Footprints, title: "Foot Reflexology", desc: "Pressure-point therapy to relieve stress, improve sleep and circulation.",
    benefits: ["Better sleep", "Stress release", "Improved circulation"] },
  { icon: GraduationCap, title: "Bal Sanskar Kendra", desc: "Value-based holistic education for children — mind, body and culture.",
    benefits: ["Cultural grounding", "Emotional intelligence", "Discipline & joy"] },
  { icon: Hand, title: "Acupressure & Mudra Therapy", desc: "Healing gestures and pressure points to channel pranic energy naturally.",
    benefits: ["Drug-free relief", "Daily practice", "Mind-body harmony"] },
];

const Services = () => (
  <>
    <SEO title="Ayurvedic Services — Poonam Ayurveda & Yogshala"
         description="Authentic Ayurvedic services in Hyderabad: Nadi Pariksha, Marma Therapy, Yoga, Nutrition, Reflexology, Bal Sanskar and more, by Dr. Poonam Nomulwar." />

    <section className="section-padding">
      <div className="container-section">
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-accent">Our Services</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl text-balance">Healing, the Ayurvedic way</h1>
          <div className="gold-divider my-6" />
          <p className="text-muted-foreground text-lg">
            Each service is rooted in classical wisdom and adapted to the rhythm of modern life.
          </p>
        </Reveal>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <Card className="group h-full p-8 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500 border-border/60 flex flex-col">
                <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-warm group-hover:bg-gradient-gold transition-all">
                  <s.icon className="h-7 w-7 text-primary group-hover:text-accent-foreground transition-colors" />
                </div>
                <h3 className="mt-6 font-serif text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>

                <ul className="mt-5 space-y-2">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-foreground/80">
                      <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />{b}
                    </li>
                  ))}
                </ul>

                <Button asChild variant="ghost" className="mt-6 self-start text-primary hover:bg-secondary -ml-3">
                  <Link to="/contact">Book Now <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Services;
