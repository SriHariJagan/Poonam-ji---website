import { Sparkles, Salad, Flower2, Heart, GraduationCap, Users, Target, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import founderImg from "@/assets/founder.jpg";

const expertise = [
  { icon: Sparkles, title: "Spiritual Life Coach", desc: "Guiding seekers through inner stillness, purpose and conscious living." },
  { icon: Salad, title: "Ayurvedic Nutritionist & Dietician", desc: "Personalised dosha-aligned diet plans rooted in classical Ayurveda." },
  { icon: Flower2, title: "Yoga Trainer & Marma Therapist", desc: "Therapeutic yoga and 107-point Marma energy healing." },
  { icon: Heart, title: "Parenting & Child Counselor", desc: "Compassionate support for parents, children and families." },
  { icon: Users, title: "Social Worker & NGO Founder", desc: "Founder of Aakruti NGO — empowering women and children." },
  { icon: GraduationCap, title: "Ph.D. Scholar", desc: "A doctorate in holistic wellness sciences with 15+ years of practice." },
];

const About = () => (
  <>
    <SEO title="About Dr. Poonam Nomulwar — Poonam Ayurveda & Yogshala"
         description="Meet Dr. Poonam Nomulwar (Ph.D.) — Ayurvedic nutritionist, yoga trainer, Marma therapist and spiritual life coach with 15+ years of healing experience." />

    <section className="section-padding">
      <div className="container-section">
        <Reveal className="text-center max-w-3xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-accent">About the Founder</span>
          <h1 className="mt-3 font-serif text-5xl md:text-6xl text-balance">A Life Devoted to Healing</h1>
          <div className="gold-divider my-6" />
          <p className="text-muted-foreground text-lg leading-relaxed">
            For over fifteen years, Dr. Poonam Nomulwar has bridged the timeless sciences of Ayurveda and Yoga with modern,
            empathetic counselling — touching thousands of lives across India and beyond.
          </p>
        </Reveal>

        <div className="mt-20 grid lg:grid-cols-5 gap-12 items-start">
          <Reveal className="lg:col-span-2">
            <div className="sticky top-28">
              <div className="relative">
                <div className="absolute -inset-3 bg-gradient-gold opacity-20 blur-2xl rounded-3xl" />
                <img src={founderImg} alt="Dr. Poonam Nomulwar" loading="lazy" width={900} height={1100}
                     className="relative rounded-2xl shadow-elegant w-full object-cover aspect-[4/5]" />
              </div>
              <div className="mt-6 glass rounded-xl p-5 text-center">
                <div className="font-serif text-2xl">Dr. Poonam Nomulwar</div>
                <div className="text-sm text-muted-foreground mt-1">Ph.D. · Ayurvedic Wellness</div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <h2 className="font-serif text-3xl md:text-4xl">A Journey Rooted in Service</h2>
            <div className="mt-6 space-y-5 text-muted-foreground leading-relaxed">
              <p>
                Born into a family of healers, Dr. Poonam discovered her calling early — to bring the wisdom of
                Ayurveda into the everyday lives of modern families. After years of rigorous study, she earned her
                doctorate and began practising in Hyderabad with a singular mission: to make holistic wellness accessible.
              </p>
              <p>
                Today, her practice spans pulse diagnosis, marma therapy, prenatal Garbh Sanskar, parenting counselling,
                and spiritual mentorship. She is also the founder of Aakruti — an NGO and conscious craft initiative
                empowering women through traditional handcraft.
              </p>
              <p>
                Her teaching is gentle, her diagnosis precise, and her presence — as her students often say —
                <em className="text-foreground"> deeply healing in itself.</em>
              </p>
            </div>

            <h3 className="mt-12 font-serif text-2xl">Areas of Expertise</h3>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {expertise.map((e, i) => (
                <Reveal key={e.title} delay={i * 0.05}>
                  <Card className="p-5 h-full hover:shadow-soft transition-all border-border/60">
                    <div className="flex gap-4">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-warm">
                        <e.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg leading-tight">{e.title}</h4>
                        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{e.desc}</p>
                      </div>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* Vision & Mission */}
    <section className="section-padding bg-gradient-warm">
      <div className="container-section grid md:grid-cols-2 gap-8">
        <Reveal>
          <Card className="p-10 h-full bg-card/80 backdrop-blur border-border/60">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-sage text-primary-foreground">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-serif text-3xl">Our Vision</h3>
            <div className="my-4 h-px w-12 bg-gradient-gold" />
            <p className="text-muted-foreground leading-relaxed">
              A world where every individual lives in harmony with nature — where ancient wisdom guides modern living,
              and healing becomes a way of life rather than a remedy.
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="p-10 h-full bg-card/80 backdrop-blur border-border/60">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-gold text-accent-foreground">
              <Target className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-serif text-3xl">Our Mission</h3>
            <div className="my-4 h-px w-12 bg-gradient-gold" />
            <p className="text-muted-foreground leading-relaxed">
              To make authentic Ayurveda, Yoga and conscious parenting accessible to families everywhere —
              through personalised therapy, education and community programs grounded in compassion and tradition.
            </p>
          </Card>
        </Reveal>
      </div>
    </section>
  </>
);

export default About;
