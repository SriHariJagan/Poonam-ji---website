import { useState } from "react";
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return toast.error("Please share your name and phone");
    toast.success("Thank you! We'll reach out soon.");
    setForm({ name: "", phone: "", message: "" });
  };

  return (
    <>
      <SEO title="Contact — Poonam Ayurveda & Yogshala, Hyderabad"
           description="Visit us at Vitthal Wadi, Narayanguda, Hyderabad. Book a consultation, call, WhatsApp or write to us — we'd love to hear from you." />

      <section className="section-padding">
        <div className="container-section">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Get in Touch</span>
            <h1 className="mt-3 font-serif text-5xl md:text-6xl text-balance">We'd love to hear from you</h1>
            <div className="gold-divider my-6" />
            <p className="text-muted-foreground text-lg">
              Visit our centre, call us, or simply send a message — we'll guide you toward your healing journey.
            </p>
          </Reveal>

          <div className="mt-16 grid lg:grid-cols-3 gap-6">
            {[
              { icon: MapPin, title: "Visit Us", lines: ["Vitthal Wadi, Narayanguda", "Hyderabad – 500029"] },
              { icon: Phone, title: "Call Us", lines: ["+91 99497 32081", "+91 91824 39041", "+91 90001 31464"] },
              { icon: Mail, title: "Email Us", lines: ["care@poonamayurveda.com", "Mon – Sat · 9 AM – 7 PM"] },
            ].map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <Card className="p-8 h-full text-center hover:shadow-elegant transition-all border-border/60">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-gradient-sage text-primary-foreground">
                    <c.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl">{c.title}</h3>
                  <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {c.lines.map(l => <p key={l}>{l}</p>)}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-8">
            <Reveal>
              <Card className="p-8 md:p-10 border-border/60 shadow-soft">
                <h2 className="font-serif text-3xl">Send a message</h2>
                <p className="mt-2 text-sm text-muted-foreground">We respond within 24 hours.</p>

                <form onSubmit={onSubmit} className="mt-8 space-y-5">
                  <div>
                    <Label htmlFor="name">Your Name</Label>
                    <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                           className="mt-1.5" placeholder="Full name" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                           className="mt-1.5" placeholder="+91 …" />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                              className="mt-1.5" placeholder="How can we help you?" />
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-gradient-sage text-primary-foreground">
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </Button>
                </form>

                <div className="mt-8 pt-8 border-t border-border flex flex-wrap items-center gap-3">
                  <Button asChild variant="outline" className="border-[hsl(142_70%_40%)] text-[hsl(142_70%_35%)] hover:bg-[hsl(142_70%_40%)] hover:text-white">
                    <a href="https://wa.me/919949732081" target="_blank" rel="noreferrer">
                      <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
                    </a>
                  </Button>
                  <a href="https://instagram.com/aakruti_collections" target="_blank" rel="noreferrer"
                     className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft hover:bg-accent hover:text-accent-foreground transition-all">
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer"
                     className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft hover:bg-accent hover:text-accent-foreground transition-all">
                    <Facebook className="h-4 w-4" />
                  </a>
                </div>
              </Card>
            </Reveal>

            <Reveal delay={0.1}>
              <Card className="overflow-hidden border-border/60 shadow-soft h-full min-h-[500px]">
                <iframe
                  title="Poonam Ayurveda Location"
                  src="https://www.google.com/maps?q=Narayanguda,+Hyderabad,+500029&output=embed"
                  className="w-full h-full min-h-[500px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Card>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
