import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import { ShoppingBag, Sparkles, Umbrella } from "lucide-react";
import "./styles.css";

const logo = "/kshathriyas-logo.png";

const products = [
  {
    name: "Classic Black Umbrella",
    description: "Elegant and strong for daily use.",
    image:
      "https://images.pexels.com/photos/16166765/pexels-photo-16166765.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    name: "Rainbow Umbrella",
    description: "Colorful design for bright rainy days.",
    image: "https://m.media-amazon.com/images/I/41wE0Qa+hrL.jpg",
  },
  {
    name: "WindShield Umbrella",
    description: "Built for heavy wind and storms.",
    image:
      "https://images.pexels.com/photos/5052681/pexels-photo-5052681.jpeg?auto=compress&cs=tinysrgb&w=900",
  },
  {
    name: "Blue Transparent Umbrella",
    description: "Simple premium look with modern style.",
    image:
      "https://images-cdn.ubuy.co.in/669c93a939a87c47b549182e-transparent-clear-umbrella-umbrella-blue.jpg",
  },
];

const navItems = ["Home", "Products", "About", "Contact"];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[linear-gradient(135deg,#fff7ed_0%,#e0f2fe_36%,#f8e7ff_68%,#fef3c7_100%)] text-slate-900">
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute left-[-7rem] top-20 h-72 w-72 rounded-full bg-cyan-200/45 blur-3xl" />
        <div className="absolute right-[-5rem] top-36 h-80 w-80 rounded-full bg-rose-200/45 blur-3xl" />
        <div className="absolute bottom-[-8rem] left-1/3 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />
      </div>

      <motion.nav
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="sticky top-0 z-30 border-b border-white/45 bg-white/35 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-5 md:px-8">
          <a href="#home" className="flex min-w-0 items-center gap-3">
            <img
              src={logo}
              alt="Kshathriyas logo"
              className="h-12 w-12 shrink-0 rounded-2xl border border-amber-200/70 object-cover shadow-lg shadow-slate-900/15 sm:h-14 sm:w-14"
            />
            <span>
              <span className="block text-base font-black tracking-wide sm:text-lg">
                Kshathriyas
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 sm:text-xs">
                Umbrellas
              </span>
            </span>
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-white/55 bg-white/35 p-1 shadow-sm backdrop-blur md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-white/75 hover:text-slate-950"
              >
                {item}
              </a>
            ))}
          </div>

          <a
            href="#products"
            className="shrink-0 rounded-full bg-slate-950 px-4 py-2.5 text-xs font-black text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-0.5 sm:px-5 sm:text-sm md:hidden"
          >
            Shop
          </a>
        </div>

        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-5 md:hidden">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="shrink-0 rounded-full border border-white/60 bg-white/45 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur"
            >
              {item}
            </a>
          ))}
        </div>
      </motion.nav>

      <section
        id="home"
        className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-8 sm:px-5 sm:pt-12 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:pb-24 md:pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="relative z-10"
        >
          <motion.img
            src={logo}
            alt="Kshathriyas Warriors of Honor logo"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="mb-5 h-36 w-full max-w-xs rounded-[1.5rem] border border-amber-100/70 object-cover object-center shadow-2xl shadow-amber-900/15 sm:h-44 sm:max-w-sm md:hidden"
          />

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/65 bg-white/45 px-4 py-2 text-xs font-bold text-slate-700 shadow-sm backdrop-blur sm:text-sm">
            <Sparkles size={16} className="text-amber-500" />
            Premium rainy-day style
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-[1.04] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            Kshathriyas Umbrellas
          </h1>

          <p className="mt-4 max-w-2xl text-lg font-semibold leading-7 text-slate-600 sm:mt-6 sm:text-xl sm:leading-8">
            Stylish protection for every season.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-7 py-4 font-bold text-white shadow-xl shadow-slate-900/20 transition hover:-translate-y-1 hover:bg-slate-800 sm:rounded-full"
            >
              <ShoppingBag size={19} />
              Shop Collection
            </a>
            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-2xl border border-white/70 bg-white/50 px-7 py-4 font-bold text-slate-800 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:bg-white/75 sm:rounded-full"
            >
              About Brand
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-sm md:max-w-md"
        >
          <motion.div
            animate={{ y: [0, -18, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative aspect-[0.92] overflow-hidden rounded-[1.75rem] border border-white/70 bg-white/35 p-5 shadow-2xl shadow-slate-900/15 backdrop-blur-xl sm:aspect-square sm:p-7"
          >
            <img
              src={logo}
              alt="Kshathriyas logo"
              className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-[1.35rem] object-cover object-center opacity-90 sm:inset-5 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]"
            />
            <div className="absolute inset-4 rounded-[1.35rem] bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent sm:inset-5" />
            <Umbrella
              className="absolute right-7 top-7 h-16 w-16 text-white drop-shadow-2xl sm:h-20 sm:w-20"
              strokeWidth={1.45}
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/40 bg-white/72 p-4 shadow-lg backdrop-blur sm:bottom-7 sm:left-7 sm:right-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500 sm:text-sm">
                Kshathriya
              </p>
              <p className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">
                Warrior-grade shade
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section
        id="products"
        className="relative mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan-700 sm:text-sm">
              Products
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl md:text-5xl">
              Umbrellas with personality
            </h2>
          </div>
          <p className="max-w-xl text-base font-medium leading-7 text-slate-600">
            A clean collection built for college presentations, everyday rain,
            and polished style.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <motion.article
              key={product.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.025 }}
              className="group overflow-hidden rounded-[1.5rem] border border-white/65 bg-white/45 shadow-xl shadow-slate-900/10 backdrop-blur-xl sm:rounded-3xl"
            >
              <div className="aspect-[16/11] overflow-hidden sm:aspect-[4/3]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-4 sm:p-5">
                <h3 className="text-lg font-black text-slate-950 sm:text-xl">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-600 sm:min-h-12">
                  {product.description}
                </p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-xl font-black text-slate-950 sm:text-2xl">
                    {"₹1000"}
                  </span>
                  <button className="rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:-translate-y-1 hover:bg-cyan-700">
                    Buy Now
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section
        id="about"
        className="relative mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="grid gap-4 rounded-[1.5rem] border border-white/65 bg-white/38 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-xl sm:gap-6 sm:rounded-[2rem] sm:p-6 md:grid-cols-3 md:p-8"
        >
          {[
            [
              "Modern",
              "Soft gradients, clean spacing, and a polished visual rhythm.",
            ],
            [
              "Durable",
              "Designed around protection, confidence, and daily comfort.",
            ],
            [
              "Elegant",
              "A mini project page that feels premium without becoming complicated.",
            ],
          ].map(([title, text]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/55 bg-white/40 p-5 sm:p-6"
            >
              <h3 className="text-xl font-black text-slate-950 sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 font-medium leading-7 text-slate-600">
                {text}
              </p>
            </div>
          ))}
        </motion.div>
      </section>

      <section
        id="contact"
        className="relative mx-auto max-w-7xl px-4 py-12 sm:px-5 sm:py-16 md:px-8"
      >
        <div className="rounded-[1.5rem] border border-white/65 bg-slate-950 p-6 text-center text-white shadow-2xl shadow-slate-900/20 sm:rounded-[2rem] sm:p-8 md:p-12">
          <h2 className="text-3xl font-black tracking-tight md:text-5xl">
            Ready for the rain?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Choose a Kshathriyas umbrella and step out with style, strength, and
            confidence.
          </p>
          <a
            href="#products"
            className="mt-7 inline-flex w-full items-center justify-center rounded-2xl bg-white px-7 py-4 font-black text-slate-950 transition hover:-translate-y-1 hover:bg-cyan-100 sm:w-auto sm:rounded-full"
          >
            View Products
          </a>
        </div>
      </section>

      <footer className="relative border-t border-white/50 bg-white/25 px-5 py-8 text-center font-semibold text-slate-600 backdrop-blur">
        © 2026 Kshathriyas Umbrellas
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
