# File: backend/main.py
# WHY comments: explain only decisions impacting deploy/caching/security.

from fastapi import FastAPI, APIRouter, HTTPException, BackgroundTasks, Request
from fastapi.responses import JSONResponse, PlainTextResponse, RedirectResponse, HTMLResponse
from fastapi.staticfiles import StaticFiles
from starlette.middleware.cors import CORSMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from starlette.responses import FileResponse  # WHY: serve SPA index.html on deep-link 404s

try:
    # Trust X-Forwarded-* on Heroku
    from uvicorn.middleware.proxy_headers import ProxyHeadersMiddleware
except Exception:
    from starlette.middleware.proxy_headers import ProxyHeadersMiddleware  # type: ignore

from starlette.middleware.httpsredirect import HTTPSRedirectMiddleware
from starlette.middleware.trustedhost import TrustedHostMiddleware

from dotenv import load_dotenv
import os
import logging
import uuid
from datetime import datetime
from zoneinfo import ZoneInfo
from typing import List, Optional, Dict, Any

from pydantic import BaseModel, Field, EmailStr, validator
import httpx
from phonenumbers import (
    PhoneNumberFormat as _PN_FMT,
    NumberParseException as _PN_EX,
    parse as _pn_parse,
    is_valid_number as _pn_is_valid,
    format_number as _pn_format,
)
import smtplib
from email.mime.text import MIMEText
from email.utils import formataddr
from starlette.concurrency import run_in_threadpool

# ── Env ──────────────────────────────────────────────────────────────────────────────────────────
load_dotenv()

EMAILJS_SERVICE_ID = os.getenv("EMAILJS_SERVICE_ID", "")
EMAILJS_TEMPLATE_ID = os.getenv("EMAILJS_TEMPLATE_ID", "")
EMAILJS_PUBLIC_KEY = os.getenv("EMAILJS_PUBLIC_KEY", "")
EMAILJS_PRIVATE_KEY = os.getenv("EMAILJS_PRIVATE_KEY", "")
EMAILJS_ORIGIN = os.getenv("EMAILJS_ORIGIN", "")
EMAIL_DEBUG_SYNC = os.getenv("EMAIL_DEBUG_SYNC", "false").lower() in {"1", "true", "yes"}

SMTP_SERVER = os.getenv("SMTP_SERVER", "")
SMTP_PORT = int(os.getenv("SMTP_PORT", "0") or 0)
SMTP_USERNAME = os.getenv("SMTP_USERNAME", "")
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")
SMTP_SECURITY = (os.getenv("SMTP_SECURITY", "").lower() or "").strip()  # "ssl" | "tls" | ""
FROM_EMAIL = os.getenv("FROM_EMAIL", "")
TO_EMAIL = os.getenv("TO_EMAIL", "")

LOCAL_TZ = os.getenv("LOCAL_TZ", "Europe/Moscow")
PHONE_DEFAULT_REGION = os.getenv("PHONE_DEFAULT_REGION", "US")

# CRA/Vite build dir produced by Heroku postbuild script
BUILD_DIR = os.getenv("BUILD_DIR", "build")

# Prerender.io configuration
PRERENDER_TOKEN = os.getenv("PRERENDER_TOKEN", "3wbm7Ytx23WWbogKAb5j")

# ── App ─────────────────────────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="AIzamo AI Solutions",
    description="Full-Stack Website - AIzamo AI Solutions",
    version="1.4.3",
)
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

# ── Prerender.io Middleware ─────────────────────────────────────────────────────────────────────
class PrerenderMiddleware(BaseHTTPMiddleware):
    """
    WHY: Prerender.io serves fully rendered HTML to search engine bots and social media crawlers
    while serving the normal React SPA to human users. This ensures perfect SEO without changing
    the user experience.
    """
    
    def __init__(self, app, token: str):
        super().__init__(app)
        self.token = token
        # Common bot user agents that need pre-rendered content
        self.bot_user_agents = [
            # Standard search engines and social media
            'googlebot', 'bingbot', 'facebookexternalhit', 'twitterbot', 'rogerbot', 
            'linkedinbot', 'embedly', 'quora link preview', 'showyoubot', 'outbrain', 
            'pinterest', 'developers.google.com', 'slackbot', 'vkshare', 'w3c_validator', 
            'redditbot', 'applebot', 'whatsapp', 'flipboard', 'tumblr', 'bitlybot', 
            'skypeuripreview', 'nuzzel', 'discordbot', 'google page speed', 'qwantify',
            'pinterestbot', 'bitrix link preview', 'xing-contenttabreceiver', 
            'chrome-lighthouse',
            
            # AI Crawlers - Add these new ones
            'gptbot', 'chatgpt-user', 'openai/chatgpt', 'anthropic/claude', 'anthropic-ai',
            'google-extended', 'googleother', 'perplexitybot', 'perplexity', 'cohere-ai',
            'cohere', 'cohere-crawler', 'ccbot', 'diffbot', 'airesearchbot', 'research-crawler',
            'baiduspider-ai', 'bytespider', 'huggingfacebot', 'you-bot', 'neevabot',
            
            # Generic AI assistant patterns to catch various tools
            'claude-web', 'anthropic', 'openai', 'ai-assistant', 'assistant', 'bot',
            'crawler', 'scraper', 'fetch', 'spider'
        ]

    async def dispatch(self, request, call_next):
        # Skip prerendering for API routes, assets, and non-GET requests
        if (request.url.path.startswith('/api') or 
            request.method != 'GET' or
            self._is_asset_request(request.url.path)):
            return await call_next(request)

        user_agent = request.headers.get('user-agent', '').lower()
        
        # Check if request is from a bot that needs pre-rendered content
        is_bot = any(bot in user_agent for bot in self.bot_user_agents)
        
        if is_bot and self.token:
            try:
                # Request pre-rendered content from Prerender.io
                url = str(request.url)
                prerender_url = f"https://service.prerender.io/{url}"
                headers = {
                    'X-Prerender-Token': self.token,
                    'User-Agent': 'Prerender (+https://prerender.io/)'
                }
                
                async with httpx.AsyncClient(timeout=30.0) as client:
                    response = await client.get(prerender_url, headers=headers)
                    
                    if response.status_code == 200:
                        logger.info(f"Prerender.io: served pre-rendered content for {user_agent}")
                        return HTMLResponse(
                            content=response.text,
                            status_code=200,
                            headers={
                                'Content-Type': 'text/html; charset=utf-8',
                                'Cache-Control': 'public, max-age=3600'  # Cache for 1 hour
                            }
                        )
                    else:
                        logger.warning(f"Prerender.io returned status {response.status_code}")
                        
            except Exception as e:
                logger.error(f"Prerender.io failed: {e}")
        
        # Fallback to normal response for humans and when prerender fails
        return await call_next(request)
    
    def _is_asset_request(self, path: str) -> bool:
        """Check if the request is for a static asset that doesn't need prerendering"""
        asset_extensions = (
            '.js', '.css', '.png', '.jpg', '.jpeg', '.svg', '.ico', '.webmanifest', 
            '.json', '.map', '.txt', '.xml', '.pdf', '.woff', '.woff2', '.ttf', 
            '.eot', '.mp4', '.webm', '.gif'
        )
        return (path.startswith('/static/') or 
                path.startswith('/assets/') or 
                any(path.endswith(ext) for ext in asset_extensions))

# ── Models ──────────────────────────────────────────────────────────────────────────────────────
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactFormSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    firstName: str = Field(..., min_length=1, max_length=100)
    lastName: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    company: Optional[str] = Field(None, max_length=200)
    phone: Optional[str] = Field(None, max_length=32)
    service: str = Field(..., min_length=1)
    message: str = Field(..., min_length=2, max_length=2000)
    # NEW: capture discovery + investment range
    hearAbout: Optional[str] = Field(None, max_length=200)
    budget: Optional[str] = Field(None, max_length=100)
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = Field(default="new")

    @validator("phone", pre=True)
    def format_phone(cls, v):
        if not v or not str(v).strip():
            return None
        s = str(v).strip()
        try:
            pn = _pn_parse(s, None if s.startswith("+") else PHONE_DEFAULT_REGION)
            if _pn_is_valid(pn):
                return _pn_format(pn, _PN_FMT.INTERNATIONAL)
        except _PN_EX:
            pass
        return s

class ContactFormCreate(BaseModel):
    firstName: str = Field(..., min_length=1, max_length=100)
    lastName: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    company: Optional[str] = Field(None, max_length=200)
    phone: Optional[str] = Field(None, max_length=32)
    service: str = Field(..., min_length=1)
    message: str = Field(..., min_length=2, max_length=2000)
    # NEW: allow optional hearAbout + budget from client
    hearAbout: Optional[str] = Field(None, max_length=200)
    budget: Optional[str] = Field(None, max_length=100)

    @validator("phone", pre=True)
    def format_phone(cls, v):
        if not v or not str(v).strip():
            return None
        s = str(v).strip()
        try:
            pn = _pn_parse(s, None if s.startswith("+") else PHONE_DEFAULT_REGION)
            if _pn_is_valid(pn):
                return _pn_format(pn, _PN_FMT.INTERNATIONAL)
        except _PN_EX:
            pass
        return s

class ContactFormResponse(BaseModel):
    success: bool
    message: str
    contact_id: Optional[str] = None

# ── Helpers ─────────────────────────────────────────────────────────────────────────────────────
def _now_local_str() -> str:
    now_utc = datetime.now(ZoneInfo("UTC"))
    try:
        tz = ZoneInfo(LOCAL_TZ)
    except Exception:
        tz = ZoneInfo("UTC")
    return now_utc.astimezone(tz).strftime("%Y-%m-%d %H:%M:%S %Z")

async def parse_contact_request(request: Request) -> ContactFormCreate:
    ct = request.headers.get("content-type", "").lower()
    if "application/json" in ct:
        data = await request.json()
    else:
        form = await request.form()
        data = {
            k: form.get(k)
            for k in (
                "firstName",
                "lastName",
                "email",
                "company",
                "phone",
                "service",
                "message",
                "hearAbout",  # NEW
                "budget",     # NEW
            )
        }
    try:
        return ContactFormCreate(**data)
    except Exception as e:
        raise HTTPException(status_code=422, detail=f"Invalid contact payload: {e}")

def _phone_to_e164(phone: Optional[str]) -> Optional[str]:
    if not phone:
        return None
    try:
        pn = _pn_parse(phone, None if str(phone).startswith("+") else PHONE_DEFAULT_REGION)
        if _pn_is_valid(pn):
            return _pn_format(pn, _PN_FMT.E164)
    except _PN_EX:
        pass
    return None

# ── Email: EmailJS → SMTP fallback ─────────────────────────────────────────────────────────────
def _emailjs_config_ok() -> bool:
    if not (EMAILJS_SERVICE_ID and EMAILJS_TEMPLATE_ID and EMAILJS_PUBLIC_KEY):
        logger.error("EmailJS needs SERVICE_ID, TEMPLATE_ID, and PUBLIC_KEY")
        return False
    return True

async def _emailjs_send(template_params: Dict[str, Any]) -> bool:
    if not _emailjs_config_ok():
        return False
    payload: Dict[str, Any] = {
        "service_id": EMAILJS_SERVICE_ID,
        "template_id": EMAILJS_TEMPLATE_ID,
        "user_id": EMAILJS_PUBLIC_KEY,  # required by EmailJS
        "template_params": template_params,
    }
    if EMAILJS_PRIVATE_KEY:
        payload["accessToken"] = EMAILJS_PRIVATE_KEY
    headers = {"Content-Type": "application/json"}
    if EMAILJS_ORIGIN:
        headers["Origin"] = EMAILJS_ORIGIN
    try:
        async with httpx.AsyncClient(timeout=20.0) as client:
            r = await client.post("https://api.emailjs.com/api/v1.0/email/send", json=payload, headers=headers)
        if r.status_code in (200, 202):
            logger.info("EmailJS: email accepted")
            return True
        logger.error(f"EmailJS failed [{r.status_code}]: {r.text}")
        return False
    except Exception as e:
        logger.error(f"EmailJS exception: {e}")
        return False

def _smtp_send_sync(subject: str, body: str) -> bool:
    if not (SMTP_SERVER and SMTP_PORT and SMTP_USERNAME and SMTP_PASSWORD and FROM_EMAIL and TO_EMAIL):
        return False
    msg = MIMEText(body, "plain", "utf-8")
    msg["Subject"] = subject
    msg["From"] = formataddr(("AIzamo", FROM_EMAIL))
    msg["To"] = TO_EMAIL
    try:
        if SMTP_SECURITY == "ssl":
            with smtplib.SMTP_SSL(SMTP_SERVER, SMTP_PORT, timeout=20) as s:
                s.login(SMTP_USERNAME, SMTP_PASSWORD)
                s.sendmail(FROM_EMAIL, [TO_EMAIL], msg.as_string())
        else:
            with smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=20) as s:
                s.ehlo()
                if SMTP_SECURITY == "tls":
                    s.starttls()
                s.login(SMTP_USERNAME, SMTP_PASSWORD)
                s.sendmail(FROM_EMAIL, [TO_EMAIL], msg.as_string())
        logger.info("SMTP: email sent")
        return True
    except Exception as e:
        logger.error(f"SMTP exception: {e}")
        return False

async def _smtp_send(subject: str, body: str) -> bool:
    return await run_in_threadpool(_smtp_send_sync, subject, body)

async def send_email(contact: ContactFormSubmission) -> bool:
    subject = f"New Contact – {contact.firstName} {contact.lastName} ({contact.service})"
    e164 = _phone_to_e164(contact.phone)
    if e164:
        logger.info(f"Contact phone E.164 (backend-only): {e164}")

    lines = [
        f"Time: {_now_local_str()}",
        f"Name: {contact.firstName} {contact.lastName}",
        f"Email: {contact.email}",
        f"Phone: {contact.phone or ''}",
        f"Company: {contact.company or ''}",
        f"Service: {contact.service}",
        f"Investment Range: {contact.budget or ''}",   # NEW
        f"How did you discover us: {contact.hearAbout or ''}",
        "",
        "Message:",
        contact.message,
    ]
    body = "\n".join(lines)

    try:
        ok = await _emailjs_send(
            {
                "name": f"{contact.firstName} {contact.lastName}".strip(),
                "company": contact.company or "",
                "service": contact.service,
                "email": contact.email,
                "phone": contact.phone or "",
                "time": _now_local_str(),
                "message": contact.message,
                "hear_about": contact.hearAbout or "",
                "budget": contact.budget or "",           # NEW
            }
        )
    except Exception as e:
        logger.error(f"EmailJS exception: {e}")
        ok = False

    if ok:
        return True

    try:
        if await _smtp_send(subject, body):
            return True
    except Exception as e:
        logger.error(f"SMTP exception: {e}")

    logger.error("All email transports failed (EmailJS + SMTP)")
    return False

# ── API Routes ──────────────────────────────────────────────────────────────────────────────────
@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow().isoformat()}

@api_router.get("/version")
async def version():
    return {
        "release": os.getenv("HEROKU_RELEASE_VERSION"),
        "commit": os.getenv("HEROKU_SLUG_COMMIT"),
        "time": datetime.utcnow().isoformat() + "Z",
    }

@api_router.post("/contact", response_model=ContactFormResponse)
async def submit_contact_form(request: Request, background_tasks: BackgroundTasks):
    contact_data = await parse_contact_request(request)
    contact_submission = ContactFormSubmission(**contact_data.dict())

    email_available = _emailjs_config_ok() or (
        SMTP_SERVER and SMTP_PORT and SMTP_USERNAME and SMTP_PASSWORD and FROM_EMAIL and TO_EMAIL
    )
    if not email_available:
        logger.error("No email transport configured (EmailJS misconfigured and SMTP missing)")
        raise HTTPException(status_code=500, detail="Email service unavailable")

    if EMAIL_DEBUG_SYNC:
        ok = await send_email(contact_submission)
        if not ok:
            raise HTTPException(status_code=500, detail="Email send failed (see logs)")
    else:
        background_tasks.add_task(send_email, contact_submission)

    logger.info(f"Contact form submitted: {contact_submission.email}")
    return ContactFormResponse(
        success=True,
        message="Thank you for your message! We'll get back to you soon.",
        contact_id=contact_submission.id,
    )

@api_router.get("/test-emailjs")
async def test_emailjs_get():
    if not _emailjs_config_ok():
        return JSONResponse({"error": "EmailJS not configured (service/template/public key)"}, status_code=500)
    payload: Dict[str, Any] = {
        "service_id": EMAILJS_SERVICE_ID,
        "template_id": EMAILJS_TEMPLATE_ID,
        "user_id": EMAILJS_PUBLIC_KEY,
        "template_params": {
            "name": "Test User",
            "email": "test@aizamo.com",
            "message": "Server test /api/test-emailjs",
            "time": _now_local_str(),
            "hear_about": "Test Source",
            "budget": "Under $2,500",  # NEW smoke value
        },
    }
    if EMAILJS_PRIVATE_KEY:
        payload["accessToken"] = EMAILJS_PRIVATE_KEY
    headers = {"Content-Type": "application/json"}
    if EMAILJS_ORIGIN:
        headers["Origin"] = EMAILJS_ORIGIN
    async with httpx.AsyncClient(timeout=20.0) as client:
        r = await client.post("https://api.emailjs.com/api/v1.0/email/send", json=payload, headers=headers)
    return JSONResponse({"status": r.status_code, "body": r.text}, status_code=r.status_code)
    

@api_router.get("/test-smtp")
async def test_smtp():
    ok = await _smtp_send("SMTP Test", f"SMTP test at {_now_local_str()}")
    if not ok:
        raise HTTPException(status_code=500, detail="SMTP send failed (check logs)")
    return {"ok": True}

# Test endpoint for prerender functionality
@api_router.get("/test-prerender")
async def test_prerender():
    return {
        "prerender_token_configured": bool(PRERENDER_TOKEN),
        "message": "Prerender.io middleware is active. Bots will receive pre-rendered content."
    }

_status_checks: List[StatusCheck] = []

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    obj = StatusCheck(client_name=input.client_name)
    _status_checks.append(obj)
    return obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    return _status_checks

# Mount API
app.include_router(api_router)

# ── CORS / Middleware / Security ───────────────────────────────────────────────────────────────
_allowed = os.getenv("ALLOWED_ORIGINS", "*")
origins = ["*"] if _allowed == "*" else [o.strip() for o in _allowed.split(",") if o.strip()]
allow_creds = False if origins == ["*"] else True
app.add_middleware(
    CORSMiddleware,
    allow_credentials=allow_creds,
    allow_origins=origins,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(ProxyHeadersMiddleware)   # trust Heroku proxy
app.add_middleware(HTTPSRedirectMiddleware)  # force https

# Allow your apex/www + any herokuapp.com app
app.add_middleware(
    TrustedHostMiddleware,
    allowed_hosts=["aizamo.com", "www.aizamo.com", "*.herokuapp.com"]
)

# Add Prerender.io middleware (should be added AFTER other middleware)
# WHY: Last-added middleware handles requests first in Starlette; bots get pre-rendered HTML early
if PRERENDER_TOKEN:
    app.add_middleware(PrerenderMiddleware, token=PRERENDER_TOKEN)
    logger.info("✅ Prerender.io middleware enabled")
else:
    logger.warning("⚠️ PRERENDER_TOKEN not configured; bots will receive React shell")

# Request hardening + caching policy
SUSPECT_PREFIXES = ("/.", "/wp-", "/wp/", "/xmlrpc.php", "/telescope")
SUSPECT_EXACT = {"/.git", "/.git/config", "/.env", "/info.php", "/phpinfo.php"}
SUSPECT_EXTS = (".php", ".phps", ".bak", ".env", ".git", ".sql")

def _is_suspicious_path(request: Request) -> bool:
    p = request.url.path.lower()
    if any(p.startswith(pref) for pref in SUSPECT_PREFIXES):
        return True
    if p in SUSPECT_EXACT:
        return True
    if any(p.endswith(ext) for ext in SUSPECT_EXTS):
        return True
    if "rest_route=" in request.url.query.lower():
        return True
    return False

@app.middleware("http")
async def hardening_middleware(request: Request, call_next):
    if _is_suspicious_path(request):
        return PlainTextResponse("Not found", status_code=404)

    resp = await call_next(request)

    # NO-CACHE for HTML so the shell updates immediately after deploy
    ctype = resp.headers.get("content-type", "").lower()
    if "text/html" in ctype:
        resp.headers["Cache-Control"] = "no-store, must-revalidate"

    # Strict transport only when actually on https to avoid local dev warnings
    if request.headers.get("x-forwarded-proto", request.url.scheme) == "https":
        resp.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains; preload"
    resp.headers["X-Content-Type-Options"] = "nosniff"
    resp.headers["X-Frame-Options"] = "DENY"
    resp.headers["Referrer-Policy"] = "no-referrer-when-downgrade"

    # Long-cache immutable static assets (hashed filenames)
    p = request.url.path
    if p.startswith("/static/") or p.startswith("/assets/") or p.startswith("/favicon") or p.endswith(
        (".css", ".js", ".png", ".jpg", ".jpeg", ".svg", ".ico", ".webmanifest", ".txt", ".json")
    ):
        resp.headers.setdefault("Cache-Control", "public, max-age=31536000, immutable")

    return resp

# ── SPA 404 fallback (serve index.html on client-side routes) ─────────────────────────────────
_ASSET_EXTS = (
    ".js", ".css", ".png", ".jpg", ".jpeg", ".svg", ".ico",
    ".webmanifest", ".json", ".map", ".txt", ".xml", ".pdf",
    ".woff", ".woff2", ".ttf", ".eot", ".mp4", ".webm", ".gif",
)

def _looks_like_asset(path: str) -> bool:
    return (
        path.startswith("/static/")
        or path.startswith("/assets/")
        or any(path.endswith(ext) for ext in _ASSET_EXTS)
    )

@app.middleware("http")
async def spa_index_fallback(request: Request, call_next):
    """
    WHY: When a user visits a deep link (e.g., /industries/real-estate) directly,
    the server would 404. For non-API, non-asset GETs that accept HTML, return the
    SPA shell (index.html) so React Router can render the page client-side.
    """
    response = await call_next(request)

    if (
        response.status_code == 404
        and request.method == "GET"
        and "text/html" in (request.headers.get("accept", "").lower())
        and not request.url.path.startswith("/api")
        and not _looks_like_asset(request.url.path or "/")
    ):
        index_path = os.path.join(BUILD_DIR, "index.html")
        if os.path.exists(index_path):
            html = FileResponse(index_path, media_type="text/html")
            # Keep HTML shell uncached so deploys show immediately
            html.headers.setdefault("Cache-Control", "no-store, must-revalidate")
            return html

    return response

# ── Health + Static ─────────────────────────────────────────────────────────────────────────────
@app.get("/healthz")
async def healthz():
    return {"ok": True}

# Serve SPA build (mounted last so API routes take precedence)
if os.path.exists(BUILD_DIR):
    app.mount("/", StaticFiles(directory=BUILD_DIR, html=True), name="client")
    logger.info(f"✅ Mounted static site at / (dir={BUILD_DIR})")
else:
    logger.warning(f"⚠️ Build directory not found ({BUILD_DIR}); API-only mode)")

# Local dev entry
if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)