import { useEffect, useState } from "react";

const KEY = "cf-stats-v1";

/** Live Codeforces stats with a session cache and graceful failure. */
export default function useCodeforces(handle) {
  const [state, setState] = useState({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    try {
      const cached = JSON.parse(sessionStorage.getItem(KEY) || "null");
      if (cached && cached.handle === handle) {
        setState({ status: "ok", ...cached });
        return;
      }
    } catch {
      /* storage unavailable: fetch instead */
    }

    (async () => {
      try {
        const [infoRes, subsRes] = await Promise.all([
          fetch(`https://codeforces.com/api/user.info?handles=${handle}`),
          fetch(`https://codeforces.com/api/user.status?handle=${handle}`),
        ]);
        const info = await infoRes.json();
        const subs = await subsRes.json();
        if (info.status !== "OK") throw new Error("user.info failed");
        const u = info.result[0];
        let solved = null;
        if (subs.status === "OK") {
          const set = new Set();
          for (const s of subs.result) {
            if (s.verdict === "OK" && s.problem) set.add(`${s.problem.contestId}-${s.problem.index}`);
          }
          solved = set.size;
        }
        const data = {
          handle,
          rating: u.rating ?? null,
          rank: u.rank ?? null,
          maxRating: u.maxRating ?? null,
          maxRank: u.maxRank ?? null,
          solved,
        };
        try {
          sessionStorage.setItem(KEY, JSON.stringify(data));
        } catch {
          /* ignore */
        }
        if (!cancelled) setState({ status: "ok", ...data });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [handle]);

  return state;
}
