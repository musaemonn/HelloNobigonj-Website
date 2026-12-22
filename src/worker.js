const SETUP_HASH = "19c914ce4f2ac98c348f68446c41ed4b31083a806dda749062e107b6b87e4f2c"; // একবার ব্যবহারযোগ্য সেটআপ লিংকের হ্যাশ
import { DEFAULTS, INFO, CATS, GROUPS, PAGES } from "./data.js";
import * as R from "./render.js";
const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS settings (k TEXT PRIMARY KEY, v TEXT)",
  "CREATE TABLE IF NOT EXISTS images (id TEXT PRIMARY KEY, mime TEXT, data TEXT, created TEXT)",
  "CREATE TABLE IF NOT EXISTS posts (id INTEGER PRIMARY KEY AUTOINCREMENT, cat TEXT, title TEXT, body TEXT, image TEXT, video TEXT, date TEXT, published INTEGER DEFAULT 1, created TEXT)",
  "CREATE INDEX IF NOT EXISTS ip ON posts (cat, published, date)",
  "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, expires INTEGER)",
  "CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, reach TEXT, topic TEXT, msg TEXT, created TEXT)",
  "CREATE TABLE IF NOT EXISTS tries (ip TEXT, t INTEGER)"
];
let ready;
const init = db => ready ||= db.batch(SCHEMA.map(s => db.prepare(s))).catch(e => { ready = null; throw e; });
const enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rand = n => hex(crypto.getRandomValues(new Uint8Array(n))), sha = async s => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
async function hashPw(pw, salt) { const k = await crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"]); return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 100000, hash: "SHA-256" }, k, 256)); }
const same = (a, b) => { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return !d; };
const SEC = { "x-content-type-options": "nosniff", "referrer-policy": "strict-origin-when-cross-origin", "x-frame-options": "DENY" };
const J = (d, status = 200, h = {}) => new Response(JSON.stringify(d), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...SEC, ...h } });
const H = (s, status = 200) => new Response(s, { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-cache", ...SEC } });
const get = async (db, k) => (await db.prepare("SELECT v FROM settings WHERE k=?").bind(k).first())?.v;
const put = (db, k, v) => db.prepare("INSERT INTO settings (k,v) VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v").bind(k, v).run();
async function site(db) { const v = await get(db, "site"), s = v ? JSON.parse(v) : {}; return { slides: s.slides || DEFAULTS.slides, ads: s.ads || DEFAULTS.ads, boxTop: s.boxTop || DEFAULTS.boxTop, boxTile: s.boxTile || DEFAULTS.boxTile, faces: s.faces || [], events: s.events || [], founder: { ...DEFAULTS.founder, ...s.founder }, contact: { ...DEFAULTS.contact, ...s.contact } }; }
const LIST = "SELECT id,cat,title,image,date FROM posts WHERE cat=? AND published=1 ORDER BY date DESC, id DESC LIMIT ? OFFSET ?";
const list = async (db, cat, n, off = 0) => (await db.prepare(LIST).bind(cat, n, off).all()).results;
const str = (v, n) => String(v ?? "").trim().slice(0, n);
const COOKIE = "hn_admin";
const setCookie = (t, age) => ({ "set-cookie": `${COOKIE}=${t}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${age}` });

async function api(req, db, path, url) {
  const m = req.method;
  if (path.startsWith("img/") && m === "GET") {
    const r = await db.prepare("SELECT mime,data FROM images WHERE id=?").bind(path.slice(4)).first();
    if (!r) return new Response("not found", { status: 404 });
    return new Response(Uint8Array.from(atob(r.data), c => c.charCodeAt(0)), { headers: { "content-type": r.mime, "cache-control": "public, max-age=31536000, immutable", ...SEC } });
  }
  if (m !== "GET") { const o = req.headers.get("origin"); if (o && o !== url.origin) return J({ error: "অনুমতি নেই" }, 403); }
  let d = {}; if (m === "POST" || m === "PUT") { try { d = await req.json(); } catch { return J({ error: "ভুল তথ্য" }, 400); } }
  const token = (req.headers.get("cookie") || "").match(new RegExp(COOKIE + "=([a-f0-9]+)"))?.[1];
  const logged = token && (await db.prepare("SELECT expires FROM sessions WHERE token=?").bind(await sha(token)).first())?.expires > Date.now();
  const login = async () => { const t = rand(32); await db.batch([db.prepare("DELETE FROM sessions WHERE expires<?").bind(Date.now()), db.prepare("INSERT INTO sessions VALUES (?,?)").bind(await sha(t), Date.now() + 30 * 864e5)]); return J({ ok: true }, 200, setCookie(t, 30 * 86400)); };
  const savePw = async pw => { const s = rand(16); await put(db, "pw", s + ":" + await hashPw(pw, s)); await db.prepare("DELETE FROM sessions").run(); };

  if (path === "contact" && m === "POST") {
    if (d.website) return J({ ok: true });
    const v = [str(d.name, 80), str(d.reach, 120), str(d.topic, 40), str(d.msg, 2000)]; if (!v[0] || !v[1] || !v[3]) return J({ error: "সব ঘর পূরণ করুন।" }, 400);
    const ip = "c:" + (req.headers.get("cf-connecting-ip") || "x"), t = Date.now();
    await db.prepare("DELETE FROM tries WHERE t<?").bind(t - 9e5).run();
    if ((await db.prepare("SELECT COUNT(*) n FROM tries WHERE ip=?").bind(ip).first()).n >= 4) return J({ error: "একটু পরে আবার চেষ্টা করুন।" }, 429);
    await db.batch([db.prepare("INSERT INTO tries VALUES (?,?)").bind(ip, t), db.prepare("INSERT INTO messages (name,reach,topic,msg,created) VALUES (?,?,?,?,?)").bind(...v, new Date(t + 216e5).toISOString().slice(0, 16).replace("T", " "))]);
    return J({ ok: true });
  }
  if (path === "status") return J({ setup: !await get(db, "pw"), logged: !!logged });
  if ((path === "login" || path === "setup") && m === "POST") {
    const ip = req.headers.get("cf-connecting-ip") || "x", t = Date.now();
    await db.prepare("DELETE FROM tries WHERE t<?").bind(t - 9e5).run();
    if ((await db.prepare("SELECT COUNT(*) n FROM tries WHERE ip=?").bind(ip).first()).n >= 8) return J({ error: "অনেকবার ভুল হয়েছে। ১৫ মিনিট পর চেষ্টা করুন।" }, 429);
    await db.prepare("INSERT INTO tries VALUES (?,?)").bind(ip, t).run();
    const cur = await get(db, "pw"), pw = String(d.password || "");
    if (path === "setup") {
      if (cur) return J({ error: "পাসওয়ার্ড আগেই সেট করা আছে।" }, 400);
      if (!same(await sha(String(d.code || "")), SETUP_HASH)) return J({ error: "সেটআপ লিংকটি সঠিক নয়।" }, 403);
      if (pw.length < 8) return J({ error: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দিন।" }, 400);
      await savePw(pw);
    } else { const [s, h] = (cur || ":").split(":"); if (!h || !same(await hashPw(pw, s), h)) return J({ error: "পাসওয়ার্ড ঠিক হয়নি।" }, 401); }
    await db.prepare("DELETE FROM tries WHERE ip=?").bind(ip).run();
    return login();
  }
  if (!logged) return J({ error: "আবার লগইন করুন।" }, 401);
  if (path === "logout" && m === "POST") { await db.prepare("DELETE FROM sessions WHERE token=?").bind(await sha(token)).run(); return J({ ok: true }, 200, setCookie("", 0)); }
  if (path === "password" && m === "POST") { const pw = String(d.password || ""); if (pw.length < 8) return J({ error: "পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের দিন।" }, 400); await savePw(pw); return login(); }
  if (path === "image" && m === "POST") {
    const x = String(d.data || "").match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!x) return J({ error: "ছবিটি পড়া যায়নি।" }, 400); if (x[2].length > 1400000) return J({ error: "ছবি অনেক বড়।" }, 400);
    const id = rand(10); await db.prepare("INSERT INTO images VALUES (?,?,?,?)").bind(id, x[1], x[2], new Date().toISOString()).run(); return J({ url: "/api/img/" + id });
  }
  if (path === "site") {
    if (m === "GET") return J(await site(db));
    if (m === "PUT") {
      const s = await site(db);
      if (Array.isArray(d.slides)) s.slides = d.slides.slice(0, 6).map(x => ({ title: str(x.title, 80), text: str(x.text, 140), image: R.safeUrl(x.image), link: R.safeUrl(x.link) })).filter(x => x.image);
      const ad = x => ({ title: str(x.title, 80), text: str(x.text, 120), image: R.safeUrl(x.image), link: x.link === "whatsapp" ? "whatsapp" : R.safeUrl(x.link), tone: str(x.tone, 8) });
      if (Array.isArray(d.ads)) s.ads = d.ads.slice(0, 8).map(ad).filter(x => x.title || x.image);
      if (d.boxTop) s.boxTop = ad(d.boxTop);
      if (d.boxTile) s.boxTile = ad(d.boxTile);
      if (Array.isArray(d.faces)) s.faces = d.faces.slice(0, 100).map(x => ({ name: str(x.name, 80), role: str(x.role, 100), org: str(x.org, 120), group: GROUPS[x.group] ? x.group : "other", photo: R.safeUrl(x.photo), link: R.safeUrl(x.link), paid: !!x.paid })).filter(x => x.name);
      if (Array.isArray(d.events)) s.events = d.events.slice(0, 20).map(x => ({ cat: CATS[x.cat] ? x.cat : "community", title: str(x.title, 140), a: str(x.a, 50), b: str(x.b, 50), sa: str(x.sa, 30), sb: str(x.sb, 30), date: /^\d{4}-\d\d-\d\d$/.test(x.date) ? x.date : R.today(), time: str(x.time, 40), place: str(x.place, 100), note: str(x.note, 500), image: R.safeUrl(x.image), link: R.safeUrl(x.link), on: !!x.on })).filter(x => x.title);
      if (d.founder) s.founder = { name: str(d.founder.name, 60), role: str(d.founder.role, 100), photo: R.safeUrl(d.founder.photo), message: str(d.founder.message, 1200) };
      if (d.contact) s.contact = { whatsapp: str(d.contact.whatsapp, 20).replace(/\D/g, ""), facebook: R.safeUrl(d.contact.facebook), youtube: R.safeUrl(d.contact.youtube) };
      await put(db, "site", JSON.stringify(s)); return J({ ok: true });
    }
  }
  if (path === "messages" && m === "GET") return J((await db.prepare("SELECT * FROM messages ORDER BY id DESC LIMIT 200").all()).results);
  const mid = path.match(/^messages\/(\d+)$/)?.[1]; if (mid && m === "DELETE") { await db.prepare("DELETE FROM messages WHERE id=?").bind(mid).run(); return J({ ok: true }); }
  if (path === "posts" && m === "GET") return J((await db.prepare("SELECT * FROM posts ORDER BY date DESC, id DESC LIMIT 300").all()).results);
  const pid = path.match(/^posts\/(\d+)$/)?.[1];
  if ((path === "posts" && m === "POST") || (pid && m === "PUT")) {
    if (!CATS[d.cat]) return J({ error: "বিভাগ বেছে নিন।" }, 400); if (!str(d.title, 200)) return J({ error: "শিরোনাম লিখুন।" }, 400);
    const v = [d.cat, str(d.title, 200), str(d.body, 20000), R.safeUrl(d.image), R.safeUrl(d.video), /^\d{4}-\d\d-\d\d$/.test(d.date) ? d.date : new Date(Date.now() + 216e5).toISOString().slice(0, 10), d.published ? 1 : 0];
    if (pid) { await db.prepare("UPDATE posts SET cat=?,title=?,body=?,image=?,video=?,date=?,published=? WHERE id=?").bind(...v, pid).run(); return J({ ok: true, id: +pid }); }
    const r = await db.prepare("INSERT INTO posts (cat,title,body,image,video,date,published,created) VALUES (?,?,?,?,?,?,?,?)").bind(...v, new Date().toISOString()).run(); return J({ ok: true, id: r.meta.last_row_id });
  }
  if (pid && m === "DELETE") { await db.prepare("DELETE FROM posts WHERE id=?").bind(pid).run(); return J({ ok: true }); }
  return J({ error: "not found" }, 404);
}
export default { async fetch(req, env) {
  const url = new URL(req.url), p = url.pathname.replace(/\/+$/, "") || "/", db = env.DB;
  if (url.hostname.endsWith(".hellonabiganj.com")) { // www, পুরোনো admin ও api ঠিকানা
    if (url.hostname.startsWith("api.")) return new Response("gone", { status: 410 });
    return Response.redirect("https://hellonabiganj.com" + (url.hostname.startsWith("admin.") ? "/admin/" : url.pathname + url.search), 301);
  }
  try {
    await init(db);
    if (p.startsWith("/api/")) return await api(req, db, p.slice(5), url);
    if (/^\/(a|admin)(\/|$)|\.\w+$/.test(url.pathname) && !["/robots.txt", "/sitemap.xml"].includes(p)) return env.ASSETS.fetch(req);
    if (p === "/robots.txt") return new Response("User-agent: *\nDisallow: /admin/\nSitemap: https://hellonabiganj.com/sitemap.xml\n");
    if (p === "/sitemap.xml") {
      const ps = (await db.prepare("SELECT id FROM posts WHERE published=1 ORDER BY id DESC LIMIT 2000").all()).results;
      const u = ["/", "/community", "/khela", "/porichiti", "/about", "/contact", "/privacy", "/terms", ...INFO.map(i => "/info/" + i.id), ...ps.map(x => "/post/" + x.id)];
      return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${u.map(x => `<url><loc>https://hellonabiganj.com${x}</loc></url>`).join("")}</urlset>`, { headers: { "content-type": "application/xml" } });
    }
    const s = await site(db);
    if (p === "/") { const [c, k] = await Promise.all([list(db, "community", 4), list(db, "sports", 4)]); return H(R.home(s, { community: c, sports: k })); }
    const cat = Object.keys(CATS).find(k => CATS[k][1] === p);
    if (cat) { const g = Math.min(500, Math.max(1, parseInt(url.searchParams.get("p")) || 1)), r = await list(db, cat, 13, (g - 1) * 12); return H(R.category(s, cat, r.slice(0, 12), g, r.length > 12)); }
    if (p === "/contact") return H(R.contact(s));
    if (Object.hasOwn(PAGES, p.slice(1))) return H(R.page(s, p.slice(1)));
    if (p === "/porichiti") return H(R.faces(s));
    const inf = INFO.find(i => p === "/info/" + i.id); if (inf) return H(R.info(s, inf));
    const id = p.match(/^\/post\/(\d+)$/)?.[1];
    if (id) { const x = await db.prepare("SELECT * FROM posts WHERE id=? AND published=1").bind(id).first(); if (x) return H(R.post(s, x, (await list(db, x.cat, 5)).filter(y => y.id !== x.id).slice(0, 4))); }
    return H(R.notFound(s), 404);
  } catch (e) { console.error(e); return p.startsWith("/api/") ? J({ error: "সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।" }, 500) : H("<!DOCTYPE html><meta charset=utf-8><p>সাময়িক সমস্যা হয়েছে। একটু পর আবার চেষ্টা করুন।", 500); }
} };
