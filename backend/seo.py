# File: backend/seo.py
from __future__ import annotations

import os
import re
from datetime import datetime, timezone
from typing import Optional, Sequence

import httpx
from fastapi import FastAPI, Request
from fastapi.responses import PlainTextResponse, Response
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
        path.startswith("/static/") or
        path.startswith("/assets/") or
        any(path.lower().endswith(ext) for ext in _ASSET_EXTS)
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

class PrerenderMiddleware(BaseHTTPMiddleware):
    def __init__(self, app: FastAPI, token: Optional[str], service_url: str = DEFAULT_PRERENDER_SERVICE, extra_bot_regex: Optional[str] = None, cache_seconds: int = 600) -> None:
        super().__init__(app)
        self.token = token
        self.service_url = service_url.rstrip("/")
        self.extra_bot_regex = extra_bot_regex
        self.cache_seconds = cache_seconds

    async def dispatch(self, request: Request, call_next):
        if request.method not in ("GET", "HEAD"):
            return await call_next(request)
        path = request.url.path
        if _looks_like_asset(path):
            return await call_next(request)
        accept = request.headers.get("accept", "")
        if "text/html" not in accept:
            return await call_next(request)
        ua = request.headers.get("user-agent", "")
        if not _is_bot(ua, self.extra_bot_regex) or not self.token:
            return await call_next(request)

        xf_proto = request.headers.get("x-forwarded-proto")
        xf_host = request.headers.get("x-forwarded-host")
        scheme = "https" if (xf_proto or "").split(",")[0].strip() == "https" else request.url.scheme
        host = (xf_host or request.url.netloc).split(",")[0].strip()
        query = f"?{request.url.query}" if request.url.query else ""
        target_url = f"{scheme}://{host}{path}{query}"

        prerender_url = f"{self.service_url}/{target_url}"
        headers = {"X-Prerender-Token": self.token, "User-Agent": ua, "X-Original-URL": str(request.url)}
        try:
            async with httpx.AsyncClient(timeout=25.0, follow_redirects=True) as client:
                resp = await client.get(prerender_url, headers=headers)
        except Exception:
            return await call_next(request)

        ct = resp.headers.get("content-type", "")
        if resp.status_code == 200 and "text/html" in ct:
            return HTMLResponse(content=resp.text, status_code=200, headers={"Cache-Control": f"public, max-age={self.cache_seconds}"})
        return await call_next(request)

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

def apply_seo(app: FastAPI) -> None:
    token = os.getenv("PRERENDER_TOKEN")
    service_url = os.getenv("PRERENDER_SERVICE_URL", DEFAULT_PRERENDER_SERVICE)
    extra = os.getenv("PRERENDER_BOT_REGEX", None)
    cache_seconds = int(os.getenv("PRERENDER_CACHE_SECONDS", "600"))

    app.add_middleware(PrerenderMiddleware, token=token, service_url=service_url, extra_bot_regex=extra, cache_seconds=cache_seconds)

    @app.get("/robots.txt", response_class=PlainTextResponse)
    async def robots_txt(request: Request) -> PlainTextResponse:
        base = _resolve_base_url(request)
        body = f"User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n"
        return PlainTextResponse(content=body, media_type="text/plain; charset=utf-8")

    @app.get("/sitemap.xml")
    async def sitemap_xml(request: Request) -> Response:
        build_dir = os.getenv("BUILD_DIR", "build")
        static_sitemap = os.path.join(build_dir, "sitemap.xml")
        if os.path.exists(static_sitemap):
            return FileResponse(static_sitemap, media_type="application/xml", headers={"Cache-Control": "public, max-age=86400"})

        base = _resolve_base_url(request)
        paths: Sequence[str] = ("/", "/get-started", "/pricing", "/about", "/case-studies", "/solutions", "/industries", "/resources", "/resources/faq")
        now = datetime.now(timezone.utc).date().isoformat()
        urlset = [f"  <url><loc>{base}{p}</loc><changefreq>weekly</changefreq><priority>{'1.0' if p == '/' else '0.7'}</priority><lastmod>{now}</lastmod></url>" for p in paths]
        xml = ('<?xml version="1.0" encoding="UTF-8"?>\n' '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urlset) + "\n</urlset>\n")
        headers = {"Cache-Control": "public, max-age=86400"}
        return Response(content=xml, media_type="application/xml", headers=headers)
