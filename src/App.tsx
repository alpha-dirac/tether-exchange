import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  Coins,
  DatabaseZap,
  Fingerprint,
  Globe2,
  KeyRound,
  Layers3,
  LockKeyhole,
  Menu,
  Network,
  RadioTower,
  RefreshCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";

type Feature = {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
};

const ecosystem = ["Solana", "Phantom", "Jupiter", "USDT", "WalletConnect"];

const stats = [
  { value: "<400ms", label: "Solana finality", icon: Zap },
  { value: "0.01%", label: "Network-cost target", icon: Activity },
  { value: "24/7", label: "Escrow availability", icon: Clock3 },
  { value: "100%", label: "On-chain visibility", icon: ShieldCheck },
];

const features: Feature[] = [
  {
    icon: LockKeyhole,
    title: "Secure Escrow Protection",
    description: "Funds remain locked until both parties confirm the crypto asset transfer.",
  },
  {
    icon: DatabaseZap,
    title: "Instant Solana Settlement",
    description: "Ultra-fast transaction finality powered by Solana blockchain infrastructure.",
  },
  {
    icon: CircleDollarSign,
    title: "Stablecoin Payments",
    description: "Use USDT for predictable pricing and lower exposure to short-term volatility.",
  },
  {
    icon: Coins,
    title: "Low Transaction Fees",
    description: "Near-zero network costs compared with traditional blockchain settlement rails.",
  },
  {
    icon: Wallet,
    title: "Wallet Integration",
    description: "Connect Phantom and other Solana-compatible wallets in a few clicks.",
  },
  {
    icon: Fingerprint,
    title: "Fraud Reduction",
    description: "Escrow verification and transaction monitoring reduce counterparty risk.",
  },
];

const steps = [
  "Connect Wallet",
  "Deposit USDT",
  "Initiate Escrow Trade",
  "Release Funds After Confirmation",
];

const benefits = [
  "Faster than bank transfers",
  "Stable pricing using USDT",
  "Borderless crypto transactions",
  "Transparent on-chain escrow",
  "Global accessibility",
  "Reduced fraud risk",
  "Optimized for Solana scalability",
];

const security = [
  "Multi-layer escrow verification",
  "Smart contract security",
  "End-to-end encrypted transactions",
  "On-chain transparency",
  "Wallet signature authentication",
  "Anti-fraud monitoring",
];

const assets = [
  { symbol: "USDT", name: "Tether USD", color: "from-emerald-300 to-teal-500" },
  { symbol: "SOL", name: "Solana", color: "from-violet-300 to-emerald-300" },
  { symbol: "BONK", name: "Bonk", color: "from-orange-300 to-rose-400" },
  { symbol: "JUP", name: "Jupiter", color: "from-cyan-300 to-violet-400" },
  { symbol: "PYTH", name: "Pyth Network", color: "from-fuchsia-300 to-cyan-400" },
  { symbol: "USDC", name: "USD Coin", color: "from-blue-300 to-cyan-400" },
];

const faqs = [
  {
    question: "How does escrow protection work?",
    answer:
      "USDT is locked in an escrow contract while both parties complete the trade. Funds are released only after confirmation rules are satisfied.",
  },
  {
    question: "Is Tether-Exchange decentralized?",
    answer:
      "The platform is designed around Solana wallet signatures, transparent on-chain escrow, and user-controlled settlement flows.",
  },
  {
    question: "Which wallets are supported?",
    answer:
      "The experience is built for Phantom and other Solana-compatible wallets, with WalletConnect support planned for broader access.",
  },
  {
    question: "Are transactions instant?",
    answer:
      "Solana settlement is extremely fast, and the interface tracks every escrow state from deposit to release in real time.",
  },
  {
    question: "What are the trading fees?",
    answer:
      "The landing page positions Tether-Exchange around low network costs and transparent platform fees shown before trade confirmation.",
  },
  {
    question: "Is USDT required for all transactions?",
    answer:
      "USDT is the primary payment rail for stable pricing, while supported Solana ecosystem assets can be purchased through escrow trades.",
  },
  {
    question: "How secure is the platform?",
    answer:
      "Security is centered on wallet signatures, escrow verification, transaction monitoring, and transparent on-chain records.",
  },
];

function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#final-cta"
      className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-emerald-300 px-6 text-sm font-bold text-slate-950 shadow-[0_0_36px_rgba(52,211,153,0.35)] transition hover:bg-white"
    >
      {children}
      <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
    </a>
  );
}

function SecondaryButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#demo"
      className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm font-bold text-white backdrop-blur transition hover:border-emerald-200/50 hover:bg-white/10"
    >
      {children}
    </a>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-300 via-cyan-300 to-violet-400 text-sm font-black text-slate-950 shadow-[0_0_28px_rgba(45,212,191,0.35)]">
            TX
          </span>
          <span className="text-base font-bold text-white">Tether-Exchange</span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#security" className="transition hover:text-white">Security</a>
          <a href="#assets" className="transition hover:text-white">Assets</a>
          <a href="#faq" className="transition hover:text-white">FAQ</a>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <SecondaryButton>View Demo</SecondaryButton>
          <PrimaryButton>Launch Exchange</PrimaryButton>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white md:hidden" aria-label="Open menu">
          <Menu className="h-5 w-5" />
        </button>
      </nav>
    </header>
  );
}

function HeroVisual() {
  return (
    <div id="demo" className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-emerald-300/20 via-cyan-300/10 to-violet-400/20 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative overflow-hidden rounded-[1.5rem] border border-white/12 bg-slate-900/80 p-5 shadow-2xl backdrop-blur"
      >
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Escrow Trade</p>
            <h3 className="mt-1 text-xl font-bold text-white">USDT to SOL</h3>
          </div>
          <span className="rounded-full bg-emerald-300/10 px-3 py-1 text-xs font-bold text-emerald-200">Live</span>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm text-slate-400">Buyer Deposit</p>
            <p className="mt-2 text-3xl font-black text-white">2,500</p>
            <p className="text-sm font-semibold text-emerald-200">USDT locked</p>
          </div>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/10">
            <LockKeyhole className="h-7 w-7 text-emerald-200 escrow-pulse" />
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm text-slate-400">Seller Release</p>
            <p className="mt-2 text-3xl font-black text-white">18.42</p>
            <p className="text-sm font-semibold text-cyan-200">SOL pending</p>
          </div>
        </div>

        <div className="relative my-7 h-28 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70">
          <div className="node node-a" />
          <div className="node node-b" />
          <div className="node node-c" />
          <div className="node node-d" />
          <div className="flow-line flow-one" />
          <div className="flow-line flow-two" />
          <div className="flow-line flow-three" />
          <div className="absolute inset-x-6 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
        </div>

        <div className="space-y-3">
          {["Wallet signature verified", "Escrow contract funded", "Asset transfer awaiting confirmation"].map((item, index) => (
            <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
              <span className="flex items-center gap-3 text-sm text-slate-200">
                <CheckCircle2 className={index < 2 ? "h-5 w-5 text-emerald-300" : "h-5 w-5 text-cyan-300"} />
                {item}
              </span>
              <span className="text-xs font-semibold text-slate-500">{index < 2 ? "Done" : "Pending"}</span>
            </div>
          ))}
        </div>

        <div className="floating-card left-3 top-24">SOL +18.42</div>
        <div className="floating-card right-3 top-44 animation-delay-2">Fee $0.01</div>
      </motion.div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden px-5 py-20 sm:py-24 lg:px-8 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_18%,rgba(52,211,153,0.18),transparent_28%),radial-gradient(circle_at_78%_22%,rgba(168,85,247,0.16),transparent_28%),linear-gradient(180deg,#020617_0%,#07111f_55%,#020617_100%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-80 bg-grid opacity-40" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.92fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <SectionBadge>Solana escrow payments</SectionBadge>
          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Secure USDT Payments for Crypto Trading on Solana
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
            Buy crypto assets safely through escrow-protected peer-to-peer transactions powered by Solana speed and stablecoin reliability.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton>Get Started</PrimaryButton>
            <PrimaryButton>Launch Exchange</PrimaryButton>
            <SecondaryButton>View Demo</SecondaryButton>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
                <stat.icon className="mb-3 h-5 w-5 text-emerald-300" />
                <p className="text-2xl font-black text-white">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        <HeroVisual />
      </div>
    </section>
  );
}

function EcosystemSection() {
  return (
    <section className="border-y border-white/10 bg-white/[0.025] px-5 py-9 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Built around the Solana ecosystem</p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {ecosystem.map((name) => (
            <div key={name} className="rounded-full border border-white/10 bg-white/[0.035] px-5 py-3 text-center text-sm font-bold text-slate-400 grayscale transition hover:border-white/20 hover:text-white hover:grayscale-0">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionBadge>Core platform</SectionBadge>
          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">Institutional-grade P2P trading rails.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Tether-Exchange combines stablecoin payments, Solana throughput, and escrow logic into one clean buying experience.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <motion.article
              key={feature.title}
              whileHover={{ y: -6 }}
              className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-xl shadow-black/10 transition hover:border-emerald-200/30 hover:bg-white/[0.07]"
            >
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-300/20 to-cyan-300/10 text-emerald-200">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white">{feature.title}</h3>
              <p className="mt-3 leading-7 text-slate-400">{feature.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="bg-slate-900/40 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:items-center">
          <div>
            <SectionBadge>How it works</SectionBadge>
            <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">Four steps from wallet to confirmed escrow.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-400">
              A guided trade flow keeps both counterparties aligned while Solana handles fast finality in the background.
            </p>
          </div>
          <div className="relative grid gap-4">
            <div className="absolute left-7 top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-emerald-300 via-cyan-300 to-violet-400 md:block" />
            {steps.map((step, index) => (
              <div key={step} className="relative flex gap-5 rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <span className="z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-slate-950 text-lg font-black text-emerald-200 ring-1 ring-emerald-300/30">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold text-white">{step}</h3>
                  <p className="mt-2 text-slate-400">
                    {index === 0 && "Authenticate with a Solana wallet signature and open a secure trading session."}
                    {index === 1 && "Move USDT into the escrow flow with transparent confirmation details."}
                    {index === 2 && "Select the asset, counterparty, price, and release terms for the trade."}
                    {index === 3 && "Confirm completion, unlock escrow, and finalize settlement on-chain."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-5">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Transaction Analytics</p>
              <h3 className="mt-1 text-2xl font-black text-white">Settlement dashboard</h3>
            </div>
            <BarChart3 className="h-6 w-6 text-cyan-300" />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {["$8.4M", "18.2k", "99.98%"].map((value, index) => (
              <div key={value} className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{["Escrow volume", "Completed trades", "Uptime"][index]}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex h-52 items-end gap-3 rounded-2xl border border-white/10 bg-slate-950/55 p-5">
            {[42, 66, 51, 78, 62, 90, 74, 96, 82, 108].map((height, index) => (
              <span
                key={index}
                className="flex-1 rounded-t-xl bg-gradient-to-t from-emerald-400/35 via-cyan-300/65 to-white"
                style={{ height }}
              />
            ))}
          </div>
        </div>
        <div>
          <SectionBadge>Benefits</SectionBadge>
          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">Stablecoin trading without the old payment drag.</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-slate-200">
                <BadgeCheck className="h-5 w-5 shrink-0 text-emerald-300" />
                <span className="font-semibold">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SecuritySection() {
  return (
    <section id="security" className="relative overflow-hidden bg-slate-900/55 px-5 py-20 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_10%,rgba(45,212,191,0.16),transparent_34%)]" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <div>
          <SectionBadge>Security</SectionBadge>
          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">Trust signals where traders need them most.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Every critical action is verified, signed, tracked, and surfaced clearly so traders know exactly where funds are in the escrow lifecycle.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {security.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                <ShieldCheck className="h-5 w-5 shrink-0 text-cyan-300" />
                <span className="text-sm font-semibold text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70 p-8">
          <div className="absolute inset-8 rounded-full border border-emerald-300/15" />
          <div className="absolute inset-20 rounded-full border border-cyan-300/15" />
          <div className="absolute inset-32 rounded-full border border-violet-300/15" />
          <div className="absolute left-1/2 top-1/2 grid h-32 w-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-emerald-300 to-cyan-300 text-slate-950 shadow-[0_0_70px_rgba(45,212,191,0.45)]">
            <ShieldCheck className="h-14 w-14" />
          </div>
          {[KeyRound, Network, RadioTower, Globe2, Layers3, RefreshCcw].map((Icon, index) => (
            <div key={index} className={`security-node security-node-${index + 1}`}>
              <Icon className="h-5 w-5" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AssetsSection() {
  return (
    <section id="assets" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <SectionBadge>Supported assets</SectionBadge>
            <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">Trade the Solana ecosystem with USDT rails.</h2>
          </div>
          <p className="max-w-md text-slate-400">Modern token cards keep supported assets readable and presentation-ready without drifting into hype aesthetics.</p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((asset) => (
            <motion.div key={asset.symbol} whileHover={{ y: -6, scale: 1.01 }} className="group rounded-3xl border border-white/10 bg-white/[0.045] p-5 transition hover:border-emerald-200/30">
              <div className="flex items-center gap-4">
                <div className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${asset.color} text-lg font-black text-slate-950 shadow-[0_0_34px_rgba(45,212,191,0.18)]`}>
                  {asset.symbol.slice(0, 2)}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-white">{asset.symbol}</h3>
                  <p className="text-slate-400">{asset.name}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlatformSection() {
  return (
    <section className="bg-slate-900/40 px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1fr] lg:items-center">
        <div>
          <SectionBadge>Cross-platform</SectionBadge>
          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">A responsive trading experience on every screen.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Monitor escrow state, wallet synchronization, and trade confirmations from desktop, tablet, or mobile.
          </p>
          <div className="mt-8 grid gap-3">
            {["Responsive trading experience", "Wallet synchronization", "Real-time trade tracking"].map((item) => (
              <div key={item} className="flex items-center gap-3 text-slate-200">
                <Smartphone className="h-5 w-5 text-emerald-300" />
                <span className="font-semibold">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[430px]">
          <div className="absolute left-0 top-10 w-[72%] rounded-[1.75rem] border border-white/10 bg-slate-950 p-4 shadow-2xl">
            <div className="h-56 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 p-4">
              <div className="mb-4 h-3 w-24 rounded-full bg-white/20" />
              <div className="grid h-40 grid-cols-5 items-end gap-2">
                {[40, 70, 55, 92, 80].map((h, i) => <span key={i} className="rounded-t-lg bg-emerald-300/70" style={{ height: h }} />)}
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-8 w-[44%] rounded-[1.6rem] border border-white/10 bg-slate-950 p-3 shadow-2xl">
            <div className="h-72 rounded-[1.2rem] bg-gradient-to-b from-slate-800 to-slate-950 p-4">
              <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-white/20" />
              <div className="space-y-3">
                <div className="h-20 rounded-2xl bg-emerald-300/15" />
                <div className="h-12 rounded-2xl bg-white/8" />
                <div className="h-12 rounded-2xl bg-cyan-300/15" />
              </div>
            </div>
          </div>
          <div className="absolute right-0 top-0 hidden w-[38%] rounded-[1.4rem] border border-white/10 bg-slate-950 p-3 shadow-2xl sm:block">
            <div className="h-44 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 p-4">
              <div className="h-3 w-20 rounded-full bg-white/20" />
              <div className="mt-8 h-16 rounded-2xl bg-violet-300/15" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section id="faq" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <SectionBadge>FAQ</SectionBadge>
          <h2 className="mt-5 text-4xl font-black text-white sm:text-5xl">Clear answers for secure trading.</h2>
        </div>
        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/[0.045] p-5" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-white">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition group-open:rotate-180" />
              </summary>
              <p className="mt-4 leading-7 text-slate-400">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTASection() {
  return (
    <section id="final-cta" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-emerald-300/16 via-cyan-300/10 to-violet-400/18 p-8 text-center shadow-[0_0_80px_rgba(45,212,191,0.16)] sm:p-14">
        <SectionBadge>Launch ready</SectionBadge>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-black text-white sm:text-6xl">Start Trading Securely on Solana</h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Experience fast, escrow-protected crypto transactions powered by stablecoin payments.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <PrimaryButton>Launch App</PrimaryButton>
          <SecondaryButton>Join Beta</SecondaryButton>
          <SecondaryButton>Start Trading</SecondaryButton>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const groups = [
    ["Product", "Exchange", "Escrow", "Wallets", "Pricing"],
    ["Resources", "Documentation", "API access", "Security", "Status"],
    ["Company", "Terms", "Privacy policy", "Compliance", "Contact"],
  ];

  return (
    <footer className="border-t border-white/10 px-5 py-12 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-300 via-cyan-300 to-violet-400 text-sm font-black text-slate-950">TX</span>
            <span className="text-base font-bold text-white">Tether-Exchange</span>
          </div>
          <p className="mt-4 max-w-sm leading-7 text-slate-400">
            USDT-powered escrow payments for Solana crypto asset purchases.
          </p>
          <div className="mt-6 flex gap-3">
            {["X", "in", "GH"].map((social) => (
              <a key={social} href="#" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-sm font-bold text-slate-300 transition hover:text-white" aria-label={social}>
                {social}
              </a>
            ))}
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {groups.map((group) => (
            <div key={group[0]}>
              <h3 className="font-bold text-white">{group[0]}</h3>
              <div className="mt-4 grid gap-3">
                {group.slice(1).map((item) => (
                  <a key={item} href="#" className="text-sm text-slate-400 transition hover:text-white">{item}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 font-sans text-white selection:bg-emerald-300 selection:text-slate-950">
      <Header />
      <main>
        <HeroSection />
        <EcosystemSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <SecuritySection />
        <AssetsSection />
        <PlatformSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
}
