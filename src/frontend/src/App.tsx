import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Gamepad2,
  Instagram,
  Layers,
  Mail,
  Menu,
  MessageSquare,
  Star,
  Sword,
  Trophy,
  User,
  X,
  Youtube,
  Zap,
} from "lucide-react";

// ── Discord icon (SVG) ───────────────────────────────────────────────────────
function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.015.043.032.054a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}
import { AnimatePresence, motion } from "motion/react";
import { type FormEvent, useRef, useState } from "react";
import { toast } from "sonner";
import { useGetPrices, useSubmitForm } from "./hooks/useQueries";

// ── constants ──────────────────────────────────────────────────────────────
const INR_TO_USD = 84;

function inrToUsd(inr: number): string {
  return (inr / INR_TO_USD).toFixed(2);
}

// ── Navbar ─────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home", ocid: "nav.home.link" },
    { label: "Services", href: "#services", ocid: "nav.services.link" },
    { label: "Pricing", href: "#pricing", ocid: "nav.pricing.link" },
    { label: "Contact", href: "#contact", ocid: "nav.contact.link" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 backdrop-blur-md bg-background/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 group"
          aria-label="Minecraft Skills Hub — Home"
        >
          <span className="w-8 h-8 rounded bg-primary/20 border border-primary/40 flex items-center justify-center animate-portal-pulse">
            <Sword className="w-4 h-4 text-primary" />
          </span>
          <span className="font-display font-extrabold text-base sm:text-lg tracking-tight">
            <span className="nether-glow text-primary">Minecraft</span>
            <span className="text-foreground"> Skills Hub</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item.ocid}
              href={item.href}
              data-ocid={item.ocid}
              className="px-4 py-2 rounded font-body text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 px-4 py-2 rounded font-body text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-nether"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-md"
          >
            <nav className="flex flex-col px-4 py-3 gap-1">
              {navItems.map((item) => (
                <a
                  key={item.ocid}
                  href={item.href}
                  data-ocid={item.ocid}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded font-body text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-all"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-1 px-3 py-2.5 rounded font-body text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all text-center w-full"
              >
                Book Now
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Pre-computed static particle positions to avoid array-index key issues
const PARTICLE_POSITIONS = Array.from({ length: 12 }, (_, i) => ({
  left: `${8 + ((i * 8) % 90)}%`,
  top: `${10 + ((i * 17) % 80)}%`,
  duration: 3 + (i % 4),
  delay: i * 0.3,
}));

// ── Hero ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/minecraft-hero.dim_800x400.jpg"
          alt="Minecraft nether portal"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/80" />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {PARTICLE_POSITIONS.map(({ left, top, duration, delay }, i) => (
          <motion.div
            // biome-ignore lint/suspicious/noArrayIndexKey: static decorative particles
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/60"
            style={{ left, top }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration,
              delay,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="max-w-3xl">
          {/* Tier badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary/15 border border-primary/30 font-mono text-xs font-bold text-primary tracking-widest uppercase nether-glow">
              <Trophy className="w-3.5 h-3.5" />
              HT4 Tier · NetherPot PvP
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6"
          >
            Master{" "}
            <span className="nether-glow text-primary">NetherPot PvP</span>
            <br />
            <span className="text-foreground/90">with an </span>
            <span className="grass-glow text-accent">HT4 Tier</span>
            <br />
            <span className="text-foreground/90">Player</span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl"
          >
            Learn competitive Minecraft PvP from a top-tier player. Also
            offering YouTube thumbnail creation for small creators at prices
            that won't break the bank.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact">
              <Button
                data-ocid="hero.coaching.primary_button"
                size="lg"
                className="w-full sm:w-auto font-body font-semibold px-8 py-3 bg-primary hover:bg-primary/90 shadow-nether transition-all duration-200 hover:scale-105"
              >
                <Sword className="w-4 h-4 mr-2" />
                Book a Session
              </Button>
            </a>
            <a href="#contact">
              <Button
                data-ocid="hero.thumbnail.secondary_button"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto font-body font-semibold px-8 py-3 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 transition-all duration-200 hover:scale-105"
              >
                <Youtube className="w-4 h-4 mr-2" />
                Get a Thumbnail
              </Button>
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 flex flex-wrap gap-8"
          >
            {[
              { icon: Trophy, label: "HT4 Tier", sub: "NetherPot PvP" },
              { icon: Star, label: "Low Prices", sub: "Starting ₹99" },
              { icon: Zap, label: "Fast Delivery", sub: "24hr Turnaround" },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-muted/60 border border-border flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-foreground">
                    {label}
                  </div>
                  <div className="font-body text-xs text-muted-foreground">
                    {sub}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── About ───────────────────────────────────────────────────────────────────
function About() {
  const skills = [
    {
      icon: Sword,
      label: "NetherPot PvP",
      desc: "Master the nether pot meta",
      color: "primary",
    },
    {
      icon: Trophy,
      label: "HT4 Tier",
      desc: "Elite competitive ranking",
      color: "accent",
    },
    {
      icon: Gamepad2,
      label: "Combo & Movement",
      desc: "Advanced technique coaching",
      color: "primary",
    },
    {
      icon: Zap,
      label: "Game Sense",
      desc: "Strategic decision making",
      color: "accent",
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase mb-4 block nether-glow">
              — About Me
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight mb-6 text-foreground">
              A Player Who{" "}
              <span className="nether-glow text-primary">Lives</span> in the
              Nether
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
              I'm a competitive Minecraft player specializing in{" "}
              <strong className="text-foreground">NetherPot PvP</strong> at the{" "}
              <strong className="text-primary">HT4 tier</strong> — one of the
              most skilled brackets in the game. I've spent hundreds of hours
              mastering movement, combos, and game sense in the NetherPot meta.
            </p>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-8">
              I help beginners and intermediate players level up their skills
              with personalized 1-on-1 sessions. On the creative side, I design
              eye-catching YouTube thumbnails for small creators who want to
              grow without breaking the bank.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                "NetherPot",
                "HT4 Tier",
                "1v1 Coaching",
                "Thumbnails",
                "YouTube",
              ].map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="font-mono text-xs border-border text-muted-foreground hover:border-primary/50 hover:text-primary transition-colors"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </motion.div>

          {/* Skills grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {skills.map(({ icon: Icon, label, desc, color }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`p-5 rounded bg-card border transition-all duration-200 cursor-default ${
                  color === "primary" ? "card-nether" : "card-grass"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded mb-3 flex items-center justify-center ${
                    color === "primary"
                      ? "bg-primary/15 text-primary"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="font-display font-bold text-sm text-foreground mb-1">
                  {label}
                </div>
                <div className="font-body text-xs text-muted-foreground">
                  {desc}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Services ────────────────────────────────────────────────────────────────
function Services() {
  const services = [
    {
      id: "services.coaching.card",
      icon: Sword,
      color: "primary",
      title: "1-on-1 Minecraft Coaching",
      desc: "Learn NetherPot PvP strategies, movement, combos, and game sense from an HT4 tier player. Every session is tailored to your current level.",
      features: [
        "Personalized sessions",
        "NetherPot PvP focus",
        "Movement & combos",
        "Strategy & game sense",
        "VOD review available",
        "Discord support",
      ],
    },
    {
      id: "services.thumbnail.card",
      icon: Youtube,
      color: "accent",
      title: "YouTube Thumbnail Design",
      desc: "Eye-catching, professional thumbnails for small YouTubers at a price that won't break the bank. Stand out in search results and boost click-through rate.",
      features: [
        "Custom designs",
        "Fast delivery",
        "1 revision included",
        "Gaming/Minecraft style",
        "High-res export",
        "Commercial rights",
      ],
    },
  ];

  return (
    <section id="services" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase mb-4 block nether-glow">
            — What I Offer
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground mb-4">
            Services Built for{" "}
            <span className="nether-glow text-primary">Gamers</span> &amp;{" "}
            <span className="grass-glow text-accent">Creators</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Whether you want to level up your PvP game or grow your YouTube
            channel — I've got you covered.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {services.map(
            ({ id, icon: Icon, color, title, desc, features }, idx) => (
              <motion.div
                key={id}
                data-ocid={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`relative flex flex-col p-8 rounded-lg bg-card transition-all duration-300 hover:shadow-card-hover ${
                  color === "primary" ? "card-nether" : "card-grass"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-lg mb-5 flex items-center justify-center ${
                    color === "primary"
                      ? "bg-primary/15 text-primary"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-3">
                  {title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
                  {desc}
                </p>

                <ul className="space-y-2.5 mt-auto">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 flex-shrink-0 ${
                          color === "primary" ? "text-primary" : "text-accent"
                        }`}
                      />
                      <span className="font-body text-sm text-foreground/80">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded font-body font-semibold text-sm transition-all duration-200 hover:scale-105 ${
                    color === "primary"
                      ? "bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30"
                      : "bg-accent/20 text-accent hover:bg-accent/30 border border-accent/30"
                  }`}
                >
                  Get Started
                  <ChevronRight className="w-4 h-4" />
                </a>
              </motion.div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

// ── Pricing ─────────────────────────────────────────────────────────────────
function Pricing() {
  const { data: prices, isLoading } = useGetPrices();

  const coachingINR = prices ? Number(prices[0]) : 199;
  const thumbnailINR = prices ? Number(prices[1]) : 99;

  const plans = [
    {
      id: "pricing.coaching.card",
      btnOcid: "pricing.coaching.primary_button",
      icon: Sword,
      color: "primary",
      name: "Coaching Session",
      inrPrice: coachingINR,
      unit: "per session",
      highlight: "Most Popular",
      features: [
        "1 hour session",
        "NetherPot PvP training",
        "Personalized feedback",
        "Recording provided",
        "Discord follow-up",
      ],
    },
    {
      id: "pricing.thumbnail.card",
      btnOcid: "pricing.thumbnail.primary_button",
      icon: Youtube,
      color: "accent",
      name: "YouTube Thumbnail",
      inrPrice: thumbnailINR,
      unit: "per thumbnail",
      highlight: "Best Value",
      features: [
        "Custom design",
        "1 revision included",
        "Delivered in 24hrs",
        "High-res export (PNG)",
        "Commercial rights",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase mb-4 block nether-glow">
            — Pricing
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground mb-4">
            Affordable <span className="nether-glow text-primary">Pricing</span>
          </h2>
          <p className="font-body text-muted-foreground max-w-md mx-auto">
            Quality services at prices that work for everyone — especially small
            creators and new players.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map(
            (
              {
                id,
                btnOcid,
                icon: Icon,
                color,
                name,
                inrPrice,
                unit,
                highlight,
                features,
              },
              idx,
            ) => (
              <motion.div
                key={id}
                data-ocid={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`relative flex flex-col p-8 rounded-lg bg-card transition-all duration-300 hover:shadow-card-hover ${
                  color === "primary" ? "card-nether" : "card-grass"
                }`}
              >
                {/* Highlight badge */}
                <div className="absolute -top-3 left-6">
                  <span
                    className={`px-3 py-1 rounded font-mono text-xs font-bold tracking-widest ${
                      color === "primary"
                        ? "bg-primary text-primary-foreground"
                        : "bg-accent text-accent-foreground"
                    }`}
                  >
                    {highlight}
                  </span>
                </div>

                {/* Icon */}
                <div
                  className={`w-11 h-11 rounded-lg mb-5 mt-2 flex items-center justify-center ${
                    color === "primary"
                      ? "bg-primary/15 text-primary"
                      : "bg-accent/15 text-accent"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="font-display font-bold text-base text-foreground mb-4">
                  {name}
                </div>

                {/* Price */}
                {isLoading ? (
                  <div className="h-14 flex items-center">
                    <div className="animate-pulse bg-muted rounded h-9 w-32" />
                  </div>
                ) : (
                  <div className="mb-6">
                    <div className="flex items-end gap-2">
                      <span
                        className={`font-display font-extrabold text-4xl ${
                          color === "primary"
                            ? "text-primary nether-glow"
                            : "text-accent grass-glow"
                        }`}
                      >
                        ₹{inrPrice}
                      </span>
                      <span className="font-body text-sm text-muted-foreground pb-1.5">
                        {unit}
                      </span>
                    </div>
                    <div className="font-mono text-xs text-muted-foreground mt-1">
                      (~${inrToUsd(inrPrice)}/{unit.split(" ").pop()})
                    </div>
                  </div>
                )}

                {/* Features */}
                <ul className="space-y-2.5 mb-8">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <CheckCircle2
                        className={`w-4 h-4 flex-shrink-0 ${
                          color === "primary" ? "text-primary" : "text-accent"
                        }`}
                      />
                      <span className="font-body text-sm text-foreground/80">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="mt-auto">
                  <Button
                    data-ocid={btnOcid}
                    className={`w-full font-body font-semibold transition-all duration-200 hover:scale-[1.02] ${
                      color === "primary"
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-nether"
                        : "bg-accent hover:bg-accent/90 text-accent-foreground shadow-grass"
                    }`}
                  >
                    {color === "primary" ? "Book Now" : "Order Now"}
                  </Button>
                </a>
              </motion.div>
            ),
          )}
        </div>

        {/* Exchange rate note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center font-mono text-xs text-muted-foreground mt-8"
        >
          Prices in INR. USD equivalent at ~₹84/$ exchange rate.
        </motion.p>
      </div>
    </section>
  );
}

// ── Contact Form ────────────────────────────────────────────────────────────
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const { mutate: submitForm, isPending, isError, reset } = useSubmitForm();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !service || !message.trim()) return;

    submitForm(
      {
        name: name.trim(),
        email: email.trim(),
        serviceType: service,
        message: message.trim(),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          toast.success("Message sent! I'll get back to you soon 🎮");
        },
        onError: () => {
          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setService("");
    setMessage("");
    setSubmitted(false);
    reset();
  };

  return (
    <section id="contact" className="py-24 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/8 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono text-xs font-bold text-primary tracking-widest uppercase mb-4 block nether-glow">
              — Get In Touch
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-foreground mb-6 leading-tight">
              Ready to{" "}
              <span className="nether-glow text-primary">Level Up</span>?
            </h2>
            <p className="font-body text-base text-muted-foreground leading-relaxed mb-10">
              Reach out to book a coaching session or order a thumbnail. Contact
              me on Discord, Instagram, or YouTube — I respond within 24 hours.
            </p>

            <div className="space-y-5">
              {[
                {
                  icon: Sword,
                  title: "Minecraft Coaching",
                  desc: "1-hour sessions, personalized for your level",
                  color: "primary",
                },
                {
                  icon: Youtube,
                  title: "YouTube Thumbnails",
                  desc: "Custom designs delivered in 24 hours",
                  color: "accent",
                },
                {
                  icon: Mail,
                  title: "Quick Response",
                  desc: "Reply within 24 hours, usually faster",
                  color: "primary",
                },
              ].map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className={`w-9 h-9 rounded flex-shrink-0 flex items-center justify-center mt-0.5 ${
                      color === "primary"
                        ? "bg-primary/15 text-primary"
                        : "bg-accent/15 text-accent"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-foreground mb-0.5">
                      {title}
                    </div>
                    <div className="font-body text-sm text-muted-foreground">
                      {desc}
                    </div>
                  </div>
                </div>
              ))}

              {/* Discord contact */}
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded flex-shrink-0 flex items-center justify-center mt-0.5 bg-[#5865F2]/15 text-[#5865F2]">
                  <DiscordIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-foreground mb-0.5">
                    Discord
                  </div>
                  <a
                    data-ocid="contact.discord.link"
                    href="https://discord.com/users/vox_hardik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-[#5865F2] hover:text-[#5865F2]/80 transition-colors"
                  >
                    vox_hardik
                  </a>
                </div>
              </div>

              {/* YouTube contact */}
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded flex-shrink-0 flex items-center justify-center mt-0.5 bg-[#FF0000]/15 text-[#FF0000]">
                  <Youtube className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-foreground mb-0.5">
                    YouTube
                  </div>
                  <a
                    data-ocid="contact.youtube.link"
                    href="https://youtube.com/@voxhardik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-[#FF0000] hover:text-[#FF0000]/80 transition-colors"
                  >
                    @voxhardik
                  </a>
                </div>
              </div>

              {/* Instagram contact */}
              <div className="flex items-start gap-4">
                <div className="w-9 h-9 rounded flex-shrink-0 flex items-center justify-center mt-0.5 bg-[#E1306C]/15 text-[#E1306C]">
                  <Instagram className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-foreground mb-0.5">
                    Instagram
                  </div>
                  <a
                    data-ocid="contact.instagram.link"
                    href="https://instagram.com/voxhardik"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm text-[#E1306C] hover:text-[#E1306C]/80 transition-colors"
                  >
                    voxhardik
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-8 rounded-lg bg-card card-nether"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                /* Success state */
                <motion.div
                  key="success"
                  data-ocid="contact.success_state"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="flex flex-col items-center text-center py-10"
                >
                  <div className="w-16 h-16 rounded-full bg-secondary/20 border border-secondary/40 flex items-center justify-center mb-5 animate-float">
                    <CheckCircle2 className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">
                    Message Sent!
                  </h3>
                  <p className="font-body text-sm text-muted-foreground mb-8 max-w-xs">
                    Thanks for reaching out! I'll get back to you within 24
                    hours. Get ready to level up! 🎮
                  </p>
                  <Button
                    onClick={handleReset}
                    variant="outline"
                    className="font-body font-semibold border-border hover:border-primary/40 hover:text-primary"
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                /* Form */
                <motion.form
                  key="form"
                  ref={formRef}
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div>
                    <Label
                      htmlFor="contact-name"
                      className="font-body text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"
                    >
                      <User className="w-3.5 h-3.5 text-muted-foreground" />
                      Your Name
                    </Label>
                    <Input
                      id="contact-name"
                      data-ocid="contact.name.input"
                      type="text"
                      placeholder="e.g. Steve Creeper"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="font-body bg-input border-border focus:border-primary/60 focus:ring-primary/30"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-email"
                      className="font-body text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-muted-foreground" />
                      Email Address
                    </Label>
                    <Input
                      id="contact-email"
                      data-ocid="contact.email.input"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="font-body bg-input border-border focus:border-primary/60 focus:ring-primary/30"
                    />
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-service"
                      className="font-body text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"
                    >
                      <Layers className="w-3.5 h-3.5 text-muted-foreground" />
                      Service
                    </Label>
                    <Select value={service} onValueChange={setService} required>
                      <SelectTrigger
                        data-ocid="contact.service.select"
                        id="contact-service"
                        className="font-body bg-input border-border focus:border-primary/60 w-full"
                      >
                        <SelectValue placeholder="Select a service..." />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem
                          value="Minecraft Coaching"
                          className="font-body"
                        >
                          🗡️ Minecraft Coaching
                        </SelectItem>
                        <SelectItem
                          value="YouTube Thumbnail"
                          className="font-body"
                        >
                          🎥 YouTube Thumbnail
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label
                      htmlFor="contact-message"
                      className="font-body text-sm font-medium text-foreground mb-1.5 flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
                      Message
                    </Label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.message.textarea"
                      placeholder="Tell me about your goals, current skill level, or what kind of thumbnail you need..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={4}
                      className="font-body bg-input border-border focus:border-primary/60 focus:ring-primary/30 resize-none"
                    />
                  </div>

                  {/* Error state */}
                  <AnimatePresence>
                    {isError && (
                      <motion.div
                        data-ocid="contact.error_state"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2.5 px-4 py-3 rounded bg-destructive/10 border border-destructive/30"
                      >
                        <AlertCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                        <span className="font-body text-sm text-destructive">
                          Something went wrong. Please try again.
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    data-ocid="contact.submit_button"
                    type="submit"
                    disabled={
                      isPending || !name || !email || !service || !message
                    }
                    className="w-full font-body font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-nether transition-all duration-200 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isPending ? (
                      <>
                        <span className="w-4 h-4 mr-2 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin inline-block" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Footer ──────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 py-12 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded bg-primary/20 border border-primary/40 flex items-center justify-center">
              <Sword className="w-3.5 h-3.5 text-primary" />
            </span>
            <span className="font-display font-extrabold text-sm tracking-tight">
              <span className="text-primary">Minecraft</span>{" "}
              <span className="text-foreground">Skills Hub</span>
            </span>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <a
              data-ocid="footer.discord.link"
              href="https://discord.com/users/vox_hardik"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-[#5865F2] hover:text-[#5865F2]/80 transition-colors"
            >
              <DiscordIcon className="w-3.5 h-3.5" />
              vox_hardik
            </a>
            <a
              data-ocid="footer.youtube.link"
              href="https://youtube.com/@voxhardik"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-[#FF0000] hover:text-[#FF0000]/80 transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
              @voxhardik
            </a>
            <a
              data-ocid="footer.instagram.link"
              href="https://instagram.com/voxhardik"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-xs text-[#E1306C] hover:text-[#E1306C]/80 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              voxhardik
            </a>
          </div>

          {/* Tagline */}
          <p className="font-body text-xs text-muted-foreground text-center">
            HT4 Tier NetherPot PvP coaching &amp; YouTube thumbnail design
          </p>

          {/* Copyright + caffeine.ai */}
          <p className="font-mono text-xs text-muted-foreground text-center md:text-right">
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster
        theme="dark"
        toastOptions={{
          classNames: {
            toast: "font-body bg-card border-border text-foreground",
          },
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
