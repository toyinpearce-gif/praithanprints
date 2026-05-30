import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const products = [
  { id: 1, name: "Signature Printed T-Shirt", category: "Shirts", price: 28.99, rating: 4.9, tag: "Best Seller", colors: ["White", "Black", "Navy"], sizes: ["S", "M", "L", "XL", "2XL"], image: "shirt", description: "Premium custom shirt with vivid, long-lasting printed artwork." },
  { id: 2, name: "Personalized Ceramic Mug", category: "Mugs", price: 16.99, rating: 4.8, tag: "Gift Ready", colors: ["White", "Black Rim", "Green Rim"], sizes: ["11 oz", "15 oz"], image: "mug", description: "Bright sublimation mug for personal photos, quotes, logos, and gifts." },
  { id: 3, name: "Custom Printed Cap", category: "Caps", price: 24.99, rating: 4.7, tag: "New", colors: ["Black", "White", "Green", "Tan"], sizes: ["Adjustable"], image: "cap", description: "Stylish cap with a custom name, brand, message, or event design." },
  { id: 4, name: "Printed Tumbler Cup", category: "Drinkware", price: 32.5, rating: 4.8, tag: "Popular", colors: ["Silver", "White", "Green"], sizes: ["20 oz", "30 oz"], image: "tumbler", description: "Insulated tumbler with clean wraparound design for daily use." },
  { id: 5, name: "Custom Kitchen Utensil Set", category: "Utensils", price: 39.99, rating: 4.6, tag: "Home Favorite", colors: ["Natural", "Black", "White"], sizes: ["5-piece", "8-piece"], image: "utensils", description: "Personalized utensil set for kitchens, wedding gifts, and home decor." },
  { id: 6, name: "Family Photo Blanket", category: "Home Gifts", price: 44.99, rating: 4.9, tag: "Custom Order", colors: ["Full Color"], sizes: ["50x60", "60x80"], image: "blanket", description: "Soft custom blanket printed with photos, family names, and designs." },
  { id: 7, name: "Business Branding Bundle", category: "Bundles", price: 119.99, rating: 5.0, tag: "For Teams", colors: ["Custom"], sizes: ["Starter", "Growth", "Premium"], image: "bundle", description: "Coordinated shirts, caps, mugs, and branded items for businesses." },
  { id: 8, name: "Kids Custom Shirt", category: "Shirts", price: 22.99, rating: 4.7, tag: "Family", colors: ["White", "Green", "Blue"], sizes: ["XS", "S", "M", "L"], image: "kids", description: "Colorful printed shirt for birthdays, school events, and family sets." },
];

const categories = ["All", "Shirts", "Mugs", "Caps", "Drinkware", "Utensils", "Home Gifts", "Bundles"];

const demoOrders = [
  { id: "PT-1048", customer: "A. Johnson", product: "Business Branding Bundle", status: "In Production", shipment: "Preparing", amount: "$119.99", paid: "Paid", date: "Today" },
  { id: "PT-1047", customer: "M. Carter", product: "Personalized Ceramic Mug", status: "Printed", shipment: "Label Created", amount: "$16.99", paid: "Paid", date: "Yesterday" },
  { id: "PT-1046", customer: "D. Williams", product: "Signature Printed T-Shirt", status: "Shipped", shipment: "UPS 1Z9X45", amount: "$28.99", paid: "Paid", date: "May 12" },
  { id: "PT-1045", customer: "R. Thompson", product: "Family Photo Blanket", status: "Quote Needed", shipment: "Not Started", amount: "Pending", paid: "Awaiting Quote", date: "May 11" },
];

const customRequests = [
  { id: "CR-221", name: "Birthday family shirts", customer: "Linda P.", product: "Shirts", due: "June 8", status: "Needs Quote" },
  { id: "CR-220", name: "Church event mugs", customer: "Samuel K.", product: "Mugs", due: "June 15", status: "Design Review" },
  { id: "CR-219", name: "Business cap bundle", customer: "Northline LLC", product: "Caps", due: "June 21", status: "Approved" },
];

function Icon({ name, className = "h-5 w-5" }) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  const icons = {
    cart: <><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2 2h3l3 13h10l3-8H6" /></>,
    search: <><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 22c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5" /><path d="M12 3v12" /></>,
    truck: <><path d="M10 17H5a2 2 0 0 1-2-2V5h11v12" /><path d="M14 8h4l3 4v3a2 2 0 0 1-2 2h-1" /><circle cx="7" cy="17" r="2" /><circle cx="16" cy="17" r="2" /></>,
    card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></>,
    spark: <><path d="M12 2l1.7 5.3L19 9l-5.3 1.7L12 16l-1.7-5.3L5 9l5.3-1.7L12 2Z" /><path d="M19 15l.9 2.8L23 19l-3.1 1.2L19 23l-.9-2.8L15 19l3.1-1.2L19 15Z" /></>,
    menu: <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>,
    x: <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></>,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
    minus: <path d="M5 12h14" />,
    trash: <><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="m19 6-1 14H6L5 6" /></>,
    star: <path d="m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6Z" />,
    check: <><circle cx="12" cy="12" r="10" /><path d="m8 12 3 3 5-6" /></>,
    box: <><path d="m3 7 9-4 9 4-9 4-9-4Z" /><path d="M3 7v10l9 4 9-4V7" /><path d="M12 11v10" /></>,
    lock: <><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>,
    chart: <><path d="M3 3v18h18" /><path d="m7 15 4-4 3 3 5-7" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 1-.1 1.1l2 1.5-2 3.4-2.4-1a7 7 0 0 1-1.9 1.1L14.3 21h-4.6l-.3-2.9a7 7 0 0 1-1.9-1.1l-2.4 1-2-3.4 2-1.5A7 7 0 0 1 5 12c0-.4 0-.8.1-1.1l-2-1.5 2-3.4 2.4 1a7 7 0 0 1 1.9-1.1L9.7 3h4.6l.3 2.9a7 7 0 0 1 1.9 1.1l2.4-1 2 3.4-2 1.5c.1.3.1.7.1 1.1Z" /></>,
  };
  return <svg {...common}>{icons[name] || icons.spark}</svg>;
}

function ProductArt({ type }) {
  const base = "relative mx-auto flex h-44 w-full items-center justify-center overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-white to-green-50";
  const accent = "absolute rounded-full blur-2xl opacity-60";
  return (
    <div className={base}>
      <div className={`${accent} -left-10 top-4 h-24 w-24 bg-emerald-300`} />
      <div className={`${accent} -right-8 bottom-4 h-28 w-28 bg-green-200`} />
      {type === "shirt" && <div className="relative h-32 w-32 rounded-b-3xl bg-gradient-to-br from-neutral-950 to-emerald-700 shadow-xl before:absolute before:-left-8 before:top-6 before:h-12 before:w-10 before:-rotate-12 before:rounded-xl before:bg-emerald-800 after:absolute after:-right-8 after:top-6 after:h-12 after:w-10 after:rotate-12 after:rounded-xl after:bg-emerald-800"><div className="absolute left-1/2 top-8 h-14 w-14 -translate-x-1/2 rounded-full border-4 border-emerald-300" /></div>}
      {type === "mug" && <div className="relative h-28 w-28 rounded-3xl bg-white shadow-xl ring-4 ring-emerald-100 after:absolute after:-right-9 after:top-8 after:h-14 after:w-12 after:rounded-r-full after:border-8 after:border-white"><div className="absolute inset-5 rounded-2xl bg-gradient-to-br from-emerald-700 to-green-400" /></div>}
      {type === "cap" && <div className="relative h-24 w-40 rounded-t-full bg-gradient-to-br from-neutral-900 to-emerald-700 shadow-xl after:absolute after:-right-9 after:bottom-0 after:h-8 after:w-20 after:rounded-full after:bg-emerald-950"><div className="absolute left-1/2 top-10 h-8 w-16 -translate-x-1/2 rounded-full border-2 border-emerald-300" /></div>}
      {type === "tumbler" && <div className="relative h-36 w-20 rounded-[2rem] bg-gradient-to-br from-slate-900 via-emerald-700 to-emerald-500 shadow-xl before:absolute before:left-2 before:right-2 before:top-0 before:h-3 before:rounded-full before:bg-white/70"><div className="absolute bottom-8 left-1/2 h-14 w-10 -translate-x-1/2 rounded-xl bg-white/25" /></div>}
      {type === "utensils" && <div className="relative flex gap-3"><div className="h-36 w-5 rounded-full bg-amber-700 shadow-xl" /><div className="relative h-36 w-5 rounded-full bg-neutral-800 shadow-xl before:absolute before:-top-3 before:h-10 before:w-5 before:rounded-full before:bg-neutral-800" /><div className="h-36 w-5 rounded-full bg-emerald-700 shadow-xl" /></div>}
      {type === "blanket" && <div className="relative h-32 w-40 rounded-3xl bg-gradient-to-br from-emerald-700 via-green-400 to-yellow-300 shadow-xl"><div className="absolute inset-4 rounded-2xl border-4 border-white/70" /><div className="absolute bottom-5 left-7 right-7 h-5 rounded-full bg-white/60" /></div>}
      {type === "bundle" && <div className="relative grid grid-cols-2 gap-3"><div className="h-16 w-20 rounded-2xl bg-emerald-700 shadow-lg" /><div className="h-16 w-20 rounded-full bg-neutral-900 shadow-lg" /><div className="h-16 w-20 rounded-2xl bg-white shadow-lg" /><div className="h-16 w-20 rounded-2xl bg-emerald-500 shadow-lg" /></div>}
      {type === "kids" && <div className="relative h-28 w-28 rounded-b-3xl bg-gradient-to-br from-green-500 to-emerald-300 shadow-xl before:absolute before:-left-7 before:top-5 before:h-11 before:w-9 before:-rotate-12 before:rounded-xl before:bg-green-400 after:absolute after:-right-7 after:top-5 after:h-11 after:w-9 after:rotate-12 after:rounded-xl after:bg-emerald-400"><div className="absolute left-1/2 top-8 h-12 w-12 -translate-x-1/2 rounded-full bg-white/35" /></div>}
    </div>
  );
}

function formatMoney(value) {
  return `$${value.toFixed(2)}`;
}

function calculateCartTotals(cart) {
  const subtotal = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 7.99;
  return { subtotal, shipping, total: subtotal + shipping };
}

function assertStoreSmokeTests() {
  if (products.length < 8) throw new Error("Store should include at least eight demo products.");
  if (!categories.includes("Utensils")) throw new Error("Store categories should include Utensils.");
  const demoTotal = products[0].price + products[1].price * 2;
  if (formatMoney(demoTotal) !== "$62.97") throw new Error("Cart total calculation is incorrect.");
  if (demoOrders.length < 3) throw new Error("Admin dashboard should include demo orders.");
  const paidCart = [{ price: 40, quantity: 2 }];
  if (calculateCartTotals(paidCart).shipping !== 0) throw new Error("Shipping should be free above $75.");
  const smallCart = [{ price: 20, quantity: 1 }];
  if (calculateCartTotals(smallCart).shipping !== 7.99) throw new Error("Shipping should apply below $75.");
  if (!categories.includes("Bundles")) throw new Error("Store categories should include Bundles.");
}

if (typeof window !== "undefined") {
  assertStoreSmokeTests();
}

function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-2 ring-emerald-700/20">
        <svg viewBox="0 0 160 160" className="h-14 w-14" aria-hidden="true">
          <path d="M23 90c8-41 31-61 57-61s49 20 57 61" fill="none" stroke="#04783b" strokeWidth="7" strokeLinecap="round" />
          <path d="M18 113c31-11 93-11 124 0" fill="none" stroke="#04783b" strokeWidth="7" strokeLinecap="round" />
          <circle cx="80" cy="57" r="10" fill="#07110d" />
          <path d="M66 72c6-9 22-9 28 0v37H66V72Z" fill="#07110d" />
          <path d="M69 106h10v30H69zM82 106h10v30H82z" fill="#07110d" />
          <path d="M66 79 45 99M94 79l21 20" stroke="#07110d" strokeWidth="8" strokeLinecap="round" />
          <circle cx="41" cy="92" r="7" fill="#07110d" />
          <path d="M31 103c5-7 15-7 20 0v24H31v-24Z" fill="#07110d" />
          <path d="M34 126h6v18h-6zM43 126h6v18h-6z" fill="#07110d" />
          <circle cx="119" cy="92" r="7" fill="#07110d" />
          <circle cx="113" cy="88" r="4" fill="#07110d" />
          <circle cx="125" cy="88" r="4" fill="#07110d" />
          <path d="M106 127h26l-13-28-13 28Z" fill="#07110d" />
          <path d="M113 127h5v17h-5zM121 127h5v17h-5z" fill="#07110d" />
        </svg>
      </div>
      <div>
        <p className={`text-3xl font-black tracking-tight ${dark ? "text-white" : "text-slate-950"}`}>Prai<span className="text-emerald-700">Than</span></p>
        <p className="-mt-1 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">Print The Story</p>
      </div>
    </div>
  );
}

function Storefront({ cart, setCart, openDrawer, showAdminLogin }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [customForm, setCustomForm] = useState({ name: "", email: "", product: "Shirts", details: "", deadline: "" });
  const [orderLookup, setOrderLookup] = useState("PT-1046");

  const filtered = useMemo(() => products.filter((p) => {
    const matchesCategory = category === "All" || p.category === category;
    const text = `${p.name} ${p.category} ${p.description}`.toLowerCase();
    return matchesCategory && text.includes(query.trim().toLowerCase());
  }), [query, category]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...current, { ...product, quantity: 1, selectedColor: product.colors[0], selectedSize: product.sizes[0] }];
    });
    openDrawer("cart");
  };

  const submitCustom = (event) => {
    event.preventDefault();
    openDrawer("customSuccess");
  };

  const lookupResult = demoOrders.find((order) => order.id.toLowerCase() === orderLookup.trim().toLowerCase()) || demoOrders[2];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/90 backdrop-blur-2xl">
        <div className="bg-emerald-800 px-4 py-2 text-sm font-bold text-white">
          <div className="mx-auto flex max-w-7xl justify-between gap-4">
            <span>Free shipping on orders over $75!</span>
            <span className="hidden sm:inline">Track orders • Custom designs • Secure checkout</span>
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" aria-label="PraiThan Home"><Logo /></a>
          <nav className="hidden items-center gap-8 text-sm font-semibold lg:flex">
            <a href="#shop" className="hover:text-emerald-700">Shop</a>
            <a href="#custom" className="hover:text-emerald-700">Custom Order</a>
            <a href="#tracking" className="hover:text-emerald-700">Track Order</a>
            <a href="#faq" className="hover:text-emerald-700">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="hidden rounded-2xl md:inline-flex" onClick={() => openDrawer("account")}>
              <Icon name="user" className="mr-2 h-4 w-4" /> Account
            </Button>
            <Button className="rounded-2xl bg-slate-950 hover:bg-emerald-800" onClick={() => openDrawer("cart")}>
              <Icon name="cart" className="mr-2 h-4 w-4" /> Cart {cartCount ? `(${cartCount})` : ""}
            </Button>
            <button aria-label="Open menu" className="rounded-xl border p-2 lg:hidden" onClick={() => setMobileMenu(!mobileMenu)}><Icon name={mobileMenu ? "x" : "menu"} /></button>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t bg-white lg:hidden">
              <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 text-sm font-semibold">
                <a href="#shop" onClick={() => setMobileMenu(false)}>Shop</a>
                <a href="#custom" onClick={() => setMobileMenu(false)}>Custom Order</a>
                <a href="#tracking" onClick={() => setMobileMenu(false)}>Track Order</a>
                <a href="#faq" onClick={() => setMobileMenu(false)}>FAQ</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(22,163,74,.16),transparent_30%),linear-gradient(90deg,#ffffff_0%,#f8fafc_48%,#ecfdf5_100%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
              <p className="inline-flex rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800">PraiThan • Print The Story</p>
              <h1 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Custom prints made with quality, creativity, and meaning.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-700">
                Custom shirts, mugs, caps, gifts, utensils, and branded merchandise made with quality, designed for you, and printed to tell your unique story.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-2xl bg-emerald-700 px-7 text-white hover:bg-emerald-800" onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}>Shop Collection</Button>
                <Button size="lg" variant="outline" className="rounded-2xl border-emerald-700 px-7 text-emerald-800 hover:bg-emerald-50" onClick={() => document.getElementById("custom")?.scrollIntoView({ behavior: "smooth" })}>Create Custom Order</Button>
              </div>
              <div className="mt-10 grid max-w-xl grid-cols-3 gap-3">
                {["High Quality Prints", "Custom Designs", "Fast Turnaround"].map((item) => <div key={item} className="rounded-2xl border border-emerald-100 bg-white p-4 text-center text-sm font-semibold shadow-sm">{item}</div>)}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
              <div className="relative rounded-[2.5rem] bg-white p-4 shadow-2xl ring-1 ring-emerald-100">
                <motion.div className="grid grid-cols-2 gap-4" animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity }}>
                  <ProductArt type="shirt" />
                  <ProductArt type="mug" />
                  <ProductArt type="cap" />
                  <ProductArt type="utensils" />
                </motion.div>
                <div className="absolute -bottom-8 left-8 right-8 rounded-3xl border border-emerald-100 bg-white/95 p-5 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-500">Featured bundle</p>
                      <p className="text-2xl font-black">Business Branding</p>
                    </div>
                    <div className="rounded-2xl bg-emerald-50 p-3 text-emerald-700"><Icon name="spark" className="h-7 w-7" /></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-4 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
          {[{ icon: "check", title: "High Quality Prints", text: "Made to last and made to love." }, { icon: "upload", title: "Custom Designs", text: "Your idea, our creative production." }, { icon: "truck", title: "Fast Turnaround", text: "Quick production and delivery updates." }, { icon: "card", title: "Secure Shopping", text: "Safe, easy, and reliable checkout." }].map((item) => (
            <Card key={item.title} className="rounded-3xl border-0 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Icon name={item.icon} className="h-7 w-7" /></div>
                <h3 className="text-base font-black">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section id="shop" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Shop by Category</p>
              <h2 className="mt-3 text-2xl font-black tracking-tight sm:text-4xl">Find the perfect custom product for every moment.</h2>
              <p className="mt-4 max-w-2xl text-slate-600">Browse sublimation products, add items to cart, and request special prints for gifts, events, businesses, and personal use.</p>
            </div>
            <div className="relative w-full lg:max-w-sm">
              <Icon name="search" className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search shirts, mugs, caps..." className="w-full rounded-2xl border bg-white py-3 pl-11 pr-4 shadow-sm outline-none ring-emerald-700/20 focus:ring-4" />
            </div>
          </div>
          <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
            {categories.map((item) => <button key={item} onClick={() => setCategory(item)} className={`whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-bold transition ${category === item ? "bg-emerald-700 text-white shadow-lg" : "bg-white text-slate-700 shadow-sm hover:bg-emerald-50"}`}>{item}</button>)}
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((product) => (
              <motion.div key={product.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                <Card className="group h-full overflow-hidden rounded-[2rem] border-0 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-2xl">
                  <div className="p-3"><ProductArt type={product.image} /></div>
                  <CardContent className="flex h-[260px] flex-col p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">{product.tag}</span>
                      <span className="flex items-center gap-1 text-sm font-bold"><Icon name="star" className="h-4 w-4 fill-amber-400 text-amber-500" /> {product.rating}</span>
                    </div>
                    <h3 className="mt-4 text-lg font-black leading-tight">{product.name}</h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">{product.description}</p>
                    <div className="mt-auto flex items-center justify-between pt-5">
                      <p className="text-2xl font-black">{formatMoney(product.price)}</p>
                      <Button className="rounded-2xl bg-emerald-700 hover:bg-slate-950" onClick={() => addToCart(product)}>Add</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="custom" className="relative overflow-hidden bg-slate-950 py-20 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,197,94,.18),transparent_25%),radial-gradient(circle_at_80%_60%,rgba(250,204,21,.10),transparent_28%)]" />
          <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">Custom Orders</p>
              <h2 className="mt-3 text-2xl font-black sm:text-4xl">Let customers send their own design ideas.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300">Customers can request family shirts, business branding, birthday gifts, event bundles, photo mugs, utensil sets, and other custom sublimation orders.</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {["Upload artwork or logo", "Add deadline and notes", "Receive quote confirmation", "Track production and delivery"].map((item) => <div key={item} className="rounded-3xl border border-white/10 bg-white/10 p-5 font-semibold backdrop-blur"><Icon name="check" className="mb-3 h-6 w-6 text-emerald-300" />{item}</div>)}
              </div>
            </div>
            <Card className="rounded-[2rem] border-0 bg-white text-slate-950 shadow-2xl">
              <CardContent className="p-6">
                <h3 className="text-2xl font-black">Request a custom order</h3>
                <p className="mt-2 text-sm text-slate-600">Customers can submit design details. The live version can save requests, email you, and show them in your admin dashboard.</p>
                <form onSubmit={submitCustom} className="mt-6 grid gap-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input required value={customForm.name} onChange={(e) => setCustomForm({ ...customForm, name: e.target.value })} placeholder="Full name" className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" />
                    <input required type="email" value={customForm.email} onChange={(e) => setCustomForm({ ...customForm, email: e.target.value })} placeholder="Email address" className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <select value={customForm.product} onChange={(e) => setCustomForm({ ...customForm, product: e.target.value })} className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100">{categories.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}</select>
                    <input type="date" value={customForm.deadline} onChange={(e) => setCustomForm({ ...customForm, deadline: e.target.value })} className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" />
                  </div>
                  <div className="rounded-3xl border-2 border-dashed border-slate-200 bg-slate-50 p-6 text-center"><Icon name="upload" className="mx-auto mb-3 h-8 w-8 text-emerald-700" /><p className="font-bold">Upload artwork, photo, or logo</p><p className="text-sm text-slate-500">PNG, JPG, PDF, SVG. File upload needs backend connection for live use.</p></div>
                  <textarea required value={customForm.details} onChange={(e) => setCustomForm({ ...customForm, details: e.target.value })} placeholder="Describe the design, product quantity, colors, names, sizes, and special instructions..." className="min-h-32 rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" />
                  <Button type="submit" className="rounded-2xl bg-emerald-700 py-6 text-base hover:bg-slate-950">Submit Custom Request</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="tracking" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Shipment Tracking</p>
              <h2 className="mt-3 text-2xl font-black sm:text-4xl">Customers can track order progress.</h2>
              <p className="mt-4 text-slate-600">Add real carrier APIs later for UPS, USPS, FedEx, DHL, or local delivery tracking. For now, this shows the customer-facing tracking flow.</p>
            </div>
            <Card className="rounded-[2rem] border-0 shadow-xl">
              <CardContent className="p-6">
                <div className="flex flex-col gap-3 sm:flex-row"><input value={orderLookup} onChange={(e) => setOrderLookup(e.target.value)} placeholder="Enter order number e.g. PT-1046" className="flex-1 rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" /><Button className="rounded-2xl bg-slate-950">Track</Button></div>
                <div className="mt-6 rounded-3xl bg-slate-50 p-5"><div className="flex items-center justify-between gap-4"><div><p className="text-sm text-slate-500">Order</p><p className="text-xl font-black">{lookupResult.id}</p></div><span className="rounded-full bg-green-100 px-4 py-2 text-sm font-black text-green-700">{lookupResult.status}</span></div><div className="mt-6 grid gap-4 sm:grid-cols-3">{["Order Received", lookupResult.status, lookupResult.shipment].map((step, index) => <div key={step} className="rounded-2xl bg-white p-4 shadow-sm"><div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-700 text-sm font-black text-white">{index + 1}</div><p className="text-sm font-bold">{step}</p></div>)}</div></div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2"><div><p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">Everything Needed</p><h2 className="mt-3 text-2xl font-black sm:text-4xl">Built for a real sublimation business.</h2></div><div className="grid gap-4">{["Customer accounts and order history", "Custom design request form", "Cart and secure checkout layout", "Shipment tracking area", "Mobile-friendly navigation", "Private admin dashboard separated from customer view"].map((item) => <div key={item} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm"><Icon name="check" className="h-5 w-5 text-green-600" /><span className="font-semibold">{item}</span></div>)}</div></div>
        </section>
      </main>

      <footer className="bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4"><div className="md:col-span-2"><Logo dark /><p className="mt-5 max-w-md text-slate-300">PraiThan — Print The Story. Beautiful custom sublimation products for families, businesses, events, and everyday gifts.</p></div><div><p className="font-black">Shop</p><div className="mt-4 grid gap-2 text-sm text-slate-300"><a href="#shop">Products</a><a href="#custom">Custom Orders</a><a href="#tracking">Track Order</a></div></div><div><p className="font-black">Business</p><div className="mt-4 grid gap-2 text-sm text-slate-300"><span>orders@praithan.com</span><span>Mesquite, Texas</span><button onClick={showAdminLogin} className="mt-1 text-left text-emerald-300 hover:text-white">Owner/Admin Login</button></div></div></div>
      </footer>
    </div>
  );
}

function AdminDashboard({ leaveAdmin }) {
  const [activeTab, setActiveTab] = useState("orders");
  const [productDraft, setProductDraft] = useState({ name: "", category: "Shirts", price: "", description: "" });
  const nav = [
    { id: "orders", label: "Orders", icon: "box" },
    { id: "custom", label: "Custom Requests", icon: "upload" },
    { id: "products", label: "Products", icon: "settings" },
    { id: "payments", label: "Payments", icon: "card" },
    { id: "shipping", label: "Shipping", icon: "truck" },
  ];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-950">
      <header className="sticky top-0 z-40 border-b bg-slate-950 text-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"><Logo dark /><div className="flex items-center gap-3"><span className="hidden rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100 md:inline-flex"><Icon name="lock" className="mr-2 h-4 w-4" /> Private Admin Area</span><Button variant="outline" className="rounded-2xl border-white/20 bg-white/10 text-white hover:bg-white/20" onClick={leaveAdmin}>View Customer Site</Button></div></div></header>
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="rounded-[2rem] bg-white p-4 shadow-sm lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]"><div className="rounded-3xl bg-gradient-to-br from-emerald-700 to-slate-950 p-5 text-white"><p className="text-sm text-emerald-100">Welcome back</p><p className="mt-1 text-2xl font-black">Store Owner</p><p className="mt-2 text-sm text-slate-200">Manage PraiThan products, orders, quotes, and shipment updates.</p></div><nav className="mt-4 grid gap-2">{nav.map((item) => <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-black transition ${activeTab === item.id ? "bg-slate-950 text-white" : "hover:bg-slate-100"}`}><Icon name={item.icon} className="h-5 w-5" /> {item.label}</button>)}</nav></aside>
        <main>
          <div className="mb-6 grid gap-4 md:grid-cols-4">{[{ label: "Revenue", value: "$8,420", icon: "chart" }, { label: "Open Orders", value: "18", icon: "box" }, { label: "Custom Quotes", value: "7", icon: "upload" }, { label: "Ship Today", value: "4", icon: "truck" }].map((metric) => <Card key={metric.label} className="rounded-3xl border-0 shadow-sm"><CardContent className="p-5"><div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Icon name={metric.icon} /></div><p className="text-sm font-bold text-slate-500">{metric.label}</p><p className="mt-1 text-3xl font-black">{metric.value}</p></CardContent></Card>)}</div>
          {activeTab === "orders" && <Card className="rounded-[2rem] border-0 shadow-sm"><CardContent className="p-6"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-2xl font-black">Order Management</h2><p className="text-sm text-slate-500">View orders, update production status, and add tracking numbers.</p></div><Button className="rounded-2xl bg-slate-950">Export Orders</Button></div><div className="overflow-hidden rounded-3xl border"><div className="grid grid-cols-7 gap-4 bg-slate-950 p-4 text-sm font-black text-emerald-100"><span>Order</span><span>Date</span><span>Customer</span><span className="col-span-2">Product</span><span>Status</span><span>Shipment</span></div>{demoOrders.map((order) => <div key={order.id} className="grid grid-cols-7 gap-4 border-b bg-white p-4 text-sm"><strong>{order.id}</strong><span>{order.date}</span><span>{order.customer}</span><span className="col-span-2">{order.product}</span><span>{order.status}</span><span>{order.shipment}</span></div>)}</div></CardContent></Card>}
          {activeTab === "custom" && <Card className="rounded-[2rem] border-0 shadow-sm"><CardContent className="p-6"><h2 className="text-2xl font-black">Custom Order Requests</h2><p className="mt-1 text-sm text-slate-500">Review customer-submitted designs, deadlines, notes, and quote requests.</p><div className="mt-6 grid gap-4">{customRequests.map((request) => <div key={request.id} className="grid gap-4 rounded-3xl border bg-white p-5 md:grid-cols-6 md:items-center"><strong>{request.id}</strong><span className="md:col-span-2">{request.name}</span><span>{request.customer}</span><span>{request.due}</span><Button className="rounded-2xl bg-emerald-700">{request.status}</Button></div>)}</div></CardContent></Card>}
          {activeTab === "products" && <div className="grid gap-6 lg:grid-cols-2"><Card className="rounded-[2rem] border-0 shadow-sm"><CardContent className="p-6"><h2 className="text-2xl font-black">Add Product</h2><p className="mt-1 text-sm text-slate-500">Owner-only form for adding shirts, mugs, caps, utensils, and bundles.</p><div className="mt-6 grid gap-4"><input value={productDraft.name} onChange={(e) => setProductDraft({ ...productDraft, name: e.target.value })} placeholder="Product name" className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" /><div className="grid gap-4 sm:grid-cols-2"><select value={productDraft.category} onChange={(e) => setProductDraft({ ...productDraft, category: e.target.value })} className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100">{categories.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}</select><input value={productDraft.price} onChange={(e) => setProductDraft({ ...productDraft, price: e.target.value })} placeholder="Price" className="rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" /></div><div className="rounded-3xl border-2 border-dashed bg-slate-50 p-8 text-center"><Icon name="upload" className="mx-auto mb-3 h-8 w-8 text-emerald-700" /><p className="font-black">Upload product image or mockup</p></div><textarea value={productDraft.description} onChange={(e) => setProductDraft({ ...productDraft, description: e.target.value })} placeholder="Description" className="min-h-28 rounded-2xl border px-4 py-3 outline-none focus:ring-4 focus:ring-emerald-100" /><Button className="rounded-2xl bg-slate-950 py-6">Publish Product</Button></div></CardContent></Card><Card className="rounded-[2rem] border-0 shadow-sm"><CardContent className="p-6"><h2 className="text-2xl font-black">Current Catalog</h2><div className="mt-6 grid max-h-[560px] gap-3 overflow-y-auto pr-2">{products.map((product) => <div key={product.id} className="flex items-center justify-between rounded-2xl border bg-white p-3"><div><p className="font-black">{product.name}</p><p className="text-sm text-slate-500">{product.category} • {formatMoney(product.price)}</p></div><Button variant="outline" className="rounded-xl">Edit</Button></div>)}</div></CardContent></Card></div>}
          {activeTab === "payments" && <Card className="rounded-[2rem] border-0 shadow-sm"><CardContent className="p-6"><h2 className="text-2xl font-black">Payments & Sales</h2><p className="mt-1 text-sm text-slate-500">Connect Stripe, PayPal, Apple Pay, or card processing for live checkout.</p><div className="mt-6 grid gap-4 md:grid-cols-3">{["Stripe Ready", "PayPal Ready", "Refunds / Receipts"].map((item) => <div key={item} className="rounded-3xl bg-slate-50 p-6"><Icon name="card" className="mb-4 h-8 w-8 text-emerald-700" /><h3 className="font-black">{item}</h3><p className="mt-2 text-sm text-slate-500">Backend integration required for live processing.</p></div>)}</div></CardContent></Card>}
          {activeTab === "shipping" && <Card className="rounded-[2rem] border-0 shadow-sm"><CardContent className="p-6"><h2 className="text-2xl font-black">Shipping Control Center</h2><p className="mt-1 text-sm text-slate-500">Add tracking numbers, carriers, delivery status, and customer notifications.</p><div className="mt-6 grid gap-4">{demoOrders.map((order) => <div key={order.id} className="grid gap-3 rounded-3xl border bg-white p-4 md:grid-cols-5 md:items-center"><strong>{order.id}</strong><span className="md:col-span-2">{order.product}</span><input defaultValue={order.shipment} className="rounded-2xl border px-4 py-2" /><Button className="rounded-2xl bg-emerald-700">Update</Button></div>)}</div></CardContent></Card>}
        </main>
      </div>
    </div>
  );
}

function CartDrawer({ cart, setCart, drawer, setDrawer, showDrawer, setShowDrawer }) {
  const { subtotal, shipping, total } = calculateCartTotals(cart);
  const updateQty = (id, change) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item));
  const removeItem = (id) => setCart((current) => current.filter((item) => item.id !== id));

  return (
    <AnimatePresence>
      {showDrawer && (
        <div className="fixed inset-0 z-[100] bg-slate-950/50 p-4 backdrop-blur-sm" onClick={() => setShowDrawer(false)}>
          <motion.aside initial={{ x: 460 }} animate={{ x: 0 }} exit={{ x: 460 }} transition={{ type: "spring", damping: 28 }} className="ml-auto flex h-full max-w-md flex-col rounded-[2rem] bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b p-5"><h3 className="text-xl font-black">{drawer === "cart" ? "Shopping Cart" : drawer === "customSuccess" ? "Request Received" : drawer === "adminLogin" ? "Owner/Admin Login" : "Customer Account"}</h3><button className="rounded-xl p-2 hover:bg-slate-100" onClick={() => setShowDrawer(false)}><Icon name="x" /></button></div>
            <div className="flex-1 overflow-y-auto p-5">
              {drawer === "cart" && <div>{cart.length === 0 ? <div className="py-20 text-center text-slate-500"><Icon name="cart" className="mx-auto mb-4 h-12 w-12" /><p>Your cart is empty.</p></div> : cart.map((item) => <div key={item.id} className="mb-4 rounded-3xl border p-3"><div className="flex gap-3"><div className="w-24"><ProductArt type={item.image} /></div><div className="flex-1"><p className="font-black">{item.name}</p><p className="text-sm text-slate-500">{item.selectedColor} • {item.selectedSize}</p><p className="mt-1 font-bold">{formatMoney(item.price)}</p><div className="mt-3 flex items-center justify-between"><div className="flex items-center gap-2"><button className="rounded-lg border p-1" onClick={() => updateQty(item.id, -1)}><Icon name="minus" className="h-4 w-4" /></button><span className="font-bold">{item.quantity}</span><button className="rounded-lg border p-1" onClick={() => updateQty(item.id, 1)}><Icon name="plus" className="h-4 w-4" /></button></div><button onClick={() => removeItem(item.id)} className="text-slate-400 hover:text-red-600"><Icon name="trash" /></button></div></div></div></div>)}</div>}
              {drawer === "customSuccess" && <div className="rounded-3xl bg-green-50 p-6 text-center"><Icon name="check" className="mx-auto mb-4 h-12 w-12 text-green-600" /><h4 className="text-xl font-black">Custom request submitted</h4><p className="mt-3 text-slate-600">A real site would save this request, notify you by email, and show it in your private admin dashboard for pricing and follow-up.</p></div>}
              {drawer === "account" && <div className="grid gap-4"><div className="rounded-3xl bg-slate-50 p-5"><h4 className="font-black">Customer portal</h4><p className="mt-2 text-sm text-slate-600">Customers can view order history, saved addresses, uploaded designs, and shipment updates.</p></div><Button className="rounded-2xl bg-emerald-700">Sign In / Create Account</Button></div>}
              {drawer === "adminLogin" && <div className="grid gap-4"><div className="rounded-3xl bg-emerald-50 p-5"><Icon name="lock" className="mb-3 h-8 w-8 text-emerald-700" /><h4 className="font-black">Protected owner area</h4><p className="mt-2 text-sm text-slate-600">The live version should require a secure password, two-factor authentication, and role-based access.</p></div><input placeholder="Admin email" className="rounded-2xl border px-4 py-3" /><input placeholder="Password" type="password" className="rounded-2xl border px-4 py-3" /><Button className="rounded-2xl bg-slate-950" onClick={() => setDrawer("account")}>Login Demo</Button></div>}
            </div>
            {drawer === "cart" && <div className="border-t p-5"><div className="grid gap-2 text-sm"><div className="flex justify-between"><span>Subtotal</span><strong>{formatMoney(subtotal)}</strong></div><div className="flex justify-between"><span>Shipping</span><strong>{shipping === 0 ? "Free" : formatMoney(shipping)}</strong></div><div className="flex justify-between text-lg"><span>Total</span><strong>{formatMoney(total)}</strong></div></div><Button disabled={cart.length === 0} className="mt-4 w-full rounded-2xl bg-slate-950 py-6 text-base">Proceed to Secure Checkout</Button><p className="mt-3 text-center text-xs text-slate-500">Live payment requires Stripe, PayPal, or another payment processor.</p></div>}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function PraiThanSublimationStore() {
  const [view, setView] = useState("customer");
  const [cart, setCart] = useState([]);
  const [drawer, setDrawer] = useState("cart");
  const [showDrawer, setShowDrawer] = useState(false);
  const openDrawer = (name) => { setDrawer(name); setShowDrawer(true); };

  return (
    <>
      {view === "customer" ? <Storefront cart={cart} setCart={setCart} openDrawer={openDrawer} showAdminLogin={() => openDrawer("adminLogin")} /> : <AdminDashboard leaveAdmin={() => setView("customer")} />}
      {view === "customer" && <button onClick={() => setView("admin")} className="fixed bottom-5 left-5 z-40 hidden rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white shadow-2xl transition hover:bg-emerald-700 md:inline-flex"><Icon name="lock" className="mr-2 h-4 w-4" /> Preview Admin Dashboard</button>}
      <CartDrawer cart={cart} setCart={setCart} drawer={drawer} setDrawer={setDrawer} showDrawer={showDrawer} setShowDrawer={setShowDrawer} />
    </>
  );
}
