import { Activity, BrainCircuit, Eye, Fingerprint, Network, Radar, ShieldCheck, Waypoints } from "lucide-react";

const capabilities = [
  { icon: Radar, title: "Behavioral signal analysis", text: "Evaluate authentication bursts, high-volume egress, unfamiliar origins, unusual hours, and sensitive service ports with explicit, inspectable rules." },
  { icon: BrainCircuit, title: "Explainable risk scoring", text: "Inspect the evidence and weighted factors behind every event score instead of relying on opaque, unreviewable alerts." },
  { icon: Network, title: "Telemetry event explorer", text: "Search and filter a prioritized event stream by severity, service, source, and region to support structured investigation." },
  { icon: Activity, title: "Analyst response guidance", text: "Connect severity tiers to cautious, actionable investigation recommendations designed for educational workflows." },
  { icon: Fingerprint, title: "Sample-data privacy", text: "Explore synthetic dashboard events without sending real network logs or sensitive credentials to an external model." },
  { icon: Waypoints, title: "API-first architecture", text: "Submit normalized telemetry to a typed analysis endpoint and receive timestamped assessments ready for integration." },
  { icon: Eye, title: "Transparent demonstration", text: "Separate sample metrics from verified results and clearly disclose where the academic prototype stops." },
  { icon: ShieldCheck, title: "Defensive-by-design", text: "Present mitigations and evidence checks without executing blocking, isolation, or other disruptive operations." },
];

export default function FeaturesPage() {
  return <main className="min-h-screen bg-[#080b12] px-5 py-14 text-slate-100 md:px-8 md:py-20"><div className="mx-auto max-w-6xl"><a href="/" className="text-xs text-cyan-300">← Sentinel/AI home</a><div className="mt-12 max-w-2xl"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-cyan-300">Platform capabilities</p><h1 className="mt-3 text-4xl font-semibold tracking-tight">A security capstone built to be explained.</h1><p className="mt-4 text-sm leading-7 text-slate-400">Sentinel/AI combines a transparent heuristic engine, a typed analysis API, and an analyst-focused dashboard. It is an academic prototype, not a production detection or response system.</p></div><div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{capabilities.map(({icon: Icon,title,text})=><article key={title} className="rounded-xl border border-white/[.07] bg-[#0d121c] p-5"><Icon size={18} className="text-cyan-300"/><h2 className="mt-5 text-sm font-semibold">{title}</h2><p className="mt-2 text-xs leading-6 text-slate-500">{text}</p></article>)}</div><a href="/dashboard" className="mt-8 inline-flex items-center rounded-md bg-cyan-300 px-4 py-2.5 text-xs font-semibold text-slate-950">Open the demonstration console</a></div></main>;
}
