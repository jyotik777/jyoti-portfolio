/* =========================================================
   Jyoti — UX portfolio · main.js
   No libraries. Edit the data blocks below to update the site.
   ========================================================= */

/* ---------------------------------------------------------
   1. CONFIG — things you'll change most often
   --------------------------------------------------------- */
const CONFIG = {
  // Your email: used by both "Copy email" buttons and the contact box.
  email: "jyotilkamble23@gmail.com",

  // Your resume (Google Drive). Used by the "View resume" button.
  // Paste any Drive share link: /edit, /preview or ?usp=sharing are cleaned to the /view version.
  resumeUrl: "https://drive.google.com/file/d/1ocAl3aPeh3kVpIiAjQgrj48miTXH3V5v/view",
};

/* ---------------------------------------------------------
   2. PROJECTS — one object per card, shown in this order.
   Each card shows "Frame 01 — Title" above a 4:3 thumbnail.
   image: path inside assets/images/ (a tinted box shows if missing)
   url:   Behance case study link. Leave "" and the card won't be a link.
   position (optional): which part of the image stays visible when it's
          cropped to 4:3, e.g. "center top". Default "center".
   fit (optional): "contain" shows the whole image (letterboxed) instead of
          cropping; set bg to colour the empty space, e.g. bg: "#000".
   tags: short label(s) shown on the right of the title.
   --------------------------------------------------------- */
const PROJECTS = [
  {
    title: "Gym agent",
    description: "Master's thesis: an agentic AI tool for non-technical users.",
    image: "assets/images/gym-agent.jpg",
    alt: "GymAgent case study cover: a laptop showing the gym owner's dashboard and attention queue",
    position: "center top",
    tags: ["Web app"],
    url: "https://www.behance.net/gallery/259997417/GymAgent-Human-Centred-Agentic-AI-for-Gym-Management",
  },
  {
    title: "BookBuddy",
    description: "A book club app with an AI assistant, feed, clubs and meetups.",
    image: "assets/images/bookbuddy.jpg",
    alt: "BookBuddy case study cover: two phones showing the app's home screen and a book club page",
    tags: ["Mobile app"],
    url: "https://www.behance.net/gallery/259996441/Bookbuddy",
  },
  {
    title: "TING Website Redesign",
    description: "A website redesign for a design and creative agency.",
    image: "assets/images/ting.jpg",
    alt: "TING website redesign cover: a laptop showing the agency's new homepage",
    tags: ["Website"],
    url: "https://www.behance.net/gallery/221951869/TING-Website-Redesign",
  },
  {
    title: "BetterAlt",
    description: "Internship work: landing and product page redesigns.",
    image: "assets/images/betteralt.jpg",
    alt: "BetterAlt internship work cover with wireframe phone screens",
    fit: "contain", // wide image: show it whole on black rather than cropping the title
    bg: "#000",
    tags: ["Internship"],
    url: "https://www.behance.net/gallery/229043563/BetterAlt-UXUI-Internship-Work",
  },
  /* Hidden for now. Remove the comment markers to show it again
     (and add assets/images/solytics.jpg + a Behance url).
  {
    title: "Solytics",
    description: "UX for an enterprise governance product.",
    image: "assets/images/solytics.jpg",
    alt: "Solytics case study cover",
    url: "",
  },
  */
];

/* ---------------------------------------------------------
   3. ROLES — experience. Dates are "YYYY-MM".
   end: "" means "Present". start: "" shows a placeholder.
   Sorted newest first automatically.
   --------------------------------------------------------- */
const ROLES = [
  {
    role: "UX Design Consultant",
    company: "Solytics Partners",
    start: "2025-09",
    end: "2026-02",
    description: "Wireframes, prototypes and high-fidelity UI for enterprise fintech platforms, including dashboards for risk analytics, AML screening and fraud monitoring. Contributed to the design system.",
    tags: ["Fintech", "Enterprise", "Design systems"],
  },
  {
    role: "Freelance UX Designer",
    company: "Salon booking app",
    start: "2025-03",
    end: "2025-06",
    description: "A role-based Android app for customers, barbers and owners. Refined the client's wireframes through UX research and delivered high-fidelity designs in Figma.",
    tags: ["Mobile", "Freelance", "Figma"],
  },
  {
    role: "UX Design Intern",
    company: "BetterAlt",
    start: "2024-11",
    end: "2025-02",
    description: "Redesigned landing pages, improving user engagement by 20%, and designed product pages for marketing campaigns. Supported a website redesign for the Indian market.",
    tags: ["Web", "Landing pages", "Internship"],
  },
  {
    role: "UX Design Intern",
    company: "Bombay Tone LLP",
    start: "2023-08",
    end: "2023-11",
    description: "Supported UX research, including competitive analysis and flow development, and redesigned website pages based on the findings.",
    tags: ["Research", "Web", "Internship"],
  },
];

/* ---------------------------------------------------------
   4. EDUCATION + TOOLS
   --------------------------------------------------------- */
const EDUCATION = [
  { title: "MA UX Design",                  org: "Norwich University of the Arts", start: "2025-07", end: "2026-11" },
  { title: "Bachelor of Arts",              org: "Ramnarain Ruia College",         start: "",        end: "2022-06" },
];

// Tools, grouped. Each group gets a small heading and a row of tags.
const TOOLS = [
  { group: "Design & Prototyping",     items: ["Figma", "FigJam", "Framer", "Lovable", "Canva", "Illustrator", "Photoshop", "After Effects", "Premiere Pro"] },
  { group: "AI",                       items: ["Claude", "ChatGPT", "Figma Make"] },
  { group: "Research & Collaboration", items: ["Miro", "Jira", "Microsoft Teams"] },
];

/* =========================================================
   Below here is site logic. You shouldn't need to edit it.
   ========================================================= */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const $ = (sel, root = document) => root.querySelector(sel);

/** Tiny element builder: el("p", { class: "x" }, "text" | Node | [children]) */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    node.setAttribute(key, value);
  }
  [].concat(children).forEach((child) => {
    if (child === null || child === undefined || child === "") return;
    node.append(child instanceof Node ? child : document.createTextNode(String(child)));
  });
  return node;
}

/* ---------- Date helpers ---------- */
function parseYM(ym) {
  if (!ym) return null;
  const [y, m] = ym.split("-").map(Number);
  return y && m ? { y, m } : null;
}
function nowYM() {
  const d = new Date();
  return { y: d.getFullYear(), m: d.getMonth() + 1 };
}
function formatYM(ym, fallback) {
  const d = parseYM(ym);
  return d ? `${MONTHS[d.m - 1]} ${d.y}` : fallback;
}
/** Months between two dates, counting both start and end months (LinkedIn-style). */
function monthsBetween(start, end) {
  const s = parseYM(start);
  const e = parseYM(end) || nowYM();
  if (!s) return null;
  return Math.max(1, (e.y - s.y) * 12 + (e.m - s.m) + 1);
}
function formatDuration(months) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} yr${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} mo`);
  return parts.join(" ");
}
function formatTotal(months) {
  if (months < 12) return `${months} mo`;
  const years = Math.round((months / 12) * 2) / 2; // nearest half year
  return `${years} yr${years === 1 ? "" : "s"}`;
}

/* ---------- Render: Projects ---------- */
function renderProjects() {
  const grid = $("#work-grid");
  if (!grid) return;

  PROJECTS.forEach((project, i) => {
    const thumb = el("div", { class: "card-thumb" }, [
      el("span", { class: "card-thumb-fallback", "aria-hidden": "true" }, project.title),
    ]);
    if (project.bg) thumb.style.background = project.bg;

    if (project.image) {
      const img = el("img", {
        alt: project.alt || project.title,
        loading: "lazy",
        decoding: "async",
        width: "1600",
        height: "1200",
      });
      // If the image is missing, remove it so the tinted placeholder shows.
      img.addEventListener("error", () => img.remove(), { once: true });
      if (project.position) img.style.objectPosition = project.position;
      if (project.fit) img.style.objectFit = project.fit;
      img.src = project.image;
      thumb.append(img);
    }

    const media = el("div", { class: "card-media" }, [
      thumb,
      // Yellow comment pin on the first card (decoration)
      i === 0 ? el("span", { class: "pin", "aria-hidden": "true" }, "1") : null,
    ]);

    const hasLink = /^https?:\/\//.test(project.url || "");

    const body = [
      media,
      el("div", { class: "card-row" }, [
        el("h3", { class: "card-title" }, project.title),
        project.tags && project.tags.length ? el("span", { class: "card-tag" }, project.tags.join(" · ")) : null,
      ]),
      el("p", { class: "card-desc" }, project.description),
      // Visible cue that the card opens the case study
      hasLink
        ? el("span", { class: "card-cta", "aria-hidden": "true" }, "View case study ↗")
        : null,
    ];

    // One short name for the whole card, so the title is read once. It starts with the
    // visible "View case study" text so voice control ("click View case study") works.
    const card = hasLink
      ? el("a", {
          class: "card",
          href: project.url,
          target: "_blank",
          rel: "noopener",
          "aria-label": `View case study: ${project.title} on Behance (opens in a new tab)`,
        }, body)
      : el("div", { class: "card" }, body);

    grid.append(el("li", {}, card));
  });
}

/* ---------- Render: Experience ---------- */
function renderExperience() {
  const list = $("#experience-list");
  if (!list) return;

  // Newest first: sort by end date (Present = now), then by start date.
  const sortKey = (r) => {
    const e = parseYM(r.end) || nowYM();
    return e.y * 12 + e.m;
  };
  const roles = [...ROLES].sort((a, b) => sortKey(b) - sortKey(a));

  let totalMonths = 0;
  let missingStart = false;

  roles.forEach((r) => {
    const months = monthsBetween(r.start, r.end);
    if (months) totalMonths += months;
    else missingStart = true;

    const endText = r.end ? formatYM(r.end) : "Present";
    const dates = r.start ? `${formatYM(r.start)} – ${endText}` : endText;

    // One row in the "Layers" panel
    list.append(
      el("li", {}, [
        el("div", { class: "layer-head" }, [
          el("h3", { class: "layer-title" }, [
            r.role,
            el("span", { class: "sr-only" }, " at"),
            el("span", { class: "layer-org" }, ` · ${r.company}`),
          ]),
          el("p", { class: "layer-dates" }, months ? `${dates} · ${formatDuration(months)}` : dates),
        ]),
        r.description ? el("p", { class: "layer-desc" }, r.description) : null,
        r.tags && r.tags.length
          ? el("ul", { class: "chips", "aria-label": "Tags" }, r.tags.map((t) => el("li", { class: "chip" }, t)))
          : null,
      ])
    );
  });

  // Section sub-label, e.g. "1.5 yrs". Left blank if any role is missing a start date.
  const total = $("#experience-total");
  if (total) total.textContent = missingStart ? "" : formatTotal(totalMonths);
}

/* ---------- Render: Education ---------- */
function renderEducation() {
  const list = $("#education-list");
  if (!list) return;

  EDUCATION.forEach((e) => {
    const dates = e.start ? `${formatYM(e.start)} – ${formatYM(e.end)}` : formatYM(e.end, "");
    list.append(
      el("li", {}, [
        el("div", { class: "layer-head" }, [
          el("h3", { class: "layer-title" }, [
            e.title,
            el("span", { class: "layer-org" }, ` · ${e.org}`),
          ]),
          el("p", { class: "layer-dates" }, dates),
        ]),
      ])
    );
  });
}

/* ---------- Render: Tools ---------- */
function renderTools() {
  const list = $("#tools-list");
  if (!list) return;
  TOOLS.forEach(({ group, items }) => {
    list.append(
      el("div", { class: "tool-group" }, [
        el("h3", { class: "tool-group-title" }, group),
        el("ul", { class: "chips" }, items.map((tool) => el("li", { class: "chip" }, tool))),
      ])
    );
  });
}

/* ---------- Email: fill + copy ---------- */
function setupEmail() {
  document.querySelectorAll("[data-email]").forEach((node) => (node.textContent = CONFIG.email));
  document.querySelectorAll("[data-email-link]").forEach((a) => (a.href = `mailto:${CONFIG.email}`));

  const live = $("#live-region");

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Older browsers / non-secure contexts
    const ta = el("textarea", { readonly: "", style: "position:fixed;top:-1000px;opacity:0" });
    ta.value = text;
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy failed");
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const label = btn.querySelector(".btn-label");
    let timer;

    btn.addEventListener("click", async () => {
      try {
        await copyText(CONFIG.email);
      } catch {
        window.location.href = `mailto:${CONFIG.email}`; // fallback: open mail app
        return;
      }
      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied";
      if (live) live.textContent = "Email copied to clipboard";

      clearTimeout(timer);
      timer = setTimeout(() => {
        btn.classList.remove("is-copied");
        if (label) label.textContent = label.dataset.label;
        if (live) live.textContent = "";
      }, 2000);
    });
  });
}

/* ---------- Live IST clock ---------- */
function setupClock() {
  const node = $("#local-time");
  if (!node) return;

  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const tick = () => {
    const now = new Date();
    node.textContent = fmt.format(now);
    node.dateTime = now.toISOString();
  };

  tick();
  // Align updates to the start of each minute.
  const msToNextMinute = 60000 - (Date.now() % 60000);
  setTimeout(() => {
    tick();
    setInterval(tick, 60000);
  }, msToNextMinute);
  // Catch up when a background tab becomes visible again.
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) tick();
  });
}

/* ---------- Resume link(s): every [data-resume-link] uses CONFIG.resumeUrl ---------- */
/** Turns a Google Drive file link into its clean ".../view" form (drops /edit, /preview, ?usp=...). */
function cleanDriveUrl(url) {
  const match = /^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/.exec(url || "");
  return match ? `https://drive.google.com/file/d/${match[1]}/view` : url;
}

function setupResumeLinks() {
  const url = cleanDriveUrl(CONFIG.resumeUrl);
  document.querySelectorAll("[data-resume-link]").forEach((link) => {
    if (!url) {
      link.hidden = true; // no resume set: hide rather than show a dead button
      return;
    }
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

/* ---------- Theme toggle (light default, choice saved in localStorage) ----------
   The initial theme is applied by the inline script in <head> to avoid a flash. */
function setupThemeToggle() {
  const btn = $("#theme-toggle");
  if (!btn) return;
  const root = document.documentElement;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let fadeTimer;

  const syncButton = () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  };

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    // Brief colour fade between themes (skipped for reduced motion)
    if (!reduce.matches) {
      root.classList.add("theme-fade");
      clearTimeout(fadeTimer);
      // Remove once the 200ms CSS fade has finished, so hover transitions are normal again
      fadeTimer = setTimeout(() => root.classList.remove("theme-fade"), 260);
    }

    root.setAttribute("data-theme", next);
    if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#0E0E10" : "#FAFAF9");
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage blocked (private mode etc.): theme still switches for this visit */
    }
    syncButton();
  });

  syncButton();
}

/* ---------- Toolbar: highlight the section being read ----------
   Sections carry data-nav="home|work|about|experience|contact"; toolbar links carry
   the matching data-nav-link. Tools counts as About, Education as Experience. */
function setupNavHighlight() {
  const links = [...document.querySelectorAll("[data-nav-link]")];
  const sections = [...document.querySelectorAll("section[data-nav]")];
  if (!links.length || !sections.length) return;

  const setActive = (key) => {
    links.forEach((link) => {
      const on = link.dataset.navLink === key;
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  // The current section is the last one whose top has passed 45% of the screen height.
  // At the very bottom of the page, the last section wins (it may never reach that line).
  const pick = () => {
    const line = window.innerHeight * 0.45;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= line) current = section;
    });
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) current = sections[sections.length - 1];
    setActive(current.dataset.nav);
  };

  // IntersectionObserver tells us when a section crosses the middle band…
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(pick, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
  // …and a light scroll listener catches fast jumps (e.g. clicking a toolbar link).
  let timer;
  window.addEventListener("scroll", () => {
    clearTimeout(timer);
    timer = setTimeout(pick, 80);
  }, { passive: true });

  pick();
}

/* ---------- Reveal on scroll ---------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      let i = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.setProperty("--reveal-delay", `${i * 60}ms`);
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target); // run once
        i += 1;
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderExperience();
  renderEducation();
  renderTools();
  setupEmail();
  setupClock();
  setupResumeLinks();
  setupThemeToggle();
  setupNavHighlight();
  setupReveal();

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
});
