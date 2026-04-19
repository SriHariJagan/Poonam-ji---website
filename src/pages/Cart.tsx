import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/SEO";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Cart = () => {
  const { cart, removeFromCart, updateQty, clearCart, subtotal } = useCart();
  const shipping = cart.length ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <>
      <SEO title="Your Cart — Aakruti Collections" description="Review your handcrafted jewelry selections from Aakruti Collections." />

      <section className="section-padding pb-12">
        <div className="container-section">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-accent">Your Selection</span>
            <h1 className="mt-3 font-serif text-5xl md:text-6xl text-balance">Shopping Cart</h1>
            <div className="gold-divider my-6" />
            <p className="text-muted-foreground">
              {cart.length === 0 ? "Your cart is gently waiting to be filled." : `${cart.length} item${cart.length > 1 ? "s" : ""} ready for checkout.`}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-section">
          {cart.length === 0 ? (
            <div className="max-w-md mx-auto text-center py-16">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-secondary mb-6">
                <ShoppingBag className="h-9 w-9 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground mb-6">Your cart is empty. Discover our handcrafted collection.</p>
              <Button asChild size="lg" className="bg-gradient-sage text-primary-foreground">
                <Link to="/shop">Browse Shop <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-[1fr_380px] gap-10">
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {cart.map((item) => (
                    <motion.div key={item.id} layout
                      initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}>
                      <Card className="p-4 sm:p-5 flex gap-4 border-border/60">
                        <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-lg bg-gradient-warm">
                          <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col">
                          <div className="flex justify-between gap-3">
                            <div>
                              <h3 className="font-serif text-lg leading-tight">{item.name}</h3>
                              <p className="text-xs uppercase tracking-wider text-accent mt-1">{item.category}</p>
                            </div>
                            <button onClick={() => { removeFromCart(item.id); toast.success("Removed from cart"); }}
                              aria-label="Remove" className="text-muted-foreground hover:text-destructive transition-colors">
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <div className="mt-auto flex items-end justify-between pt-3">
                            <div className="inline-flex items-center rounded-full border border-border">
                              <button onClick={() => updateQty(item.id, item.qty - 1)} aria-label="Decrease"
                                className="grid h-8 w-8 place-items-center hover:bg-secondary rounded-l-full">
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                              <button onClick={() => updateQty(item.id, item.qty + 1)} aria-label="Increase"
                                className="grid h-8 w-8 place-items-center hover:bg-secondary rounded-r-full">
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <div className="font-semibold text-primary">₹{(item.price * item.qty).toLocaleString()}</div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>

                <div className="flex justify-between pt-2">
                  <Button variant="ghost" onClick={() => { clearCart(); toast.success("Cart cleared"); }}
                    className="text-muted-foreground hover:text-destructive">Clear cart</Button>
                  <Button asChild variant="outline">
                    <Link to="/shop">Continue shopping</Link>
                  </Button>
                </div>
              </div>

              <aside className="lg:sticky lg:top-28 lg:self-start">
                <Card className="p-6 border-border/60 bg-card">
                  <h2 className="font-serif text-2xl">Order Summary</h2>
                  <div className="my-5 h-px w-12 bg-gradient-gold" />
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>₹{subtotal.toLocaleString()}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>₹{shipping}</span></div>
                    <div className="h-px bg-border my-2" />
                    <div className="flex justify-between text-base font-semibold"><span>Total</span><span className="text-primary">₹{total.toLocaleString()}</span></div>
                  </div>
                  <Button onClick={() => toast.success("Checkout coming soon!")}
                    className="w-full mt-6 bg-gradient-sage text-primary-foreground shadow-elegant hover:shadow-gold transition-shadow" size="lg">
                    Checkout <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <p className="mt-4 text-xs text-center text-muted-foreground">Secure checkout · Free returns within 7 days</p>
                </Card>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Cart;
