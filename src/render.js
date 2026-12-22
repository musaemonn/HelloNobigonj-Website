import { INFO, FACTS, SISTERS, CATS, GROUPS, PAGES } from "./data.js";
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const safeUrl = u => { u = String(u || "").trim(); return /^(https?:\/\/|\/(?!\/)|tel:)/i.test(u) ? u : ""; };
const bn = s => String(s).replace(/\d/g, d => "০১২৩৪৫৬৭৮৯"[d]);
const MON = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
const day = d => { const m = String(d || "").match(/^(\d{4})-(\d\d)-(\d\d)/); return m ? bn(`${+m[3]} `) + MON[m[2] - 1] + " " + bn(m[1]) : ""; };
const I = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  office: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6M9 11h.01M15 11h.01"/>', map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
  book: '<path d="M12 6C10 4.5 7 4 3 4v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14"/>', leaf: '<path d="M5 20C5 10 10 4 20 4c0 10-5 15-12 15M5 20c2-5 5-8 9-10"/>',
  school: '<path d="m2 9 10-5 10 5-10 5zM6 11.5V16c2 2.5 10 2.5 12 0v-4.5M22 9v6"/>', star: '<path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8z"/>',
  river: '<path d="M2 7c3-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1M2 13c3-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1M2 19c3-2.5 5-2.5 7.5 0s5 2.5 7.5 0 3.5-2 5-1"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>'
};
const ic = (n, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const FB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8.5V6.7c0-.8.5-1 1-1h2V2.2L14.3 2C11 2 10 4.3 10 6.3v2.2H7.5V12H10v10h4V12h2.7l.5-3.5z"/></svg>';

export function wa(site, text) { const n = String(site.contact.whatsapp || "").replace(/\D/g, ""); return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : ""; }

const LEGAL = [["/about", "আমাদের সম্পর্কে"], ["/contact", "যোগাযোগ"], ["/privacy", "গোপনীয়তা নীতি"], ["/terms", "শর্তাবলি"]];
export function layout(site, { title, desc, path, image, body, home, type = "website" }) {
  const T = title ? `${title} | হ্যালো নবীগঞ্জ` : "হ্যালো নবীগঞ্জ | প্রাণের শহর নবীগঞ্জ", D = desc || "হবিগঞ্জের নবীগঞ্জ উপজেলার তথ্য, জরুরি নম্বর, খেলাধুলা ও কমিউনিটির খবর এক জায়গায়।";
  const abs = u => /^https?:/.test(u) ? u : "https://hellonabiganj.com" + u;
  const nav = [["/#tothyo", "নবীগঞ্জ"], ["/community", "কমিউনিটি"], ["/khela", "খেলাধুলা"], ["/porichiti", "পরিচিতি মুখ"], ["/#info", "দরকারি তথ্য"]].map(n => `<a href="${n[0]}"${n[0] === path ? ' aria-current="page"' : ""}>${n[1]}</a>`).join("");
  return `<!DOCTYPE html><html lang="bn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(T)}</title><meta name="description" content="${esc(D)}"><link rel="canonical" href="${esc(abs(path))}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="হ্যালো নবীগঞ্জ"><meta property="og:title" content="${esc(title || T)}"><meta property="og:description" content="${esc(D)}"><meta property="og:url" content="${esc(abs(path))}"><meta property="og:image" content="${esc(abs(image || "/a/og.jpg"))}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff"><link rel="icon" href="/favicon.png"><link rel="apple-touch-icon" href="/icon-192.png"><link rel="manifest" href="/manifest.webmanifest">
<link rel="preload" href="/a/anek-bengali.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/site.css?v=5"></head><body>
<a class="skip" href="#main">মূল অংশে যান</a>
<header class="top"><div class="wrap"><button class="burger" aria-label="মেনু" aria-expanded="false" aria-controls="nav">${ic("menu")}</button><a class="brand" href="/" aria-label="হ্যালো নবীগঞ্জ, প্রথম পাতা"><img src="/a/icon.png" alt="" width="40" height="40"><img class="word" src="/a/word.png" alt="হ্যালো নবীগঞ্জ" width="140" height="31"></a><a class="sos" href="/info/emergency" aria-label="জরুরি নম্বর">${ic("phone")}<span>জরুরি নম্বর</span></a></div>
<nav id="nav" aria-label="প্রধান মেনু">${nav}<a href="/about">আমাদের সম্পর্কে</a><a href="/contact">যোগাযোগ</a></nav></header><div class="strip"><div class="wrap">${[["/community", "কমিউনিটি"], ["/khela", "খেলাধুলা"], ["/porichiti", "পরিচিতি মুখ"], ["/#info", "দরকারি তথ্য"]].map(l => `<a href="${l[0]}"${l[0] === path ? ' aria-current="page"' : ""}>${l[1]}</a>`).join("")}</div></div>
<main id="main">${body}</main>
<footer class="foot"><div class="wrap"><span class="chip"><img src="/a/icon.png" alt="" width="42" height="42"><img src="/a/word.png" alt="হ্যালো নবীগঞ্জ" width="112" height="25"></span><p>খেলা ও কমিউনিটির ঠিকানা</p>
<div class="flinks">${nav}<a href="/info/emergency">জরুরি নম্বর</a></div>${safeUrl(site.contact.facebook) ? `<a class="fbp" href="${esc(site.contact.facebook)}" target="_blank" rel="noopener">${FB}আমাদের ফেসবুক পেজ</a>` : ""}<div class="flinks sm">${LEGAL.map(l => `<a href="${l[0]}">${l[1]}</a>`).join("")}</div></div>
<div class="copy"><div class="wrap"><span class="dev">Developed by <a href="https://www.probashtech.com" target="_blank" rel="noopener">Probash Tech</a></span><span>© ${bn(new Date().getFullYear())} হ্যালো নবীগঞ্জ</span></div></div></footer>
<script src="/site.js?v=3" defer></script></body></html>`;
}
const thumb = p => p.image ? `<img src="${esc(safeUrl(p.image))}" alt="" loading="lazy">` : `<span class="noimg"><img src="/a/icon.png" alt="" loading="lazy"></span>`;
const card = p => `<a class="post" href="/post/${p.id}"><div class="ph">${thumb(p)}</div><div class="pt"><h3>${esc(p.title)}</h3><time datetime="${esc(p.date)}">${day(p.date)}</time></div></a>`;
const share = (site, cat) => { const u = wa(site, cat === "sports" ? "হ্যালো নবীগঞ্জ, আমি একটি খেলার খবর পাঠাতে চাই।" : "হ্যালো নবীগঞ্জ, আমি একটি কমিউনিটির খবর পাঠাতে চাই।"); return u ? `<a class="btn line" href="${esc(u)}" target="_blank" rel="noopener">খবর পাঠান</a>` : ""; };
const EMPTY = { community: "ভালো কাজ, সামাজিক আয়োজন বা মেধাবী কারও খবর জানেন? আমাদের পাঠান।", sports: "আপনার এলাকার টুর্নামেন্ট বা খেলোয়াড়ের খবর পাঠান।" };
function lane(site, cat, posts) {
  const [name, href] = CATS[cat];
  return `<section class="lane ${cat}"><header><h3><span>${name}</span></h3>${posts.length ? `<a class="more" href="${href}">সব দেখুন ${ic("arrow")}</a>` : ""}</header>
${posts.length ? `<div class="posts">${posts.map(card).join("")}</div>` : `<div class="empty"><p>${EMPTY[cat]}</p>${share(site, cat)}</div>`}</section>`;
}
const slider = (cls, label, items, ms) => `<div class="slider ${cls}" data-ms="${ms}" role="region" aria-roledescription="স্লাইডার" aria-label="${label}"><div class="track">${items.join("")}</div>${items.length > 1 ? `<button class="ar prev" aria-label="আগেরটি">${ic("left")}</button><button class="ar next" aria-label="পরেরটি">${ic("right")}</button><div class="dots"></div>` : ""}</div>`;

const TONES = ["navy", "white", "red", "green"], tone = a => TONES.includes(a.tone) ? a.tone : "navy";
const adUrl = (site, a) => a.link === "whatsapp" ? wa(site, "হ্যালো নবীগঞ্জ ওয়েবসাইটে বিজ্ঞাপন দিতে চাই।") : safeUrl(a.link);
function box(site, a, cls) {
  const img = safeUrl(a?.image), u = a && adUrl(site, a); if (!a || (!a.title && !img)) return "";
  const inn = `<small>বিজ্ঞাপন</small>${img ? `<img src="${esc(img)}" alt="${esc(a.title || "বিজ্ঞাপন")}">` : ""}${a.title ? `<b>${esc(a.title)}</b>` : ""}${a.text ? `<i>${esc(a.text)}</i>` : ""}`, c = `box ${cls} ${tone(a)}${img && !a.title ? " only" : ""}`;
  return u ? `<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener sponsored">${inn}</a>` : `<div class="${c}">${inn}</div>`;
}
const face = f => { const img = safeUrl(f.photo), u = safeUrl(f.link), inn = `<span class="fp">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : `<img class="no" src="/a/icon.png" alt="" loading="lazy">`}</span><b>${esc(f.name)}</b><span>${esc(f.role)}</span>${f.org ? `<i>${esc(f.org)}</i>` : ""}${f.paid ? "<small>স্পন্সরড</small>" : ""}`; return u ? `<a class="face" href="${esc(u)}" target="_blank" rel="noopener${f.paid ? " sponsored" : ""}">${inn}</a>` : `<div class="face">${inn}</div>`; };
const faceCta = site => { const u = wa(site, "হ্যালো নবীগঞ্জের পরিচিতি মুখ বিভাগে নাম যুক্ত করতে চাই।"); return u ? `<a class="btn line" href="${esc(u)}" target="_blank" rel="noopener">পরিচিতি যুক্ত করুন</a>` : ""; };
export function faces(site) {
  return layout(site, { path: "/porichiti", title: "পরিচিতি মুখ", desc: "নবীগঞ্জের জনপ্রতিনিধি, ব্যবসায়ী ও গুণী মানুষের পরিচিতি", body: `<div class="wrap page"><nav class="crumb"><a href="/">প্রথম পাতা</a> / পরিচিতি মুখ</nav><div class="ptitle"><h1>পরিচিতি মুখ</h1>${faceCta(site)}</div>
${site.faces.length ? Object.entries(GROUPS).map(([k, n]) => { const L = site.faces.filter(f => f.group === k); return L.length ? `<section class="fg"><h2>${n}</h2><div class="faces">${L.map(face).join("")}</div></section>` : ""; }).join("") : `<div class="empty"><p>নবীগঞ্জের জনপ্রতিনিধি, ব্যবসায়ী ও গুণী মানুষদের পরিচিতি এখানে থাকবে।</p></div>`}</div>` });
}
export const today = () => new Date(Date.now() + 216e5).toISOString().slice(0, 10);
const evs = (site, cat) => site.events.filter(e => e.on && e.cat === cat && e.date >= today()).sort((a, b) => a.date < b.date ? -1 : 1);
function evCard(e, pop) {
  const l = safeUrl(e.link), img = safeUrl(e.image), m = e.cat === "sports", H = pop ? "h2" : "h3";
  return `<div class="ev ${e.cat}">${img ? `<img src="${esc(img)}" alt="">` : ""}<div class="eb"><span class="live">${m ? "চলমান ম্যাচ" : "আসন্ন প্রোগ্রাম"}</span><${H}>${esc(e.title)}</${H}>
${m && (e.a || e.b) ? `<div class="score"><div><b>${esc(e.a)}</b><strong>${esc(e.sa) || "–"}</strong></div><em>বনাম</em><div><b>${esc(e.b)}</b><strong>${esc(e.sb) || "–"}</strong></div></div>` : ""}
<p class="when">${[day(e.date), esc(e.time), esc(e.place)].filter(Boolean).join(", ")}</p>${e.note ? `<p>${esc(e.note).replace(/\n+/g, "<br>")}</p>` : ""}${l ? `<a class="btn" href="${esc(l)}" target="_blank" rel="noopener">${m ? "লাইভ দেখুন" : "বিস্তারিত"}</a>` : ""}</div></div>`;
}
export function home(site, posts) {
  const slides = site.slides.filter(s => safeUrl(s.image)).map((s, i) => { const l = safeUrl(s.link), t = i ? "h2" : "h1";
    return `<div class="slide"><img src="${esc(safeUrl(s.image))}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>${s.title ? `<div class="cap"><${t}>${esc(s.title)}</${t}>${s.text ? `<p>${esc(s.text)}</p>` : ""}</div>` : ""}${l ? `<a class="cover" href="${esc(l)}" aria-label="${esc(s.title || "বিস্তারিত")}"></a>` : ""}</div>`; });
  const ads = site.ads.map(a => { const u = adUrl(site, a), img = safeUrl(a.image); if (!a.title && !img) return "";
    const inn = a.title ? `<span class="ad ${tone(a)}">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}<span><b>${esc(a.title)}</b>${a.text ? `<i>${esc(a.text)}</i>` : ""}</span></span>` : `<span class="ad full"><img src="${esc(img)}" alt="বিজ্ঞাপন" loading="lazy"></span>`;
    return u ? `<a class="slide" href="${esc(u)}" target="_blank" rel="noopener sponsored">${inn}</a>` : `<div class="slide">${inn}</div>`; }).filter(Boolean);
  const f = site.founder, F = site.faces.slice(0, 8), lg = h => SISTERS.map(s => `<a href="${s[3]}" target="_blank" rel="noopener"${h ? ' tabindex="-1"' : ""}><span class="lg"${s[4] ? ` style="background:${s[4]}"` : ""}><img src="${s[2]}" alt="" loading="lazy"></span><b>${s[0]}</b></a>`).join("");
  return layout(site, { path: "/", home: true, body: `<div class="wrap topg">${slides.length ? slider("hero", "নবীগঞ্জের ছবি", slides, 5000) : ""}</div>
<section class="about" id="tothyo"><div class="wrap"><div class="intro"><h2>আমাদের নবীগঞ্জ</h2><p>সিলেট বিভাগের হবিগঞ্জ জেলার একটি উপজেলা নবীগঞ্জ। নদী, হাওর, টিলা আর চা বাগানের এই জনপদে আছে দেশের সবচেয়ে বড় গ্যাসক্ষেত্র বিবিয়ানা। এখানকার বহু মানুষ আছেন প্রবাসে, কিন্তু মন পড়ে থাকে নবীগঞ্জেই।</p>
<p>উত্তরে দিরাই ও জগন্নাথপুর, দক্ষিণে হবিগঞ্জ সদর ও বাহুবল, পূর্বে মৌলভীবাজার সদর, শ্রীমঙ্গল ও বালাগঞ্জ, পশ্চিমে বানিয়াচং।</p></div>
<div class="figs"><div class="big"><b>৩,৬৭,৩৮৫</b><span>জন মানুষ, জনশুমারি ২০২২</span></div><div class="big area"><b>৪৩৯.৬১</b><span>বর্গকিলোমিটার আয়তন</span></div><dl>${FACTS.map(x => `<div><dt>${x[1]}</dt><dd>${x[0]}</dd></div>`).join("")}</dl></div></div></section>
<section class="news" id="hello"><div class="wrap"><div class="sh nsh"><div><h2>হ্যালো নবীগঞ্জ</h2><p>ভালো কাজ আর খেলার মাঠের খবর</p></div>${box(site, site.boxTop, "mid")}</div><div class="lanes">${lane(site, "community", posts.community)}${lane(site, "sports", posts.sports)}</div></div></section>
${ads.length ? `<section class="ads" aria-label="বিজ্ঞাপন"><div class="wrap"><span class="tag">বিজ্ঞাপন</span>${slider("adsl", "বিজ্ঞাপন", ads, 4500)}</div></section>` : ""}
<section class="info" id="info"><div class="wrap"><div class="sh"><h2>দরকারি তথ্য</h2><p>নবীগঞ্জের সব জরুরি তথ্য, এক জায়গায়</p></div><div class="tiles">${INFO.map(x => `<a class="tile ${x.id}" href="/info/${x.id}">${ic(x.icon)}<b>${x.title}</b><span>${x.lead.split("।")[0]}</span></a>`).join("")}${box(site, site.boxTile, "tile")}</div></div></section>
<section class="fsec" id="faces"><div class="wrap"><div class="sh rowh"><div><h2>পরিচিতি মুখ</h2><p>নবীগঞ্জের জনপ্রতিনিধি, ব্যবসায়ী ও গুণী মানুষ</p></div>${F.length ? `<a class="btn line" href="/porichiti">সব দেখুন</a>` : ""}</div>${F.length ? `<div class="faces">${F.map(face).join("")}</div>` : `<div class="empty e2"><p>আপনার নাম, ছবি ও প্রতিষ্ঠানের পরিচিতি এখানে যুক্ত করুন।</p>${faceCta(site)}</div>`}</div></section>
<section class="founder" id="founder"><div class="wrap"><img src="${esc(safeUrl(f.photo) || "/a/founder.jpg")}" alt="${esc(f.name)}" width="260" height="260" loading="lazy"><div><blockquote>${esc(f.message).replace(/\n+/g, "<br>")}</blockquote><p><b>${esc(f.name)}</b><span>${esc(f.role)}</span></p></div></div></section>
<section class="sis" id="sister"><div class="wrap"><div class="sh"><h2>আমাদের অন্যান্য প্রতিষ্ঠান</h2></div></div><div class="mq"><div class="mt"><div class="ms">${lg()}</div><div class="ms" aria-hidden="true">${lg(1)}</div></div></div></section>` });
}
export function category(site, cat, posts, page, more) {
  const [name, href] = CATS[cat], E = page === 1 ? evs(site, cat) : [], e = E[0];
  return layout(site, { path: href, title: name, desc: `নবীগঞ্জের ${name} বিষয়ক খবর`, body: `<div class="wrap page"><nav class="crumb"><a href="/">প্রথম পাতা</a> / ${name}</nav><div class="ptitle"><h1>${name}</h1>${share(site, cat)}</div>
${E.length ? `<div class="evs">${E.map(x => evCard(x)).join("")}</div>` : ""}${e ? `<dialog class="pop" data-k="${esc(e.title + e.date)}" aria-label="${cat === "sports" ? "চলমান ম্যাচ" : "আসন্ন প্রোগ্রাম"}"><button class="px" aria-label="বন্ধ করুন"><svg class="ic" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>${evCard(e, 1)}</dialog>` : ""}
${posts.length ? `<div class="grid">${posts.map(card).join("")}</div>` : `<div class="empty"><p>${EMPTY[cat]}</p></div>`}<div class="pager">${page > 1 ? `<a class="btn line" href="${href}?p=${page - 1}">নতুন খবর</a>` : ""}${more ? `<a class="btn line" href="${href}?p=${page + 1}">আগের খবর</a>` : ""}</div></div>` });
}
const ytid = u => (String(u || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];
export function post(site, p, rel) {
  const [name, href] = CATS[p.cat], url = `https://hellonabiganj.com/post/${p.id}`, y = ytid(p.video), v = safeUrl(p.video);
  return layout(site, { path: `/post/${p.id}`, type: "article", title: p.title, desc: p.body.replace(/\s+/g, " ").slice(0, 160), image: safeUrl(p.image), body: `<article class="wrap page art"><nav class="crumb"><a href="/">প্রথম পাতা</a> / <a href="${href}">${name}</a></nav><h1>${esc(p.title)}</h1><time datetime="${esc(p.date)}">${day(p.date)}</time>
${p.image ? `<img class="main" src="${esc(safeUrl(p.image))}" alt="">` : ""}<div class="txt">${esc(p.body).split(/\n\s*\n/).map(x => `<p>${x.replace(/\n/g, "<br>")}</p>`).join("")}</div>
${y ? `<div class="vid"><iframe src="https://www.youtube-nocookie.com/embed/${y}" title="ভিডিও" allowfullscreen loading="lazy"></iframe></div>` : v ? `<p><a class="btn" href="${esc(v)}" target="_blank" rel="noopener">ভিডিও দেখুন</a></p>` : ""}
<div class="shr"><a class="btn" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}" target="_blank" rel="noopener">Facebook-এ শেয়ার</a><a class="btn line" href="https://wa.me/?text=${encodeURIComponent(p.title + " " + url)}" target="_blank" rel="noopener">WhatsApp-এ পাঠান</a></div></article>
${rel.length ? `<div class="wrap page rel"><h2>আরও খবর</h2><div class="grid">${rel.map(card).join("")}</div></div>` : ""}` });
}
export function info(site, x) {
  const T = { tel: i => `<li><div><b>${i.name}</b><span>${i.sub}</span></div><a class="call" href="tel:${i.num}" aria-label="${i.name} নম্বরে কল করুন">${ic("phone")}${bn(i.num)}</a></li>`,
    list: i => `<li><b>${i[0]}</b><p>${i[1]}</p></li>`, place: i => `<li><b>${i[0]}</b><span>${i[1]}</span><p>${i[2]}</p><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(i[3])}" target="_blank" rel="noopener">ম্যাপে দেখুন</a></li>` };
  const b = x.kind === "table" ? `<table><thead><tr><th>${x.head[0]}</th><th>${x.head[1]}</th></tr></thead><tbody>${x.items.map(i => `<tr><td>${i[0]}</td><td>${i[1] || "–"}</td></tr>`).join("")}</tbody></table>` : `<ul class="k-${x.kind}">${x.items.map(T[x.kind]).join("")}</ul>`;
  return layout(site, { path: `/info/${x.id}`, title: `নবীগঞ্জের ${x.title}`, desc: x.lead, body: `<div class="wrap page inf"><nav class="crumb"><a href="/">প্রথম পাতা</a> / <a href="/#info">দরকারি তথ্য</a></nav><h1>${x.title}</h1><p class="lead">${x.lead}</p>${b}<p class="src">সূত্র: ${x.src}</p></div>
<div class="wrap page"><h2>আরও তথ্য</h2><div class="tiles mini">${INFO.filter(i => i !== x).map(i => `<a class="tile" href="/info/${i.id}">${ic(i.icon)}<b>${i.title}</b></a>`).join("")}</div></div>` });
}
export const notFound = site => layout(site, { path: "/", title: "পাতাটি নেই", body: `<div class="wrap page"><h1>পাতাটি পাওয়া যায়নি</h1><p class="lead">লিংকটি পুরোনো হতে পারে।</p><a class="btn" href="/">প্রথম পাতায় যান</a></div>` });

export const page = (site, id) => layout(site, { path: "/" + id, title: PAGES[id][0], desc: PAGES[id][1], body: `<div class="wrap page doc"><h1>${PAGES[id][0]}</h1>${PAGES[id][2]}</div>` });
export function contact(site) {
  const w = wa(site, "আসসালামু আলাইকুম, হ্যালো নবীগঞ্জ।"), f = safeUrl(site.contact.facebook);
  return layout(site, { path: "/contact", title: "যোগাযোগ", desc: "হ্যালো নবীগঞ্জের সঙ্গে যোগাযোগ: খবর, বিজ্ঞাপন বা তথ্য সংশোধন", body: `<div class="wrap page doc"><h1>যোগাযোগ</h1><p>খবর পাঠাতে, বিজ্ঞাপন দিতে বা কোনো তথ্য ঠিক করতে আমাদের লিখুন।</p><div class="shr">${w ? `<a class="btn grn" href="${esc(w)}" target="_blank" rel="noopener">WhatsApp করুন</a>` : ""}${f ? `<a class="btn line" href="${esc(f)}" target="_blank" rel="noopener">ফেসবুক পেজ</a>` : ""}</div>
<form id="cf" class="cf"><label>আপনার নাম<input name="name" required maxlength="80" autocomplete="name"></label><label>মোবাইল বা ইমেইল<input name="reach" required maxlength="120"></label><label>কী বিষয়ে<select name="topic"><option>খবর পাঠাতে চাই</option><option>বিজ্ঞাপন দিতে চাই</option><option>তথ্য সংশোধন</option><option>অন্য কিছু</option></select></label><label>বার্তা<textarea name="msg" required maxlength="2000" rows="5"></textarea></label><label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label><button class="btn">পাঠান</button><p class="cfm" role="status"></p></form></div>` });
}
