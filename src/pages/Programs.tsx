import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, Music, MessageCircle, Salad, Flower2, Baby, Footprints, Heart, Brain, Users, Sun, ArrowRight, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import garbhImg from "@/assets/garbh-sanskar.jpg";
import kansyaImg from "@/assets/kansya-thali.jpg";

const garbhModules = [
  { icon: Sparkles, title: "Spirituality & Divine Connection", desc: "Daily rituals that nurture a sacred bond between mother and the divine within." },
  { icon: Salad, title: "Pregnancy Diet Plan (Month-wise)", desc: "Trimester-specific Ayurvedic meal plans for optimal foetal development." },
  { icon: Music, title: "Mantra & Music Therapy", desc: "Curated mantras and ragas to soothe the mother and shape the baby's emotional core." },
  { icon: MessageCircle, title: "Garbh Samvad", desc: "Conscious communication with the unborn child — building a lifelong bond from the womb." },
  { icon: Flower2, title: "Meditation & Yoga", desc: "Gentle, safe asanas and meditations for each stage of pregnancy." },
  { icon: Baby, title: "Pre & Postnatal Care", desc: "Holistic preparation for birth and nurturing recovery for the new mother." },
];

const kansyaBenefits = [
  "Reduces stress and anxiety",
  "Improves sleep quality",
  "Cools the body and balances pitta",
  "Relieves tired, aching feet",
  "Enhances skin glow and radiance",
  "Improves blood circulation",
  "Calms the nervous system",
  "Supports overall vitality",
];

const aolPrograms = [
  { icon: Sun, title: "Happiness Program", desc: "The flagship Art of Living workshop — breath, meditation and joyful living." },
  { icon: Brain, title: "Intuition Process (Kids 5–18)", desc: "Awaken intuition, focus and confidence in young minds." },
  { icon: Flower2, title: "Utkarsha Yoga", desc: "Foundational yoga for teens and young adults — strength of body and mind." },
  { icon: Sparkles, title: "Medha Yoga", desc: "A dedicated program to enhance memory, concentration and academic performance." },
  { icon: Heart, title: "KYC Counseling", desc: "Know Your Child — empathic guidance for parents navigating modern parenting." },
  { icon: Music, title: "Sahaj Samadhi Meditation", desc: "Effortless deep meditation technique for inner stillness and clarity." },
  { icon: Users, title: "Satsang & Seva", desc: "Community gatherings and selfless service — the heart of conscious living." },
];

const Programs = () => (
  <>
    <SEO title="Special Programs — Garbh Sanskar, Kansya Thali, Art of Living | Poonam Ayurveda"
         description="Transformative wellness programs: Garbh Sanskar prenatal journey, Kansya Thali foot massage, and Art of Living courses with Dr. Poonam Nomulwar." />

    <section className="section-padding">
      <div className="container-section">
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-accent">Our Programs</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl text-balance">Transformative Journeys</h1>
          <div className="gold-divider my-6" />
          <p className="text-muted-foreground text-lg">
            Carefully crafted programs that guide you through life's most sacred passages.
          </p>
        </Reveal>
      </div>
    </section>

    {/* GARBH SANSKAR */}
    <section className="pb-20">
      <div className="container-section">
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-gold opacity-20 blur-3xl rounded-full" />
              <img src={garbhImg} alt="Pregnant mother in meditation" loading="lazy" width={1200} height={900}
                   className="relative rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Program A</span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Garbh Sanskar</h2>
              <div className="my-5 h-px w-16 bg-gradient-gold" />
              <p className="text-muted-foreground leading-relaxed">
                A sacred 9-month prenatal journey rooted in ancient Indian science — nurturing the spiritual,
                emotional and physical wellbeing of mother and child from conception to birth.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-2">
                {["Calmer pregnancy", "Healthier baby", "Spiritual bond", "Easier delivery"].map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-accent" />{b}
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="mt-8 bg-gradient-sage text-primary-foreground">
                <Link to="/contact">Enroll Now <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {garbhModules.map((m, i) => (
            <Reveal key={m.title} delay={(i % 3) * 0.08}>
              <Card className="h-full p-7 hover:shadow-soft transition-all border-border/60">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft">
                  <m.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mt-5 font-serif text-xl">{m.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* KANSYA THALI */}
    <section className="section-padding bg-gradient-warm">
      <div className="container-section">
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:order-2">
              <img src={kansyaImg} alt="Kansya Thali brass bowl massage" loading="lazy" width={1200} height={900}
                   className="rounded-2xl shadow-elegant w-full aspect-[4/3] object-cover" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-accent">Program B</span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Kansya Thali Foot Massage</h2>
              <div className="my-5 h-px w-16 bg-gradient-gold" />
              <p className="text-muted-foreground leading-relaxed">
                A traditional Ayurvedic foot massage using a sacred bronze bowl (kansya) —
                drawing out heat, calming the mind and grounding the entire being.
              </p>
              <ul className="mt-6 grid sm:grid-cols-2 gap-3">
                {kansyaBenefits.map((b, i) => (
                  <motion.li
                    key={b} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-2 text-sm text-foreground/80"
                  >
                    <Footprints className="h-4 w-4 text-accent shrink-0" />{b}
                  </motion.li>
                ))}
              </ul>
              <Button asChild size="lg" className="mt-8 bg-gradient-sage text-primary-foreground">
                <Link to="/contact">Book a Session <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>

    {/* ART OF LIVING */}
    <section className="section-padding">
      <div className="container-section">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-accent">Program C</span>
          <h2 className="mt-3 font-serif text-4xl md:text-5xl">Art of Living Programs</h2>
          <div className="gold-divider my-6" />
          <p className="text-muted-foreground">
            Time-tested programs from the Art of Living tradition — for every age and stage of life.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {aolPrograms.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <Card className="group h-full p-7 hover:shadow-elegant hover:-translate-y-1 transition-all border-border/60">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-warm group-hover:bg-gradient-gold transition-all">
                  <p.icon className="h-6 w-6 text-primary group-hover:text-accent-foreground" />
                </div>
                <h3 className="mt-5 font-serif text-xl">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  </>
);

export default Programs;
