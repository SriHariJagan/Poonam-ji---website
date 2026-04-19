import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Heart, Flower2, Sun, Quote, Star, Leaf, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import heroImg from "@/assets/hero-ayurveda.jpg";
import founderImg from "@/assets/founder.jpg";

const services = [
  { icon: Heart, title: "Nadi Pariksha", desc: "Ancient pulse diagnosis revealing your body's true balance." },
  { icon: Leaf, title: "Ayurvedic Medicines", desc: "Authentic herbal formulations tailored to your constitution." },
  { icon: Flower2, title: "Marma Therapy", desc: "Energy healing through 107 vital points of the body." },
  { icon: Sun, title: "Yoga & Meditation", desc: "Personalised practice for women, kids and prenatal care." },
  { icon: HandHeart, title: "Nutrition & Diet", desc: "Dosha-based diet plans for sustainable wellness." },
  { icon: Sparkles, title: "Foot Reflexology", desc: "Kansya thali massage to ground and rejuvenate." },
];

const programs = [
  { title: "Garbh Sanskar", tag: "Prenatal", desc: "A divine 9-month journey nurturing the bond between mother and child through spirituality, music, mantra and mindful nutrition." },
  { title: "Yoga Therapies", tag: "All Ages", desc: "Therapeutic yoga sessions designed for women's health, children's growth and pre/postnatal wellness." },
  { title: "Bal Sanskar Kendra", tag: "Children", desc: "Holistic value education and cultural grounding for children, building confident and compassionate young minds." },
];

const testimonials = [
  { name: "Anjali R.", role: "Garbh Sanskar Mother", text: "The Garbh Sanskar journey with Dr. Poonam transformed my pregnancy into a sacred experience. My baby is calm, healthy and connected." },
  { name: "Ravi K.", role: "Yoga Student", text: "After years of stress, the Marma therapy sessions brought a stillness I hadn't felt in decades. Truly life-changing." },
  { name: "Meera S.", role: "Nutrition Client", text: "The personalised dosha diet helped me lose 12 kg naturally and feel energised every single day." },
];

const Home = () => {
  return (
    <>
      <SEO
        title="Poonam Ayurveda & Yogshala — Holistic Healing for Mind, Body & Soul"
        description="Authentic Ayurveda, Yoga, Garbh Sanskar and wellness therapies in Hyderabad by Dr. Poonam Nomulwar (Ph.D.). Heal naturally, live consciously."
      />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img src={heroImg} alt="Ayurvedic herbs and yoga mat in soft morning light" className="h-full w-full object-cover" width={1920} height={1100} />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        </div>

        <div className="container-section min-h-[90vh] flex items-center py-24">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/15 px-4 py-1.5 text-xs font-semibold text-foreground mb-6 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Ancient Wisdom · Modern Care
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] text-balance text-foreground"
            >
              Holistic Healing for <em className="text-primary not-italic">Mind, Body</em> & <span className="text-accent">Soul</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed"
            >
              Step into a sanctuary where ancient Ayurveda meets compassionate, modern wellness — guided by Dr. Poonam Nomulwar (Ph.D.).
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button asChild size="lg" className="bg-gradient-sage text-primary-foreground shadow-elegant hover:shadow-gold transition-shadow">
                <Link to="/contact">Book a Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary/30 hover:bg-secondary">
                <Link to="/programs">Explore Programs</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="mt-12 flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
            >
              {["15+ Years Experience", "5000+ Lives Touched", "100% Natural"].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />{s}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section-padding bg-secondary/40">
        <div className="container-section grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-3xl rounded-full" />
              <img src={founderImg} alt="Dr. Poonam Nomulwar, Founder" loading="lazy" width={900} height={1100}
                   className="relative rounded-2xl shadow-elegant w-full max-w-md mx-auto object-cover aspect-[4/5]" />
              <div className="absolute -bottom-6 -right-2 md:-right-6 glass rounded-xl p-4 shadow-soft max-w-[200px]">
                <div className="flex items-center gap-1 text-accent mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <p className="text-xs text-foreground/80">Trusted by 5000+ families</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <span className="text-xs uppercase tracking-[0.3em] text-accent">The Founder</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl text-balance">Dr. Poonam Nomulwar <span className="text-muted-foreground text-2xl">(Ph.D.)</span></h2>
            <div className="my-6 h-px w-16 bg-gradient-gold" />
            <p className="text-muted-foreground leading-relaxed">
              A spiritual life coach, Ayurvedic nutritionist, yoga trainer and certified Marma therapist —
              Dr. Poonam blends ancient Indian sciences with empathetic counselling to create deeply personal healing journeys.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              As a parenting counsellor and founder of Aakruti NGO, her work extends beyond therapy — into communities, classrooms and homes.
            </p>
            <Button asChild className="mt-8 bg-primary hover:bg-primary/90">
              <Link to="/about">Read Her Journey <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding">
        <div className="container-section">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Our Offerings</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Healing Services</h2>
            <div className="gold-divider my-6" />
            <p className="text-muted-foreground">A complete spectrum of Ayurvedic care, designed to restore your innate balance.</p>
          </Reveal>

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <Card className="group h-full p-8 hover:shadow-elegant hover:-translate-y-1 transition-all duration-500 border-border/60 bg-card">
                  <div className="grid h-14 w-14 place-items-center rounded-xl bg-gradient-warm group-hover:bg-gradient-gold transition-all">
                    <s.icon className="h-7 w-7 text-primary group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl">{s.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg" className="border-primary/30">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section className="section-padding bg-gradient-warm">
        <div className="container-section">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Special Programs</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Transformative Journeys</h2>
            <div className="gold-divider my-6" />
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {programs.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <Card className="h-full p-8 bg-card/80 backdrop-blur border-border/60 hover:shadow-elegant transition-all">
                  <span className="inline-block text-[10px] uppercase tracking-widest text-accent font-semibold">{p.tag}</span>
                  <h3 className="mt-3 font-serif text-2xl">{p.title}</h3>
                  <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  <Link to="/programs" className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding">
        <div className="container-section">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Voices of Healing</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Stories from our community</h2>
            <div className="gold-divider my-6" />
          </Reveal>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <Card className="h-full p-8 bg-card border-border/60 relative">
                  <Quote className="absolute top-6 right-6 h-8 w-8 text-accent/30" />
                  <div className="flex gap-1 text-accent">
                    {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="mt-4 text-foreground/80 leading-relaxed italic">"{t.text}"</p>
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="font-serif text-lg">{t.name}</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-section">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-sage p-10 md:p-16 text-center shadow-elegant">
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
              <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-primary-glow/30 blur-3xl" />
              <div className="relative">
                <h2 className="font-serif text-4xl md:text-5xl text-primary-foreground text-balance max-w-2xl mx-auto">
                  Begin your journey toward balance, today.
                </h2>
                <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">
                  A personalised consultation is the first step. Let us listen to your story.
                </p>
                <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-gold">
                  <Link to="/contact">Book Your Consultation <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default Home;
