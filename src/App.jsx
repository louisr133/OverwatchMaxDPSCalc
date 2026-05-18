import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ScatterChart,
  Scatter,
  Legend,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import { Search, Timer, Zap, Trophy, Filter, Info, ArrowUpDown } from "lucide-react";

const HERO_DATA = [
  {"hero":"Anran","role":"Damage","dps":128,"ultCost":2000,"passive":5,"passiveSeconds":400,"maxChargeRate":133,"maxSeconds":15.037593984962406,"passiveTime":"6:40","maxTime":"0:15.04","notes":"Zhuque Fans alt fire vs burning target; base non-ultimate kit","confidence":"High"},
  {"hero":"Domina","role":"Tank","dps":86,"ultCost":2350,"passive":5,"passiveSeconds":470,"maxChargeRate":91,"maxSeconds":25.824175824175825,"passiveTime":"7:50","maxTime":"0:25.82","notes":"Beam listed as roughly ~86 while firing; wiki notes needs further testing","confidence":"Medium"},
  {"hero":"Emre","role":"Damage","dps":137.5,"ultCost":2500,"passive":5,"passiveSeconds":500,"maxChargeRate":142.5,"maxSeconds":17.54385964912281,"passiveTime":"8:20","maxTime":"0:17.54","notes":"Synthetic Burst Rifle while firing","confidence":"High"},
  {"hero":"Jetpack Cat","role":"Support","dps":107.52,"ultCost":2400,"passive":5,"passiveSeconds":480,"maxChargeRate":112.52,"maxSeconds":21.32954141485958,"passiveTime":"8:00","maxTime":"0:21.33","notes":"Biotic Pawjectiles damage/healing per second while firing","confidence":"High"},
  {"hero":"Mizuki","role":"Support","dps":85.71,"ultCost":3100,"passive":5,"passiveSeconds":620,"maxChargeRate":90.71,"maxSeconds":34.17484290596406,"passiveTime":"10:20","maxTime":"0:34.17","notes":"Spirit Glaive base damage per second; perk-amplified value excluded","confidence":"High"},
  {"hero":"Vendetta","role":"Damage","dps":103.25,"ultCost":2400,"passive":5,"passiveSeconds":480,"maxChargeRate":108.25,"maxSeconds":22.170900692840647,"passiveTime":"8:00","maxTime":"0:22.17","notes":"Calculated from Palatine Fang combo: avg 70 damage/swing × 1.18 swings/s × 1.25 max Onslaught attack speed","confidence":"Medium"},
  {"hero":"Ana","role":"Support","dps":93.75,"ultCost":2300,"passive":5,"passiveSeconds":460,"maxChargeRate":98.75,"maxSeconds":23.29113924050633,"passiveTime":"7:40","maxTime":"0:23.29","notes":"Biotic Rifle damage/healing per second while firing","confidence":"High"},
  {"hero":"Ashe","role":"Damage","dps":136.5,"ultCost":2450,"passive":5,"passiveSeconds":490,"maxChargeRate":141.5,"maxSeconds":17.314487632508833,"passiveTime":"8:10","maxTime":"0:17.31","notes":"The Viper hip-fire while firing; B.O.B. excluded as ultimate","confidence":"High"},
  {"hero":"Baptiste","role":"Support","dps":127.5,"ultCost":2550,"passive":5,"passiveSeconds":510,"maxChargeRate":132.5,"maxSeconds":19.245283018867923,"passiveTime":"8:30","maxTime":"0:19.25","notes":"Biotic Launcher primary fire while firing; Amplification Matrix excluded as ultimate","confidence":"High"},
  {"hero":"Bastion","role":"Damage","dps":360,"ultCost":2050,"passive":5,"passiveSeconds":410,"maxChargeRate":365,"maxSeconds":5.616438356164384,"passiveTime":"6:50","maxTime":"0:05.62","notes":"Configuration: Assault while firing","confidence":"High"},
  {"hero":"Brigitte","role":"Support","dps":75,"ultCost":2700,"passive":5,"passiveSeconds":540,"maxChargeRate":80,"maxSeconds":33.75,"passiveTime":"9:00","maxTime":"0:33.75","notes":"Rocket Flail damage per second","confidence":"High"},
  {"hero":"Cassidy","role":"Damage","dps":416.67,"ultCost":1800,"passive":5,"passiveSeconds":360,"maxChargeRate":421.67,"maxSeconds":4.268740958569498,"passiveTime":"6:00","maxTime":"0:04.27","notes":"Fan the Hammer while firing","confidence":"High"},
  {"hero":"D.Va","role":"Tank","dps":146,"ultCost":1700,"passive":5,"passiveSeconds":340,"maxChargeRate":151,"maxSeconds":11.258278145695364,"passiveTime":"5:40","maxTime":"0:11.26","notes":"Fusion Cannons while firing; Call Mech lower cost excluded because max hero ult cost is Self-Destruct","confidence":"High"},
  {"hero":"Doomfist","role":"Tank","dps":73.3,"ultCost":1975,"passive":5,"passiveSeconds":395,"maxChargeRate":78.3,"maxSeconds":25.223499361430395,"passiveTime":"6:35","maxTime":"0:25.22","notes":"Hand Cannon while firing continuously","confidence":"High"},
  {"hero":"Echo","role":"Damage","dps":175,"ultCost":1850,"passive":5,"passiveSeconds":370,"maxChargeRate":180,"maxSeconds":10.277777777777779,"passiveTime":"6:10","maxTime":"0:10.28","notes":"Focusing Beam against target under 50% HP","confidence":"High"},
  {"hero":"Freja","role":"Damage","dps":144.23,"ultCost":1750,"passive":5,"passiveSeconds":350,"maxChargeRate":149.23,"maxSeconds":11.726864571466864,"passiveTime":"5:50","maxTime":"0:11.73","notes":"Revdraw Crossbow while firing","confidence":"High"},
  {"hero":"Genji","role":"Damage","dps":119.12,"ultCost":2125,"passive":5,"passiveSeconds":425,"maxChargeRate":124.12,"maxSeconds":17.120528520786337,"passiveTime":"7:05","maxTime":"0:17.12","notes":"Shuriken alternate fire while firing; Dragonblade excluded as ultimate","confidence":"High"},
  {"hero":"Hanzo","role":"Damage","dps":300,"ultCost":1700,"passive":5,"passiveSeconds":340,"maxChargeRate":305,"maxSeconds":5.573770491803279,"passiveTime":"5:40","maxTime":"0:05.57","notes":"Storm Arrows while firing; Scatter Arrows perk and Dragonstrike excluded","confidence":"High"},
  {"hero":"Hazard","role":"Tank","dps":131.58,"ultCost":2150,"passive":5,"passiveSeconds":430,"maxChargeRate":136.58,"maxSeconds":15.74168985210133,"passiveTime":"7:10","maxTime":"0:15.74","notes":"Bonespur while firing","confidence":"High"},
  {"hero":"Illari","role":"Support","dps":77.7,"ultCost":2975,"passive":5,"passiveSeconds":595,"maxChargeRate":82.7,"maxSeconds":35.973397823458285,"passiveTime":"9:55","maxTime":"0:35.97","notes":"Solar Rifle max charge while firing","confidence":"High"},
  {"hero":"Junker Queen","role":"Tank","dps":106.67,"ultCost":2700,"passive":5,"passiveSeconds":540,"maxChargeRate":111.67,"maxSeconds":24.178382734843737,"passiveTime":"9:00","maxTime":"0:24.18","notes":"Scattergun while firing","confidence":"High"},
  {"hero":"Junkrat","role":"Damage","dps":180,"ultCost":2100,"passive":5,"passiveSeconds":420,"maxChargeRate":185,"maxSeconds":11.35135135135135,"passiveTime":"7:00","maxTime":"0:11.35","notes":"Frag Launcher while firing","confidence":"High"},
  {"hero":"Juno","role":"Support","dps":116.28,"ultCost":2900,"passive":5,"passiveSeconds":580,"maxChargeRate":121.28,"maxSeconds":23.91160949868074,"passiveTime":"9:40","maxTime":"0:23.91","notes":"Mediblaster base damage per second; Faster Blaster perk excluded","confidence":"High"},
  {"hero":"Kiriko","role":"Support","dps":120,"ultCost":2725,"passive":5,"passiveSeconds":545,"maxChargeRate":125,"maxSeconds":21.8,"passiveTime":"9:05","maxTime":"0:21.80","notes":"Kunai while firing; Ready Step perk excluded","confidence":"High"},
  {"hero":"Lifeweaver","role":"Support","dps":131.87,"ultCost":2200,"passive":5,"passiveSeconds":440,"maxChargeRate":136.87,"maxSeconds":16.07364652590049,"passiveTime":"7:20","maxTime":"0:16.07","notes":"Thorn Volley while firing","confidence":"High"},
  {"hero":"Lúcio","role":"Support","dps":85.56,"ultCost":2900,"passive":5,"passiveSeconds":580,"maxChargeRate":90.56,"maxSeconds":32.022968197879855,"passiveTime":"9:40","maxTime":"0:32.02","notes":"Sonic Amplifier base while firing; Amp It Up/Accelerando perk value excluded","confidence":"High"},
  {"hero":"Mauga","role":"Tank","dps":231,"ultCost":2700,"passive":5,"passiveSeconds":540,"maxChargeRate":236,"maxSeconds":11.440677966101696,"passiveTime":"9:00","maxTime":"0:11.44","notes":"Both chainguns on burning target including damage over time","confidence":"High"},
  {"hero":"Mei","role":"Damage","dps":110,"ultCost":1925,"passive":5,"passiveSeconds":385,"maxChargeRate":115,"maxSeconds":16.73913043478261,"passiveTime":"6:25","maxTime":"0:16.74","notes":"Endothermic Blaster while firing","confidence":"High"},
  {"hero":"Mercy","role":"Support","dps":100,"ultCost":2000,"passive":5,"passiveSeconds":400,"maxChargeRate":105,"maxSeconds":19.047619047619047,"passiveTime":"6:40","maxTime":"0:19.05","notes":"Caduceus Blaster while firing","confidence":"High"},
  {"hero":"Moira","role":"Support","dps":85,"ultCost":2700,"passive":5,"passiveSeconds":540,"maxChargeRate":90,"maxSeconds":30,"passiveTime":"9:00","maxTime":"0:30.00","notes":"Biotic Grasp secondary fire current damage per second from balance log/current ability","confidence":"Medium"},
  {"hero":"Orisa","role":"Tank","dps":140,"ultCost":2150,"passive":5,"passiveSeconds":430,"maxChargeRate":145,"maxSeconds":14.827586206896552,"passiveTime":"7:10","maxTime":"0:14.83","notes":"Augmented Fusion Driver while firing","confidence":"High"},
  {"hero":"Pharah","role":"Damage","dps":150,"ultCost":2200,"passive":5,"passiveSeconds":440,"maxChargeRate":155,"maxSeconds":14.193548387096774,"passiveTime":"7:20","maxTime":"0:14.19","notes":"Rocket Launcher while firing; Barrage excluded as ultimate","confidence":"High"},
  {"hero":"Ramattra","role":"Tank","dps":162.5,"ultCost":2300,"passive":5,"passiveSeconds":460,"maxChargeRate":167.5,"maxSeconds":13.73134328358209,"passiveTime":"7:40","maxTime":"0:13.73","notes":"Void Accelerator highest non-ultimate listed; base is lower in some configurations","confidence":"Medium"},
  {"hero":"Reaper","role":"Damage","dps":230,"ultCost":2050,"passive":5,"passiveSeconds":410,"maxChargeRate":235,"maxSeconds":8.72340425531915,"passiveTime":"6:50","maxTime":"0:08.72","notes":"Hellfire Shotguns while firing; Death Blossom excluded as ultimate","confidence":"High"},
  {"hero":"Reinhardt","role":"Tank","dps":104,"ultCost":1960,"passive":5,"passiveSeconds":392,"maxChargeRate":109,"maxSeconds":17.98165137614679,"passiveTime":"6:32","maxTime":"0:17.98","notes":"Rocket Hammer while swinging","confidence":"High"},
  {"hero":"Roadhog","role":"Tank","dps":218.75,"ultCost":2700,"passive":5,"passiveSeconds":540,"maxChargeRate":223.75,"maxSeconds":12.067039106145252,"passiveTime":"9:00","maxTime":"0:12.07","notes":"Scrap Gun primary while firing","confidence":"High"},
  {"hero":"Sigma","role":"Tank","dps":80.4,"ultCost":2300,"passive":5,"passiveSeconds":460,"maxChargeRate":85.4,"maxSeconds":26.932084309133486,"passiveTime":"7:40","maxTime":"0:26.93","notes":"Hyperspheres while firing","confidence":"High"},
  {"hero":"Sojourn","role":"Damage","dps":144,"ultCost":2300,"passive":5,"passiveSeconds":460,"maxChargeRate":149,"maxSeconds":15.436241610738255,"passiveTime":"7:40","maxTime":"0:15.44","notes":"Railgun primary fire while firing; charged-shot burst not treated as sustained DPS","confidence":"High"},
  {"hero":"Soldier: 76","role":"Damage","dps":171,"ultCost":2750,"passive":5,"passiveSeconds":550,"maxChargeRate":176,"maxSeconds":15.625,"passiveTime":"9:10","maxTime":"0:15.63","notes":"Heavy Pulse Rifle while firing","confidence":"High"},
  {"hero":"Sombra","role":"Damage","dps":192,"ultCost":1850,"passive":5,"passiveSeconds":370,"maxChargeRate":197,"maxSeconds":9.390862944162437,"passiveTime":"6:10","maxTime":"0:09.39","notes":"Machine Pistol while firing with Opportunist","confidence":"High"},
  {"hero":"Symmetra","role":"Damage","dps":180,"ultCost":2025,"passive":5,"passiveSeconds":405,"maxChargeRate":185,"maxSeconds":10.945945945945946,"passiveTime":"6:45","maxTime":"0:10.95","notes":"Photon Projector primary at max beam charge, current maximum after Season 18 change","confidence":"Medium"},
  {"hero":"Torbjörn","role":"Damage","dps":250,"ultCost":2350,"passive":5,"passiveSeconds":470,"maxChargeRate":255,"maxSeconds":9.215686274509803,"passiveTime":"7:50","maxTime":"0:09.22","notes":"Rivet Gun secondary while Overload active; Molten Core excluded as ultimate","confidence":"High"},
  {"hero":"Tracer","role":"Damage","dps":230,"ultCost":1375,"passive":5,"passiveSeconds":275,"maxChargeRate":235,"maxSeconds":5.851063829787234,"passiveTime":"4:35","maxTime":"0:05.85","notes":"Pulse Pistols while firing","confidence":"High"},
  {"hero":"Venture","role":"Damage","dps":125,"ultCost":2125,"passive":5,"passiveSeconds":425,"maxChargeRate":130,"maxSeconds":16.346153846153847,"passiveTime":"7:05","maxTime":"0:16.35","notes":"Smart Excavator while firing","confidence":"High"},
  {"hero":"Widowmaker","role":"Damage","dps":140,"ultCost":1400,"passive":5,"passiveSeconds":280,"maxChargeRate":145,"maxSeconds":9.655172413793103,"passiveTime":"4:40","maxTime":"0:09.66","notes":"Widow's Kiss automatic fire while firing","confidence":"High"},
  {"hero":"Winston","role":"Tank","dps":70,"ultCost":2525,"passive":5,"passiveSeconds":505,"maxChargeRate":75,"maxSeconds":33.666666666666664,"passiveTime":"8:25","maxTime":"0:33.67","notes":"Tesla Cannon while firing","confidence":"High"},
  {"hero":"Wrecking Ball","role":"Tank","dps":125,"ultCost":1850,"passive":5,"passiveSeconds":370,"maxChargeRate":130,"maxSeconds":14.23076923076923,"passiveTime":"6:10","maxTime":"0:14.23","notes":"Quad Cannons while firing","confidence":"High"},
  {"hero":"Wuyang","role":"Support","dps":158.73,"ultCost":2800,"passive":5,"passiveSeconds":560,"maxChargeRate":163.73,"maxSeconds":17.101325352714838,"passiveTime":"9:20","maxTime":"0:17.10","notes":"Xuanwu Staff perfectly timed charged orbs while firing","confidence":"High"},
  {"hero":"Zarya","role":"Tank","dps":175,"ultCost":2500,"passive":5,"passiveSeconds":500,"maxChargeRate":180,"maxSeconds":13.88888888888889,"passiveTime":"8:20","maxTime":"0:13.89","notes":"Particle Cannon beam at 100% energy while firing","confidence":"High"},
  {"hero":"Zenyatta","role":"Support","dps":156.25,"ultCost":2500,"passive":5,"passiveSeconds":500,"maxChargeRate":161.25,"maxSeconds":15.503875968992247,"passiveTime":"8:20","maxTime":"0:15.50","notes":"Orb of Destruction primary fire with Discord Orb","confidence":"High"}
];

const roleStyles = {
  Damage: "bg-rose-500/15 text-rose-200 ring-rose-400/30",
  Tank: "bg-sky-500/15 text-sky-200 ring-sky-400/30",
  Support: "bg-emerald-500/15 text-emerald-200 ring-emerald-400/30",
};

const roleColors = {
  Damage: "#fb7185",
  Tank: "#38bdf8",
  Support: "#34d399",
};

function secondsToClock(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds - m * 60;
  return m > 0 ? `${m}:${s.toFixed(2).padStart(5, "0")}` : `${s.toFixed(2)}s`;
}

function fmt(n, decimals = 1) {
  return Number(n).toLocaleString(undefined, { maximumFractionDigits: decimals });
}

function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur"
    >
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white/10 p-3 ring-1 ring-white/10">
          <Icon className="h-5 w-5 text-cyan-200" />
        </div>
        <div>
          <p className="text-sm text-slate-400">{label}</p>
          <p className="text-2xl font-semibold tracking-tight text-white">{value}</p>
        </div>
      </div>
      {sub && <p className="mt-4 text-sm text-slate-400">{sub}</p>}
    </motion.div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const item = payload[0]?.payload || {};
  return (
    <div className="max-w-sm rounded-2xl border border-white/10 bg-slate-950/95 p-4 text-sm shadow-2xl backdrop-blur">
      <div className="mb-2 flex items-center gap-2">
        <span className={`rounded-full px-2 py-1 text-xs ring-1 ${roleStyles[item.role] || "bg-white/10 text-white ring-white/20"}`}>{item.role}</span>
        <strong className="text-white">{item.hero || label}</strong>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-300">
        <span>DPS</span><span className="text-right text-white">{fmt(item.dps)}</span>
        <span>Ult cost</span><span className="text-right text-white">{fmt(item.ultCost, 0)}</span>
        <span>Passive only</span><span className="text-right text-white">{item.passiveTime}</span>
        <span>With max DPS</span><span className="text-right text-white">{item.maxTime}</span>
      </div>
      {item.notes && <p className="mt-3 text-xs leading-relaxed text-slate-400">{item.notes}</p>}
    </div>
  );
}

export default function OverwatchUltChargeDashboard() {
  const [role, setRole] = useState("All");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState("maxSeconds");
  const [chartMode, setChartMode] = useState("fastest");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HERO_DATA
      .filter((h) => role === "All" || h.role === role)
      .filter((h) => !q || h.hero.toLowerCase().includes(q) || h.notes.toLowerCase().includes(q))
      .sort((a, b) => {
        if (sortKey === "hero") return a.hero.localeCompare(b.hero);
        if (sortKey === "dps") return b.dps - a.dps;
        if (sortKey === "ultCost") return b.ultCost - a.ultCost;
        if (sortKey === "passiveSeconds") return a.passiveSeconds - b.passiveSeconds;
        return a.maxSeconds - b.maxSeconds;
      });
  }, [role, query, sortKey]);

  const fastest = useMemo(() => [...filtered].sort((a, b) => a.maxSeconds - b.maxSeconds).slice(0, 14), [filtered]);
  const highestDps = useMemo(() => [...filtered].sort((a, b) => b.dps - a.dps).slice(0, 14), [filtered]);
  const expensive = useMemo(() => [...filtered].sort((a, b) => b.ultCost - a.ultCost).slice(0, 14), [filtered]);
  const chartData = chartMode === "fastest" ? fastest : chartMode === "dps" ? highestDps : expensive;

  const avgMax = filtered.reduce((sum, h) => sum + h.maxSeconds, 0) / Math.max(filtered.length, 1);
  const avgPassive = filtered.reduce((sum, h) => sum + h.passiveSeconds, 0) / Math.max(filtered.length, 1);
  const best = [...filtered].sort((a, b) => a.maxSeconds - b.maxSeconds)[0];
  const biggestDps = [...filtered].sort((a, b) => b.dps - a.dps)[0];

  const roleSummary = ["Damage", "Tank", "Support"].map((r) => {
    const group = filtered.filter((h) => h.role === r);
    return {
      role: r,
      count: group.length,
      avgDps: group.reduce((s, h) => s + h.dps, 0) / Math.max(group.length, 1),
      avgMaxSeconds: group.reduce((s, h) => s + h.maxSeconds, 0) / Math.max(group.length, 1),
      avgUltCost: group.reduce((s, h) => s + h.ultCost, 0) / Math.max(group.length, 1),
    };
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#070A12] text-slate-100">
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="absolute left-[-10%] top-[-10%] h-[460px] w-[460px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[8%] h-[520px] w-[520px] rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-[-20%] left-[30%] h-[600px] w-[600px] rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur">
            <Zap className="h-4 w-4 text-cyan-200" />
            Passive charge is modeled as 5 points/sec. Damage is modeled as 1 point = 1 ult charge.
          </div>
          <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">
                Overwatch Ultimate Charge Dashboard
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 md:text-lg">
                Explore theoretical lower-bound ult charge times using max non-ultimate DPS plus passive charge. Filter by role, search heroes, compare DPS against ultimate cost, and audit the DPS assumptions in the table.
              </p>
            </div>
            <div className="rounded-3xl border border-amber-300/20 bg-amber-300/10 p-5 text-sm leading-6 text-amber-100 shadow-2xl shadow-black/20">
              <div className="mb-2 flex items-center gap-2 font-semibold text-amber-50"><Info className="h-4 w-4" /> Important modeling caveat</div>
              These are not realistic in-match timings. They assume perfect continuous damage at the listed max DPS, no reload downtime unless baked into the source value, and no armor/falloff/accuracy/tank-passive complications.
            </div>
          </div>
        </motion.div>

        <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Trophy} label="Fastest theoretical ult" value={best ? `${best.hero} · ${best.maxTime}` : "—"} sub={best ? `${fmt(best.dps)} DPS, ${fmt(best.ultCost, 0)} ult cost` : "No matching heroes"} />
          <StatCard icon={Zap} label="Highest max DPS" value={biggestDps ? `${biggestDps.hero} · ${fmt(biggestDps.dps)} DPS` : "—"} sub={biggestDps ? `${biggestDps.maxTime} theoretical ult charge` : "No matching heroes"} />
          <StatCard icon={Timer} label="Avg. max-DPS charge" value={`${avgMax.toFixed(2)} sec`} sub="Among heroes currently visible after filters" />
          <StatCard icon={Timer} label="Avg. passive-only charge" value={secondsToClock(avgPassive)} sub="How long it takes with only passive charge" />
        </div>

        <div className="mb-6 rounded-3xl border border-white/10 bg-white/[0.06] p-4 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto] lg:items-center">
            <label className="relative block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hero or DPS note..."
                className="w-full rounded-2xl border border-white/10 bg-slate-950/60 py-3 pl-11 pr-4 text-sm text-white outline-none ring-cyan-300/30 transition placeholder:text-slate-500 focus:border-cyan-300/40 focus:ring-4"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              {["All", "Damage", "Tank", "Support"].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold ring-1 transition ${role === r ? "bg-white text-slate-950 ring-white" : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10"}`}
                >
                  {r}
                </button>
              ))}
            </div>

            <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300">
              <ArrowUpDown className="h-4 w-4" />
              <select value={sortKey} onChange={(e) => setSortKey(e.target.value)} className="bg-transparent text-white outline-none">
                <option className="bg-slate-950" value="maxSeconds">Fastest ult charge</option>
                <option className="bg-slate-950" value="dps">Highest DPS</option>
                <option className="bg-slate-950" value="ultCost">Highest ult cost</option>
                <option className="bg-slate-950" value="passiveSeconds">Fastest passive</option>
                <option className="bg-slate-950" value="hero">Hero A–Z</option>
              </select>
            </label>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.5fr_.9fr]">
          <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur">
            <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">Hero comparison</h2>
                <p className="text-sm text-slate-400">Switch the chart focus without changing your filters.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  ["fastest", "Fastest charge"],
                  ["dps", "Max DPS"],
                  ["cost", "Ult cost"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setChartMode(key)}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold ring-1 transition ${chartMode === key ? "bg-cyan-300 text-slate-950 ring-cyan-200" : "bg-white/5 text-slate-300 ring-white/10 hover:bg-white/10"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[420px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 70 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="hero" angle={-45} textAnchor="end" interval={0} height={88} tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar
                    dataKey={chartMode === "fastest" ? "maxSeconds" : chartMode === "dps" ? "dps" : "ultCost"}
                    radius={[10, 10, 0, 0]}
                  >
                    {chartData.map((entry) => <Cell key={entry.hero} fill={roleColors[entry.role]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur">
            <h2 className="text-xl font-bold text-white">Role averages</h2>
            <p className="mb-5 text-sm text-slate-400">Average max-DPS charge time by role, after filters.</p>
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={roleSummary} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="role" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="avgMaxSeconds" name="Avg charge sec" stroke="#67e8f9" fill="#67e8f9" fillOpacity={0.18} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-5 space-y-3">
              {roleSummary.map((r) => (
                <div key={r.role} className="rounded-2xl border border-white/10 bg-slate-950/40 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className={`rounded-full px-2 py-1 text-xs ring-1 ${roleStyles[r.role]}`}>{r.role}</span>
                    <span className="text-sm text-slate-400">{r.count} heroes</span>
                  </div>
                  <p className="text-sm text-slate-300">Avg DPS: <span className="font-semibold text-white">{fmt(r.avgDps)}</span></p>
                  <p className="text-sm text-slate-300">Avg ult cost: <span className="font-semibold text-white">{fmt(r.avgUltCost, 0)}</span></p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-6 rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur">
          <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-xl font-bold text-white">DPS vs ultimate cost</h2>
              <p className="text-sm text-slate-400">Bottom-left means low DPS and low cost; top-right means high DPS and expensive ultimate.</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400"><Filter className="h-4 w-4" /> Showing {filtered.length} heroes</div>
          </div>
          <div className="h-[430px]">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis type="number" dataKey="dps" name="DPS" tick={{ fill: "#94a3b8", fontSize: 12 }} label={{ value: "Max DPS", position: "bottom", fill: "#94a3b8" }} />
                <YAxis type="number" dataKey="ultCost" name="Ult cost" tick={{ fill: "#94a3b8", fontSize: 12 }} label={{ value: "Ult charge needed", angle: -90, position: "insideLeft", fill: "#94a3b8" }} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} content={<CustomTooltip />} />
                <Legend />
                {["Damage", "Tank", "Support"].map((r) => (
                  <Scatter key={r} name={r} data={filtered.filter((h) => h.role === r)} fill={roleColors[r]} />
                ))}
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="mt-6 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.06] shadow-2xl shadow-black/20 backdrop-blur">
          <div className="border-b border-white/10 p-5">
            <h2 className="text-xl font-bold text-white">Full data table</h2>
            <p className="text-sm text-slate-400">Use this to audit the numbers and DPS interpretation for each hero.</p>
          </div>
          <div className="max-h-[640px] overflow-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="sticky top-0 z-10 bg-slate-950/95 text-xs uppercase tracking-wider text-slate-400 backdrop-blur">
                <tr>
                  <th className="px-5 py-4">Hero</th>
                  <th className="px-5 py-4">Role</th>
                  <th className="px-5 py-4 text-right">Max DPS</th>
                  <th className="px-5 py-4 text-right">Ult cost</th>
                  <th className="px-5 py-4 text-right">Passive only</th>
                  <th className="px-5 py-4 text-right">With max DPS</th>
                  <th className="px-5 py-4">Confidence</th>
                  <th className="px-5 py-4">DPS basis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filtered.map((h) => (
                  <tr key={h.hero} className="transition hover:bg-white/[0.04]">
                    <td className="px-5 py-4 font-semibold text-white">{h.hero}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2 py-1 text-xs ring-1 ${roleStyles[h.role]}`}>{h.role}</span></td>
                    <td className="px-5 py-4 text-right tabular-nums text-slate-200">{fmt(h.dps)}</td>
                    <td className="px-5 py-4 text-right tabular-nums text-slate-200">{fmt(h.ultCost, 0)}</td>
                    <td className="px-5 py-4 text-right tabular-nums text-slate-200">{h.passiveTime}</td>
                    <td className="px-5 py-4 text-right tabular-nums font-semibold text-cyan-200">{h.maxTime}</td>
                    <td className="px-5 py-4 text-slate-300">{h.confidence}</td>
                    <td className="px-5 py-4 leading-6 text-slate-400">{h.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}
