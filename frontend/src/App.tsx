import { useState } from "react";
import { Gamepad2, Monitor, Smartphone, Sparkles, RotateCcw, Loader2 } from "lucide-react";
import { getRecommendations, type Rec } from "./services/api";

const PLATFORMS = [{ v: "PC", I: Monitor }, { v: "Mobile", I: Smartphone }, { v: "Console", I: Gamepad2 }];
const CONN = [["Online", "Needs an internet connection"], ["Offline", "Play anywhere, no connection"], ["Both", "Either is fine"]];
const MODES = ["Single-player", "Multiplayer", "Co-op", "Any"];
const GENRES = ["Action","Adventure","RPG","Racing","Sports","Strategy","Horror","Simulation","Puzzle","Shooter","Battle Royale","Open World","Survival","Indie","Platformer","Sandbox"];

const toggle = (a: string[], v: string) => (a.includes(v) ? a.filter((x) => x !== v) : [...a, v]);
const chip = (on: boolean) =>
  `rounded-xl border px-4 py-3 text-sm transition ${on ? "border-cyan-400 bg-cyan-400/10 text-cyan-200" : "border-white/10 bg-white/5 hover:border-violet-400/60"}`;

export default function App() {
  const [platforms, setPlatforms] = useState<string[]>([]);
  const [conn, setConn] = useState("");
  const [modes, setModes] = useState<string[]>([]);
  const [genres, setGenres] = useState<string[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const [results, setResults] = useState<Rec[] | null>(null);
  const [note, setNote] = useState("");

  const reset = () => { setPlatforms([]); setConn(""); setModes([]); setGenres([]); setErrors([]); setResults(null); setApiError(""); };

  async function submit() {
    const e: string[] = [];
    if (!platforms.length) e.push("Pick at least one platform.");
    if (!conn) e.push("Choose online, offline or both.");
    if (!modes.length) e.push("Choose who you're playing with.");
    setErrors(e);
    if (e.length) return;
    setLoading(true); setApiError(""); setResults(null);
    try {
      const r = await getRecommendations({ platforms, connectivity: conn, player_modes: modes, genres });
      setResults(r.recommendations); setNote(r.message ?? "");
      setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 50);
    } catch (err) { setApiError((err as Error).message); }
    finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,#2a1b5c_0%,#0a0d1f_55%)]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <span className="flex items-center gap-2 font-extrabold"><Gamepad2 className="text-cyan-400" /> GameRec AI</span>
        <div className="flex gap-6 text-sm text-slate-300"><a href="#top">Home</a><a href="#form">Discover</a><a href="#about">About</a></div>
      </nav>

      <header id="top" className="mx-auto max-w-3xl px-5 pb-10 pt-16 text-center">
        <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">Find Your Next Favorite Game.</h1>
        <p className="mx-auto mt-5 max-w-xl text-slate-300">Your gaming taste. Your next obsession. Discover games picked for you by AI.</p>
      </header>

      <main className="mx-auto max-w-6xl px-5 pb-20">
        <section id="form" className="grid gap-6 rounded-3xl border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:grid-cols-2">
          <fieldset><legend className="mb-3 font-semibold">Where do you play?</legend>
            <p className="mb-2 text-xs text-slate-400">Select one or more.</p>
            <div className="grid grid-cols-3 gap-2">
              {PLATFORMS.map(({ v, I }) => (
                <button key={v} type="button" aria-pressed={platforms.includes(v)} onClick={() => setPlatforms(toggle(platforms, v))} className={chip(platforms.includes(v)) + " flex flex-col items-center gap-1"}>
                  <I size={20} />{v}</button>))}
            </div>
          </fieldset>

          <fieldset><legend className="mb-3 font-semibold">How do you prefer to play?</legend>
            <div className="grid gap-2">
              {CONN.map(([v, d]) => (
                <button key={v} type="button" aria-pressed={conn === v} onClick={() => setConn(v)} className={chip(conn === v) + " text-left"}>
                  <span className="font-semibold">{v}</span> <span className="text-slate-400">{d}</span></button>))}
            </div>
          </fieldset>

          <fieldset><legend className="mb-3 font-semibold">Who are you playing with?</legend>
            <div className="grid grid-cols-2 gap-2">
              {MODES.map((v) => (
                <button key={v} type="button" aria-pressed={modes.includes(v)} onClick={() => setModes(v === "Any" ? (modes.includes("Any") ? [] : ["Any"]) : toggle(modes.filter((m) => m !== "Any"), v))} className={chip(modes.includes(v))}>{v}</button>))}
            </div>
          </fieldset>

          <fieldset><legend className="mb-3 font-semibold">What kinds of games do you enjoy?</legend>
            <div className="flex flex-wrap gap-2">
              {GENRES.map((v) => (
                <button key={v} type="button" aria-pressed={genres.includes(v)} onClick={() => setGenres(toggle(genres, v))} className={chip(genres.includes(v)) + " !px-3 !py-1.5"}>{v}</button>))}
              <button type="button" aria-pressed={!genres.length} onClick={() => setGenres([])} className={chip(!genres.length) + " !px-3 !py-1.5"}>Any genre</button>
            </div>
          </fieldset>

          <div className="md:col-span-2">
            {errors.length > 0 && <ul role="alert" className="mb-4 list-disc rounded-xl bg-rose-500/10 p-3 pl-7 text-sm text-rose-200">{errors.map((x) => <li key={x}>{x}</li>)}</ul>}
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={submit} disabled={loading} className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 py-3 font-semibold text-slate-950 disabled:opacity-60">
                {loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />} Find My Games</button>
              <button onClick={reset} className="flex items-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm"><RotateCcw size={16} /> Clear preferences</button>
            </div>
          </div>
        </section>

        <section id="results" className="mt-12" aria-live="polite">
          {loading && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[0,1,2].map((i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-white/5" />)}</div>}
          {apiError && <div role="alert" className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-5">{apiError}</div>}
          {results && results.length === 0 && <div className="rounded-2xl border border-white/10 p-6">{note || "No matches."} Try adding another platform or choosing "Any genre".</div>}
          {results && results.length > 0 && (<>
            <h2 className="text-2xl font-extrabold">Your Next Favorite Games</h2>
            <p className="mb-6 mt-1 text-sm text-slate-400">{results.length} picks for {platforms.join(", ")} · {conn} · {modes.join(", ")} · {genres.length ? genres.join(", ") : "any genre"}</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {results.map(({ game: g, match_score, explanation }) => (
                <article key={g.id} className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                  <div className="flex h-28 items-end bg-gradient-to-br from-violet-700/50 to-cyan-600/30 p-4"><h3 className="text-lg font-extrabold">{g.title}</h3></div>
                  <div className="flex flex-1 flex-col gap-3 p-4 text-sm">
                    <p className="text-slate-300">{g.description}</p>
                    <div className="flex flex-wrap gap-1.5">{g.genres.map((x) => <span key={x} className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs">{x}</span>)}</div>
                    <div className="flex flex-wrap gap-1.5">{[...g.platforms, g.online_offline, ...g.player_modes].map((x) => <span key={x} className="rounded-full border border-white/15 px-2 py-0.5 text-xs text-slate-300">{x}</span>)}</div>
                    <div className="mt-auto rounded-xl bg-cyan-400/10 p-3">
                      <p className="mb-1 text-xs font-semibold text-cyan-300">Why this game matches you (AI-generated)</p>
                      <p>{explanation}</p>
                      <p className="mt-2 text-xs text-slate-400">AI match estimate: {match_score}% · Rating: {g.rating ?? "unknown"}</p>
                    </div>
                  </div>
                </article>))}
            </div>
            <button onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })} className="mt-6 rounded-xl border border-white/15 px-4 py-2 text-sm">Edit preferences</button>
          </>)}
        </section>

        <section id="about" className="mt-20 max-w-2xl text-sm text-slate-400">
          <h2 className="mb-2 text-lg font-semibold text-slate-200">About</h2>
          GameRec AI filters a local game catalog by your platform, connectivity, play mode and genres, then asks an AI model to rank the matches and explain them. Game details come from the catalog; explanations and match scores are AI estimates.
        </section>
      </main>
    </div>
  );
}
