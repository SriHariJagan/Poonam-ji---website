import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShoppingBag, Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { useCart } from "@/context/CartContext";
import jewelryImg from "@/assets/jewelry.jpg";
import { toast } from "sonner";

const categories = [
  "All", "Handicraft", "Kundan", "CZ", "Terracotta", "Oxidized", "Nose Pins", "Hair Accessories", "Earrings",
];

type Product = { id: number; name: string; category: string; price: number };

const products: Product[] = [
  { id: 1, name: "Meera Kundan Necklace Set", category: "Kundan", price: 4499 },
  { id: 2, name: "Terracotta Bloom Earrings", category: "Terracotta", price: 699 },
  { id: 3, name: "Oxidized Tribal Jhumka", category: "Oxidized", price: 899 },
  { id: 4, name: "Aakruti Nose Pin — Gold", category: "Nose Pins", price: 549 },
  { id: 5, name: "CZ Solitaire Studs", category: "CZ", price: 1299 },
  { id: 6, name: "Handcrafted Beaded Choker", category: "Handicraft", price: 1899 },
  { id: 7, name: "Floral Hair Pin Set", category: "Hair Accessories", price: 449 },
  { id: 8, name: "Chandbali Earrings", category: "Earrings", price: 1499 },
  { id: 9, name: "Royal Kundan Maang Tika", category: "Kundan", price: 2299 },
  { id: 10, name: "Terracotta Statement Set", category: "Terracotta", price: 1199 },
  { id: 11, name: "Oxidized Layered Necklace", category: "Oxidized", price: 1799 },
  { id: 12, name: "CZ Tennis Bracelet", category: "CZ", price: 2599 },
];

const Shop = () => {
  const [activeCat, setActiveCat] = useState("All");
  const [maxPrice, setMaxPrice] = useState(5000);
  const [query, setQuery] = useState("");
  const { addToCart, toggleWish, wishlist, cartCount, wishCount } = useCart();

  const filtered = useMemo(() =>
    products.filter(p =>
      (activeCat === "All" || p.category === activeCat) &&
      p.price <= maxPrice &&
      p.name.toLowerCase().includes(query.toLowerCase())
    ), [activeCat, maxPrice, query]);

  const handleAdd = (p: Product) => {
    addToCart({ ...p, image: jewelryImg });
    toast.success("Added to cart");
  };

  return (
    <>
      <SEO title="Aakruti Collections — Handcrafted Jewelry by Poonam Ayurveda"
           description="Shop authentic Indian handcrafted jewelry — Kundan, Terracotta, Oxidized, CZ, nose pins and more. Made with love by Aakruti Collections." />

      <section className="section-padding pb-12">
        <div className="container-section">
          <Reveal className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Aakruti Collections</span>
            <h1 className="mt-3 font-serif text-5xl md:text-6xl text-balance">Handcrafted with Soul</h1>
            <div className="gold-divider my-6" />
            <p className="text-muted-foreground text-lg">
              Each piece is designed to celebrate the timeless elegance of Indian craftsmanship.
            </p>
          </Reveal>

          <div className="mt-12 flex items-center justify-end gap-3">
            <button className="relative grid h-11 w-11 place-items-center rounded-full bg-secondary hover:bg-accent-soft transition" aria-label="Wishlist">
              <Heart className="h-5 w-5" />
              {wishCount > 0 && <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 bg-accent text-accent-foreground">{wishCount}</Badge>}
            </button>
            <Link to="/cart" className="relative grid h-11 w-11 place-items-center rounded-full bg-secondary hover:bg-accent-soft transition" aria-label="Cart">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && <Badge className="absolute -top-1 -right-1 h-5 min-w-5 px-1 bg-accent text-accent-foreground">{cartCount}</Badge>}
            </Link>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-section grid lg:grid-cols-[260px_1fr] gap-10">
          {/* Filters */}
          <aside className="lg:sticky lg:top-28 lg:self-start space-y-8">
            <div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search jewelry…" className="pl-9" />
              </div>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-3">Category</h4>
              <div className="flex flex-wrap gap-2">
                {categories.map(c => (
                  <button key={c} onClick={() => setActiveCat(c)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition border
                      ${activeCat === c ? "bg-primary text-primary-foreground border-primary" : "border-border bg-card hover:bg-secondary"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-serif text-lg mb-3">Max Price</h4>
              <input type="range" min={500} max={5000} step={100} value={maxPrice}
                     onChange={(e) => setMaxPrice(Number(e.target.value))}
                     className="w-full accent-primary" />
              <div className="mt-2 text-sm text-muted-foreground">Up to ₹{maxPrice.toLocaleString()}</div>
            </div>
          </aside>

          {/* Grid */}
          <div>
            <div className="mb-6 text-sm text-muted-foreground">{filtered.length} products</div>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.div key={p.id} layout
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, delay: (i % 6) * 0.04 }}>
                    <Card className="group overflow-hidden border-border/60 hover:shadow-elegant transition-all duration-500">
                      <div className="relative aspect-square overflow-hidden bg-gradient-warm">
                        <img src={jewelryImg} alt={p.name} loading="lazy"
                             className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <button onClick={() => toggleWish(p.id)} aria-label="Wishlist"
                          className="absolute top-3 right-3 grid h-9 w-9 place-items-center rounded-full glass">
                          <Heart className={`h-4 w-4 transition-colors ${wishlist.includes(p.id) ? "fill-destructive text-destructive" : "text-foreground"}`} />
                        </button>
                        <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">{p.category}</Badge>
                      </div>
                      <div className="p-5">
                        <h3 className="font-serif text-lg leading-tight">{p.name}</h3>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-semibold text-primary">₹{p.price.toLocaleString()}</span>
                          <Button size="sm" onClick={() => handleAdd(p)} className="bg-primary hover:bg-primary/90">
                            <ShoppingBag className="h-3.5 w-3.5 mr-1" /> Add
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
            {filtered.length === 0 && (
              <div className="text-center py-20 text-muted-foreground">No products match your filters.</div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default Shop;
