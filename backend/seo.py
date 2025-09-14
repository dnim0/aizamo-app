# File: backend/seo.py
from __future__ import annotations

import os, re, json, time
from datetime import datetime, timezone
from typing import Optional, Sequence
from urllib.parse import urlencode, parse_qsl

import httpx
from fastapi import FastAPI, Request
from fastapi.responses import PlainTextResponse, Response, JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import HTMLResponse, FileResponse

DEFAULT_PRERENDER_SERVICE = "https://service.prerender.io"
DEFAULT_BOT_REGEX = re.compile(
    r"(googlebot|googleother|google-inspectiontool|bingbot|bingpreview|yandexbot|baiduspider|duckduckbot|slurp|"
    r"facebookexternalhit|facebot|twitterbot|linkedinbot|pinterest|slackbot|"
    r"telegrambot|whatsapp|discordbot|quora link preview|embedly|vkshare|"
    r"redditbot|applebot|apis-google)",
    re.IGNORECASE,
)
_ASSET_EXTS = (
    ".js", ".css", ".map",
    ".png", ".jpg", ".jpeg", ".svg", ".gif", ".webp",
    ".ico", ".json", ".webmanifest", ".ttf", ".otf", ".woff", ".woff2",
    ".mp4", ".webm", ".pdf", ".txt", ".xml",
)

def _looks_like_asset(path: str) -> bool:
    return (
        path.startswith("/static/")
        or path.startswith("/assets/")
        or any(path.lower().endswith(ext) for ext in _ASSET_EXTS)
    )

def _is_bot(ua: str, extra_regex: Optional[str] = None) -> bool:
    if not ua:
        return False
    if DEFAULT_BOT_REGEX.search(ua):
        return True
    if extra_regex:
        try:
            return re.search(extra_regex, ua, re.IGNORECASE) is not None
        except re.error:
            pass
    return False

# ===== Helpers: URL, canonical, JSON-LD injection/dedup =======================

_STRIP_Q_PARAMS_PREFIX = ("utm_",)
_STRIP_Q_PARAMS_EXACT = {"v", "_force_inject", "_no_prerender", "_force_org", "gclid", "fbclid"}

def _sanitize_querystring(raw_qs: str) -> str:
    if not raw_qs:
        return ""
    pairs = parse_qsl(raw_qs, keep_blank_values=True)
    kept = []
    for k, v in pairs:
        kl = k.lower()
        if kl in _STRIP_Q_PARAMS_EXACT:
            continue
        if any(kl.startswith(pref) for pref in _STRIP_Q_PARAMS_PREFIX):
            continue
        kept.append((k, v))
    return ("?" + urlencode(kept)) if kept else ""

def _resolve_base_url(request: Optional[Request] = None) -> str:
    base = os.getenv("PUBLIC_BASE_URL", "").strip().rstrip("/")
    if base:
        return base
    if request:
        xf_proto = request.headers.get("x-forwarded-proto")
        xf_host = request.headers.get("x-forwarded-host")
        scheme = "https" if (xf_proto or "").split(",")[0].strip() == "https" else request.url.scheme
        host = (xf_host or request.url.netloc).split(",")[0].strip()
        return f"{scheme}://{host}"
    return "https://www.aizamo.com"

_CANONICAL_TAG_RE = re.compile(
    r'<link\s+rel=["\']canonical["\']\s+href=["\']([^"\']+)["\']\s*/?>',
    re.IGNORECASE,
)
def _inject_or_replace_canonical(html: str, canonical_url: str) -> str:
    if _CANONICAL_TAG_RE.search(html):
        return _CANONICAL_TAG_RE.sub(
            f'<link rel="canonical" href="{canonical_url}"/>', html, count=1
        )
    # insert before </head>
    idx = html.lower().find("</head>")
    tag = f'<link rel="canonical" href="{canonical_url}"/>'
    return (html[:idx] + tag + html[idx:]) if idx != -1 else (html + tag)

# Strip ANY existing FAQPage JSON-LD blocks to avoid duplicates
_FAQ_LD_RE = re.compile(
    r'<script[^>]*type=["\']application/ld\+json["\'][^>]*>\s*({.*?"@type"\s*:\s*"FAQPage".*?})\s*</script>',
    re.IGNORECASE | re.DOTALL,
)
def _strip_faq_jsonld(html: str) -> str:
    return _FAQ_LD_RE.sub("", html)

def _inject_jsonld_with_id(html: str, element_id: str, data: dict) -> str:
    script = f'<script id="{element_id}" type="application/ld+json">{json.dumps(data, ensure_ascii=False)}</script>'
    idx = html.lower().find("</head>")
    return (html[:idx] + script + html[idx:]) if idx != -1 else (html + script)

# ===== JSON-LD payload builders ==============================================

_FAQ_ITEMS: Sequence[dict] = [
    {"q": "What does AIzamo actually do?",
     "a": "We design and implement AI-powered automations for SMBs—workflow & CRM, finance automations, administrative automations, external & internal AI assistants/systems, SEO-optimized websites, lead nurturing across the pipeline, and cold email/calling automations—all tuned to your stack."},
    {"q": "Which tools can you integrate with?",
     "a": "HubSpot, Salesforce, Pipedrive, GoHighLevel, Mailchimp, Brevo, Airtable, Google Workspace, Microsoft 365, Slack, Notion, Shopify, Webflow/WordPress, Stripe, QuickBooks/Xero, Zapier/Make, and custom APIs. If it has an API, we can wire it up."},
    {"q": "Do we need to replace our CRM or website?",
     "a": "No. We integrate with what you have. If a swap would materially help, we’ll show the math and you decide."},
    {"q": "How do you price projects?",
     "a": "Automation packages at a fixed fee, plus optional monthly retainers for ongoing maintenance, monitoring, and iterative upgrades. After a free consultation and discovery, you’ll get a clear scope, timeline, and flat price."},
    {"q": "How do we contact you?",
     "a": "Phone: +1-403-800-3135 · Email: automate@aizamo.com · Facebook: facebook.com/aizamosolutions/ · Website: www.aizamo.com"},
    {"q": "What happens if something breaks?",
     "a": "We add monitoring/alerts and sensible fallbacks. On retainers, we handle fixes and iterations; otherwise, you can book ad-hoc support."},
    {"q": "Will you train our team and document the automations?",
     "a": "Absolutely. Every build ships with click-through docs, short Loom-style videos, and a handover session so your team can operate with confidence."},
    {"q": "Which industries do you serve?",
     "a": "Agencies, service businesses, real estate, e-commerce, professional services, B2B ops—anywhere repeatable workflows exist."},
    {"q": "Do you build custom models or use off-the-shelf?",
     "a": "We focus on custom solutions around your bottlenecks and add off-the-shelf components (LLM APIs, vector search, OCR, RPA) to prime the workflow for speed, cost, and maintainability."},
    {"q": "What kind of ROI can we expect?",
     "a": "Reduced manual hours, faster SLAs, fewer errors, better follow-ups. We set KPIs (time saved, conversion lift, error rate) and track them."},
]

def _faq_jsonld(page_url: str) -> dict:
    def _plain(s: str) -> str:
        return " ".join(str(s).split())
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "url": page_url,
        "mainEntity": [
            {
                "@type": "Question",
                "name": _plain(item["q"]),
                "acceptedAnswer": {"@type": "Answer", "text": _plain(item["a"])},
            }
            for item in _FAQ_ITEMS
        ],
    }

# ===== Middleware =============================================================

class PrerenderMiddleware(BaseHTTPMiddleware):
    """WHY: prerender bots fast; if slow/unavailable, inject canonical + FAQ JSON-LD for /resources/faq; de-dup JSON-LD."""

    def __init__(
        self,
        app: FastAPI,
        token: Optional[str],
        service_url: str = DEFAULT_PRERENDER_SERVICE,
        extra_bot_regex: Optional[str] = None,
        cache_seconds: int = 600,
    ) -> None:
        super().__init__(app)
        self.token = token
        self.service_url = service_url.rstrip("/")
        self.extra_bot_regex = extra_bot_regex
        self.cache_seconds = cache_seconds
        self.prerender_timeout = float(os.getenv("PRERENDER_TIMEOUT_SECONDS", "6"))  # cap external wait

    async def dispatch(self, request: Request, call_next):
        if request.method not in ("GET", "HEAD"):
            return await call_next(request)

        path = request.url.path
        if _looks_like_asset(path):
            return await call_next(request)

        accept = (request.headers.get("accept") or "*/*").lower()
        if not ("text/html" in accept or "*/*" in accept or "application/xhtml+xml" in accept or "text/*" in accept):
            return await call_next(request)

        ua = request.headers.get("user-agent", "")
        is_bot = _is_bot(ua, self.extra_bot_regex)

        # Bypass/force flags (for testing)
        bypass = (
            request.headers.get("x-prerender-bypass") == "1"
            or request.query_params.get("_no_prerender") == "1"
        )
        force_inject = (
            request.headers.get("x-force-inject") == "1"
            or request.query_params.get("_force_inject") == "1"
        )

        # Try prerender first (if token present, not bypassed)
        if self.token and not bypass and not force_inject and is_bot:
            xf_proto = request.headers.get("x-forwarded-proto")
            xf_host = request.headers.get("x-forwarded-host")
            scheme = "https" if (xf_proto or "").split(",")[0].strip() == "https" else request.url.scheme
            host = (xf_host or request.url.netloc).split(",")[0].strip()
            qs = _sanitize_querystring(request.url.query or "")
            target_url = f"{scheme}://{host}{path}{qs}"
            prerender_url = f"{self.service_url}/{target_url}"
            headers = {"X-Prerender-Token": self.token, "User-Agent": ua, "X-Original-URL": str(request.url)}
            try:
                timeout = httpx.Timeout(self.prerender_timeout)
                async with httpx.AsyncClient(timeout=timeout, follow_redirects=True) as client:
                    resp = await client.get(prerender_url, headers=headers)
                ct = (resp.headers.get("content-type") or "").lower()
                if resp.status_code == 200 and "text/html" in ct:
                    return HTMLResponse(
                        content=resp.text,
                        status_code=200,
                        headers={"Cache-Control": f"public, max-age={self.cache_seconds}", "X-SEO-Mode": "prerender"},
                    )
            except Exception:
                pass  # fall through

        # Injection for FAQ (forced or bot)
        if force_inject or (is_bot and path == "/resources/faq"):
            build_dir = os.getenv("BUILD_DIR", "build")
            index_path = os.path.join(build_dir, "index.html")
            if os.path.exists(index_path):
                base = _resolve_base_url(request)
                qs = _sanitize_querystring(request.url.query or "")
                canonical = f"{base}{path}"  # canonical w/o tracking
                page_url = f"{base}{path}{qs}" if qs else canonical
                try:
                    with open(index_path, "r", encoding="utf-8") as f:
                        html = f.read()
                    # 1) ensure correct canonical for this deep route
                    html = _inject_or_replace_canonical(html, canonical)
                    # 2) strip ANY existing FAQ JSON-LD (prevents duplicate)
                    html = _strip_faq_jsonld(html)
                    # 3) inject ONE FAQ JSON-LD with a fixed id
                    html = _inject_jsonld_with_id(html, "aizamo-faq-jsonld", _faq_jsonld(page_url))
                    return HTMLResponse(
                        content=html,
                        status_code=200,
                        headers={"Cache-Control": f"public, max-age={self.cache_seconds}", "X-SEO-Mode": "inject"},
                    )
                except Exception:
                    pass  # fall through

        # Pass through
        resp = await call_next(request)
        resp.headers.setdefault("X-SEO-Mode", "pass")
        return resp

# ===== Public endpoints: robots + sitemap + debug =============================

def apply_seo(app: FastAPI) -> None:
    token = os.getenv("PRERENDER_TOKEN")
    service_url = os.getenv("PRERENDER_SERVICE_URL", DEFAULT_PRERENDER_SERVICE)
    extra = os.getenv("PRERENDER_BOT_REGEX", None)
    cache_seconds = int(os.getenv("PRERENDER_CACHE_SECONDS", "600"))

    app.add_middleware(
        PrerenderMiddleware,
        token=token,
        service_url=service_url,
        extra_bot_regex=extra,
        cache_seconds=cache_seconds,
    )

    @app.get("/robots.txt", response_class=PlainTextResponse)
    async def robots_txt(request: Request) -> PlainTextResponse:
        base = _resolve_base_url(request)
        body = f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n"
        return PlainTextResponse(content=body, media_type="text/plain; charset=utf-8")

    @app.get("/sitemap.xml")
    async def sitemap_xml(request: Request) -> Response:
        # Prefer prebuilt static sitemap (generated at deploy)
        build_dir = os.getenv("BUILD_DIR", "build")
        static_sitemap = os.path.join(build_dir, "sitemap.xml")
        if os.path.exists(static_sitemap):
            return FileResponse(static_sitemap, media_type="application/xml", headers={"Cache-Control": "public, max-age=86400"})

        # Fallback list if static file missing
        base = _resolve_base_url(request)
        paths: Sequence[str] = (
            "/", "/get-started", "/pricing", "/about", "/case-studies",
            "/solutions", "/industries", "/resources", "/resources/faq",
        )
        now = datetime.now(timezone.utc).date().isoformat()
        urlset = [
            f"  <url><loc>{base}{p}</loc><changefreq>weekly</changefreq>"
            f"<priority>{'1.0' if p == '/' else '0.7'}</priority><lastmod>{now}</lastmod></url>"
            for p in paths
        ]
        xml = (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + "\n".join(urlset)
            + "\n</urlset>\n"
        )
        headers = {"Cache-Control": "public, max-age=86400"}
        return Response(content=xml, media_type="application/xml", headers=headers)

    @app.get("/__seo_debug")
    async def __seo_debug(request: Request):
        xf_proto = request.headers.get("x-forwarded-proto")
        xf_host = request.headers.get("x-forwarded-host")
        scheme = "https" if (xf_proto or "").split(",")[0].strip() == "https" else request.url.scheme
        host = (xf_host or request.url.netloc).split(",")[0].strip()
        accept = (request.headers.get("accept") or "*/*").lower()
        ua = request.headers.get("user-agent", "")
        return JSONResponse(
            {
                "path": request.url.path,
                "query": dict(request.query_params),
                "accept": accept,
                "ua": ua,
                "is_bot": _is_bot(ua, os.getenv("PRERENDER_BOT_REGEX")),
                "has_prerender_token": bool(os.getenv("PRERENDER_TOKEN")),
                "base_url": f"{scheme}://{host}",
                "build_dir": os.getenv("BUILD_DIR", "build"),
            }
        )
