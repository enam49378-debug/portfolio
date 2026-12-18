#!/usr/bin/env python3
"""
Actualiza stats.json con estadísticas reales de YouTube, TikTok, Instagram y X.
Se ejecuta automáticamente cada 6 horas vía GitHub Actions.
Si alguna plataforma bloquea la lectura sin API key, conserva el último valor válido.
"""

import json
import os
import re
import urllib.request
import urllib.error
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STATS_PATH = os.path.join(ROOT, "stats.json")

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/125.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}

DEFAULT_STATS = {
    "updatedAt": None,
    "startDates": {
        "earliest": "2023-09-24",
        "tiktok": "2023-09-24",
        "youtube": "2024-01-24",
    },
    "platforms": {
        "youtube": {
            "label": "YouTube",
            "handle": "@jesuluto",
            "url": "https://www.youtube.com/@jesuluto",
            "videos": 0,
            "views": 0,
            "followers": 0,
            "autoSynced": False,
        },
        "tiktok": {
            "label": "TikTok",
            "handle": "@jesulutoxd",
            "url": "https://www.tiktok.com/@jesulutoxd",
            "videos": 148,
            "views": 100000,
            "followers": 0,
            "likes": 0,
            "autoSynced": False,
        },
        "instagram": {
            "label": "Instagram",
            "handle": "@jesulutoxdmc",
            "url": "https://www.instagram.com/jesulutoxdmc/",
            "videos": 0,
            "views": 0,
            "followers": 0,
            "autoSynced": False,
        },
        "x": {
            "label": "X",
            "handle": "@Jesuluto_Xd",
            "url": "https://x.com/Jesuluto_Xd",
            "videos": 0,
            "views": 0,
            "followers": 0,
            "autoSynced": False,
        },
    },
    "totals": {
        "animations": 148,
        "views": 100000,
        "followers": 0,
    },
}


def parse_compact_number(text: str) -> int:
    if not text:
        return 0
    s = text.strip().replace(",", "").replace(" ", "").upper()
    m = re.search(r"([\d.]+)\s*([KMB])?", s)
    if not m:
        return 0
    num = float(m.group(1))
    mult = {"K": 1_000, "M": 1_000_000, "B": 1_000_000_000}.get(m.group(2), 1)
    return int(round(num * mult))


def http_get(url: str, extra_headers=None, timeout: int = 15) -> str:
    hdrs = dict(HEADERS)
    if extra_headers:
        hdrs.update(extra_headers)
    req = urllib.request.Request(url, headers=hdrs)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read().decode("utf-8", errors="replace")


def fetch_youtube(handle: str, current: dict) -> dict:
    out = dict(current)
    api_key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    clean_handle = handle.lstrip("@")

    # 1) Official YouTube Data API v3 (if secret is configured)
    if api_key:
        try:
            api_url = (
                f"https://www.googleapis.com/youtube/v3/channels"
                f"?part=statistics&forHandle={clean_handle}&key={api_key}"
            )
            data = json.loads(http_get(api_url))
            items = data.get("items") or []
            if items:
                st = items[0].get("statistics", {})
                out["views"] = int(st.get("viewCount", out["views"]))
                out["videos"] = int(st.get("videoCount", out["videos"]))
                out["followers"] = int(st.get("subscriberCount", out["followers"]))
                out["autoSynced"] = True
                print(f"[YouTube API] OK: {out['videos']} videos, {out['views']} views, {out['followers']} subs")
                return out
        except Exception as e:
            print(f"[YouTube API] Fallback to public page: {e}")

    # 2) Public YouTube /about page metadata
    try:
        html = http_get(
            f"https://www.youtube.com/@{clean_handle}/about",
            extra_headers={"Cookie": "CONSENT=YES+cb.20210328-17-p0.en+FX+417"},
        )
        m_views = re.search(r'"viewCountText"\s*:\s*"([\d,]+)\s+views?"', html)
        m_videos = re.search(r'"videoCountText"\s*:\s*"([\d.,KMBkmb]+)\s+videos?"', html)
        m_subs = re.search(r'"subscriberCountText"\s*:\s*"([\d.,KMBkmb]+)\s+subscribers?"', html)

        updated = False
        if m_views:
            out["views"] = int(m_views.group(1).replace(",", ""))
            updated = True
        if m_videos:
            out["videos"] = parse_compact_number(m_videos.group(1))
            updated = True
        if m_subs:
            out["followers"] = parse_compact_number(m_subs.group(1))
            updated = True

        if updated:
            out["autoSynced"] = True
            print(f"[YouTube Public] OK: {out['videos']} videos, {out['views']} views, {out['followers']} subs")
        else:
            print("[YouTube Public] No stats matched; keeping previous values.")
    except Exception as e:
        print(f"[YouTube Public] Error: {e}")
    return out


def fetch_tiktok(handle: str, current: dict) -> dict:
    out = dict(current)
    clean_handle = handle.lstrip("@")
    try:
        html = http_get(f"https://www.tiktok.com/@{clean_handle}")
        m = re.search(
            r'<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>',
            html,
            re.DOTALL,
        )
        if m:
            payload = json.loads(m.group(1))
            user_detail = (
                payload.get("__DEFAULT_SCOPE__", {})
                .get("webapp.user-detail", {})
                .get("userInfo", {})
            )
            stats = user_detail.get("stats") or {}
            if stats:
                if stats.get("videoCount") is not None:
                    out["videos"] = int(stats["videoCount"])
                if stats.get("followerCount") is not None:
                    out["followers"] = int(stats["followerCount"])
                if stats.get("heartCount") is not None:
                    out["likes"] = int(stats["heartCount"])
                    # Si no hay vistas públicas exactas, los likes son un piso mínimo real
                    if out.get("views", 0) < out["likes"]:
                        out["views"] = out["likes"]
                out["autoSynced"] = True
                print(
                    f"[TikTok] OK: {out['videos']} videos, "
                    f"{out['followers']} followers, {out.get('likes', 0)} likes"
                )
                return out
        print("[TikTok] Public payload unavailable; keeping previous values.")
    except Exception as e:
        print(f"[TikTok] Error: {e}")
    return out


def fetch_instagram(handle: str, current: dict) -> dict:
    out = dict(current)
    clean_handle = handle.lstrip("@")
    try:
        html = http_get(f"https://www.instagram.com/{clean_handle}/")
        m_desc = re.search(r'<meta[^>]+name="description"[^>]+content="([^"]+)"', html)
        if m_desc:
            desc = m_desc.group(1)
            m_f = re.search(r"([\d.,KMBkmb]+)\s+Followers", desc, re.IGNORECASE)
            m_p = re.search(r"([\d.,KMBkmb]+)\s+Posts", desc, re.IGNORECASE)
            updated = False
            if m_f:
                out["followers"] = parse_compact_number(m_f.group(1))
                updated = True
            if m_p:
                out["videos"] = parse_compact_number(m_p.group(1))
                updated = True
            if updated:
                out["autoSynced"] = True
                print(f"[Instagram] OK: {out['followers']} followers, {out['videos']} posts")
                return out
        print("[Instagram] Login wall or no meta match; keeping previous values.")
    except Exception as e:
        print(f"[Instagram] Error: {e}")
    return out


def load_existing() -> dict:
    if os.path.exists(STATS_PATH):
        try:
            with open(STATS_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
            # Merge defaults for any missing keys
            merged = json.loads(json.dumps(DEFAULT_STATS))
            merged["startDates"].update(data.get("startDates", {}))
            for k, v in data.get("platforms", {}).items():
                if k in merged["platforms"]:
                    merged["platforms"][k].update(v)
            return merged
        except Exception:
            pass
    return json.loads(json.dumps(DEFAULT_STATS))


def main():
    stats = load_existing()

    stats["platforms"]["youtube"] = fetch_youtube(
        stats["platforms"]["youtube"]["handle"], stats["platforms"]["youtube"]
    )
    stats["platforms"]["tiktok"] = fetch_tiktok(
        stats["platforms"]["tiktok"]["handle"], stats["platforms"]["tiktok"]
    )
    stats["platforms"]["instagram"] = fetch_instagram(
        stats["platforms"]["instagram"]["handle"], stats["platforms"]["instagram"]
    )

    p = stats["platforms"]
    total_animations = sum(int(p[k].get("videos", 0)) for k in ("youtube", "tiktok", "instagram", "x"))
    total_views = sum(int(p[k].get("views", 0)) for k in ("youtube", "tiktok", "instagram", "x"))
    total_followers = sum(int(p[k].get("followers", 0)) for k in ("youtube", "tiktok", "instagram", "x"))

    stats["totals"] = {
        "animations": total_animations,
        "views": total_views,
        "followers": total_followers,
    }
    stats["updatedAt"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    with open(STATS_PATH, "w", encoding="utf-8") as f:
        json.dump(stats, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print("Saved stats.json:", json.dumps(stats["totals"], ensure_ascii=False))


if __name__ == "__main__":
    main()
