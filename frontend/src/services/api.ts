export type Prefs = { platforms: string[]; connectivity: string; player_modes: string[]; genres: string[] };
export type Game = { id: string; title: string; description: string; genres: string[]; platforms: string[];
  online_offline: string; player_modes: string[]; release_year: number | null; rating: number | null; official_url: string | null };
export type Rec = { game: Game; match_score: number; explanation: string };
const BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";

export async function getRecommendations(p: Prefs): Promise<{ count: number; recommendations: Rec[]; message?: string }> {
  let res: Response;
  try {
    res = await fetch(`${BASE}/api/recommendations`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(p) });
  } catch { throw new Error("Can't reach the server. Check that the backend is running."); }
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(typeof body?.detail === "string" ? body.detail : "Something went wrong. Please try again.");
  }
  return res.json();
}
