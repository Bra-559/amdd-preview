import re
from pathlib import Path

ROOT = Path(".")

AMDD_CMS_PAGES_HTML = r"""<meta id="amdd-lab-data" name="amdd-lab-data" content="{{ with hugo.Data.lab }}{{ . | jsonify }}{{ else }}null{{ end }}">
<meta id="amdd-hpc-data" name="amdd-hpc-data" content="{{ with hugo.Data.hpc }}{{ . | jsonify }}{{ else }}null{{ end }}">
<meta id="amdd-courses-data" name="amdd-courses-data" content="{{ with hugo.Data.courses }}{{ . | jsonify }}{{ else }}null{{ end }}">
<meta id="amdd-settings-data" name="amdd-settings-data" content="{{ with hugo.Data.settings }}{{ . | jsonify }}{{ else }}null{{ end }}">
<meta id="amdd-cms-base" name="amdd-cms-base" content="{{ site.Home.RelPermalink }}">

<script>
(function () {
  var baseEl = document.getElementById("amdd-cms-base");
  var BASE = baseEl ? (baseEl.getAttribute("content") || "/") : "/";
  if (!BASE) BASE = "/";
  if (BASE.charAt(BASE.length - 1) !== "/") BASE += "/";

  function resolvePath(p) {
    var s = String(p || "").trim();
    if (!s) return "";
    if (/^(https?:|mailto:|tel:|#)/i.test(s)) return s;
    if (BASE !== "/" && s.indexOf(BASE) === 0) return s;
    if (s.charAt(0) === "/") return BASE + s.slice(1);
    return BASE + s;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseMeta(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try {
      return JSON.parse(el.getAttribute("content") || "null");
    } catch (e) {
      return null;
    }
  }

  function doiHref(d) {
    var s = String(d || "").trim();
    if (!s) return "";
    if (/^https?:\/\//i.test(s)) return s;
    return "https://doi.org/" + s.replace(/^doi:\s*/i, "");
  }

  function renderContactsList(contacts) {
    return (contacts || []).map(function (c) {
      var prof = resolvePath(c.profile);
      var nameHtml = prof
        ? '<a href="' + esc(prof) + '">' + esc(c.name) + ' &rarr;</a>'
        : esc(c.name);
      return '<div class="amdd-person-row">'
        + '<div class="amdd-person-role">' + esc(c.role) + '</div>'
        + '<div class="amdd-person-name">' + nameHtml + '</div>'
        + (c.email ? '<a href="mailto:' + esc(c.email) + '" class="amdd-person-mail">' + esc(c.email) + '</a>' : '')
        + '</div>';
    }).join("");
  }

  function renderPubItems(pubs) {
    return (pubs || []).map(function (p) {
      var doi = doiHref(p.doi);
      var meta = esc(p.authors || "");
      if (p.venue) meta += (meta ? " &middot; " : "") + "<em>" + esc(p.venue) + "</em>";
      if (p.year) meta += " (" + esc(p.year) + ")";
      return '<div class="amdd-pub-item">'
        + '<div>'
        + '<div class="amdd-pub-title">' + esc(p.title) + '</div>'
        + '<div class="amdd-pub-meta">' + meta + '</div>'
        + '</div>'
        + (doi ? '<a href="' + esc(doi) + '" target="_blank" rel="noopener" class="amdd-pub-doi">DOI &rarr;</a>' : '')
        + '</div>';
    }).join("");
  }

  function renderLab() {
    var root = document.getElementById("amdd-lab-root");
    if (!root) return;
    var d = parseMeta("amdd-lab-data");
    if (!d) return;
    var hero = d.hero || {};
    var banner = resolvePath(hero.banner || "/uploads/lab-banner.jpg");
    var badges = (hero.badges || []).map(function (b) {
      return '<span class="amdd-sub-badge">' + esc(b) + '</span>';
    }).join("");

    var eqHtml = (d.equipment || []).map(function (e) {
      return '<div class="amdd-card-box">'
        + '<div class="amdd-card-tag">' + esc(e.tag) + '</div>'
        + '<h3 class="amdd-card-title">' + esc(e.title) + '</h3>'
        + '<p class="amdd-card-desc">' + esc(e.desc) + '</p>'
        + '</div>';
    }).join("");

    var themesHtml = (d.themes || []).map(function (t) {
      return '<div class="amdd-card-box">'
        + '<div class="amdd-card-tag">' + esc(t.tag) + '</div>'
        + '<h3 class="amdd-card-title">' + esc(t.title) + '</h3>'
        + '<p class="amdd-card-desc">' + esc(t.desc) + '</p>'
        + '</div>';
    }).join("");

    var wsHtml = (d.workshops || []).map(function (w) {
      return '<div class="amdd-ws-card">'
        + '<div>'
        + '<div class="amdd-ws-pill">' + esc(w.pill) + '</div>'
        + '<h3 class="amdd-card-title" style="margin-top:.75rem">' + esc(w.title) + '</h3>'
        + '<p class="amdd-card-desc" style="margin-top:.4rem">' + esc(w.desc) + '</p>'
        + '</div>'
        + '<div class="amdd-card-tag">' + esc(w.schedule) + '</div>'
        + '</div>';
    }).join("");

    root.innerHTML =
      '<div class="amdd-sub-hero" style="--amdd-hero-bg:url(\'' + esc(banner) + '\')">'
        + '<div class="amdd-sub-wrap">'
          + '<div class="amdd-sub-eyebrow">' + esc(hero.eyebrow) + '</div>'
          + '<h1 class="amdd-sub-h1">' + esc(hero.title) + '</h1>'
          + '<p class="amdd-sub-lead">' + esc(hero.lead) + '</p>'
          + '<div class="amdd-sub-meta">' + badges + '</div>'
        + '</div>'
      + '</div>'
      + '<div class="amdd-sec"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Instrumentation</div>'
        + '<h2 class="amdd-h2">Core Equipment &amp; Experimental Capabilities</h2>'
        + '<p class="amdd-subtext">Integrated deposition and diagnostic tools enabling end-to-end synthesis, device assembly, and performance evaluation of energy and functional materials.</p>'
        + '<div class="amdd-eq-grid">' + eqHtml + '</div>'
      + '</div></div>'
      + '<div class="amdd-sec alt"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Lab-Driven Research</div>'
        + '<h2 class="amdd-h2">Research Themes &amp; Selected Lab Publications</h2>'
        + '<p class="amdd-subtext">Key experimental and hybrid experimental&ndash;computational research directions carried out in collaboration with our laboratory.</p>'
        + '<div class="amdd-eq-grid" style="margin-bottom:2.2rem">' + themesHtml + '</div>'
        + '<div class="amdd-pub-list">' + renderPubItems(d.publications) + '</div>'
        + '<a href="' + esc(resolvePath("/publications/")) + '" class="amdd-btn-outline">View All Group Publications &rarr;</a>'
      + '</div></div>'
      + '<div class="amdd-sec"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Training &amp; Outreach</div>'
        + '<h2 class="amdd-h2">Laboratory Workshops</h2>'
        + '<p class="amdd-subtext">Practical training sessions and technical workshops organized by the Solar Cells Laboratory for graduate students and researchers.</p>'
        + '<div class="amdd-ws-grid">' + wsHtml + '</div>'
      + '</div></div>'
      + '<div class="amdd-sec alt"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Access &amp; Collaboration</div>'
        + '<h2 class="amdd-h2">Using the Laboratory</h2>'
        + '<div class="amdd-contact-grid" style="margin-top:1.4rem">'
          + '<div class="amdd-contact-panel">'
            + renderContactsList(d.contacts)
            + '<div class="amdd-person-row">'
              + '<div class="amdd-person-role">Access Policy</div>'
              + '<p class="amdd-card-desc" style="margin-top:.3rem">' + esc(d.access_policy) + '</p>'
            + '</div>'
          + '</div>'
          + '<div class="amdd-contact-panel navy">'
            + '<div>'
              + '<div class="amdd-sub-eyebrow" style="margin-bottom:.75rem">Collaboration Inquiry</div>'
              + '<h3 style="font-size:1.25rem;font-weight:700;color:#FFFFFF;margin:0 0 .55rem;line-height:1.3">' + esc(d.cta_title) + '</h3>'
              + '<p style="font-size:.9rem;color:#CBD5E1;line-height:1.62;margin:0">' + esc(d.cta_desc) + '</p>'
            + '</div>'
            + '<div style="display:flex;flex-wrap:wrap;gap:.75rem">'
              + '<a href="' + esc(d.cta_email || "mailto:mkanani@shirazu.ac.ir") + '" class="amdd-btn-solid">Email Lab Team &rarr;</a>'
              + '<a href="' + esc(resolvePath("/hpc/")) + '" class="amdd-btn-solid" style="background:rgba(255,255,255,0.12);color:#FFFFFF !important;border:1px solid rgba(255,255,255,0.22)">Visit MHPC Center &rarr;</a>'
            + '</div>'
          + '</div>'
        + '</div>'
      + '</div></div>';
  }

  function renderHpc() {
    var root = document.getElementById("amdd-hpc-root");
    if (!root) return;
    var d = parseMeta("amdd-hpc-data");
    if (!d) return;
    var hero = d.hero || {};
    var banner = resolvePath(hero.banner || "/uploads/hpc-banner.jpg");
    var kpis = (hero.kpis || []).map(function (k) {
      return '<div class="amdd-kpi"><div class="amdd-kpi-val">' + esc(k.value) + '</div><div class="amdd-kpi-lbl">' + esc(k.label) + '</div></div>';
    }).join("");

    var steps = (d.steps || []).map(function (s, idx) {
      var num = s.num || String(idx + 1).padStart(2, "0");
      return '<div class="amdd-step">'
        + '<div class="amdd-step-num">' + esc(num) + '</div>'
        + '<h3 class="amdd-card-title">' + esc(s.title) + '</h3>'
        + '<p class="amdd-card-desc">' + esc(s.desc) + '</p>'
        + '</div>';
    }).join("");

    var nodes = (d.nodes || []).map(function (n) {
      return '<tr><td><strong>' + esc(n.name) + '</strong></td><td>' + esc(n.cpu) + '</td><td>' + esc(n.ram) + '</td></tr>';
    }).join("");

    var feats = (d.features || []).map(function (f) {
      return '<li>' + esc(f) + '</li>';
    }).join("");

    var posterUrl = resolvePath(d.poster || "/uploads/hpc-poster.jpg");
    var posterHtml = posterUrl
      ? '<div class="amdd-poster-box"><img src="' + esc(posterUrl) + '" alt="MHPC Poster" onerror="this.closest(\'.amdd-poster-box\').style.display=\'none\'"></div>'
      : '';

    var swHtml = (d.software || []).map(function (g) {
      var chips = (g.items || []).map(function (it) {
        return '<span class="amdd-chip">' + esc(it) + '</span>';
      }).join("");
      return '<div class="amdd-sw-card">'
        + '<div class="amdd-card-tag">' + esc(g.tag) + '</div>'
        + '<h3 class="amdd-card-title">' + esc(g.title) + '</h3>'
        + '<div class="amdd-chips">' + chips + '</div>'
        + '</div>';
    }).join("");

    var themesHtml = (d.themes || []).map(function (t) {
      return '<div class="amdd-sw-card">'
        + '<div class="amdd-card-tag">' + esc(t.tag) + '</div>'
        + '<h3 class="amdd-card-title">' + esc(t.title) + '</h3>'
        + '<p class="amdd-card-desc">' + esc(t.desc) + '</p>'
        + '</div>';
    }).join("");

    root.innerHTML =
      '<div class="amdd-sub-hero" style="--amdd-hero-bg:url(\'' + esc(banner) + '\')">'
        + '<div class="amdd-sub-wrap">'
          + '<div class="amdd-sub-eyebrow">' + esc(hero.eyebrow) + '</div>'
          + '<h1 class="amdd-sub-h1">' + esc(hero.title) + '</h1>'
          + '<p class="amdd-sub-lead">' + esc(hero.lead) + '</p>'
          + '<div class="amdd-kpi-row">' + kpis + '</div>'
        + '</div>'
      + '</div>'
      + '<div class="amdd-sec"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Cluster Workflow</div>'
        + '<h2 class="amdd-h2">How the MHPC Cluster Works</h2>'
        + '<p class="amdd-subtext">Users access the master server over secure SSH, manage simulation inputs in a shared NFS directory, and dispatch parallel workloads automatically via Slurm.</p>'
        + '<div class="amdd-steps">' + steps + '</div>'
        + '<div class="amdd-two-col">'
          + '<div>'
            + '<div class="amdd-kicker" style="margin-bottom:.65rem">Hardware Specification</div>'
            + '<div class="amdd-table-wrap"><table class="amdd-table"><thead><tr><th>Node</th><th>Processor (CPU)</th><th>Memory (RAM)</th></tr></thead><tbody>' + nodes + '</tbody></table></div>'
          + '</div>'
          + '<div class="amdd-feat-box">'
            + '<div class="amdd-kicker">Center Highlights</div>'
            + '<h3 class="amdd-card-title" style="margin-bottom:.2rem">Key Operational Features</h3>'
            + '<ul class="amdd-feat-list">' + feats + '</ul>'
          + '</div>'
        + '</div>'
        + posterHtml
      + '</div></div>'
      + '<div class="amdd-sec alt"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Computational Ecosystem</div>'
        + '<h2 class="amdd-h2">Installed Software &amp; Scientific Codes</h2>'
        + '<p class="amdd-subtext">Pre-configured and optimized scientific packages covering electronic-structure theory, classical/ML molecular dynamics, and continuum device modelling.</p>'
        + '<div class="amdd-sw-grid">' + swHtml + '</div>'
      + '</div></div>'
      + '<div class="amdd-sec"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Cluster-Enabled Science</div>'
        + '<h2 class="amdd-h2">Computational Research &amp; Selected Publications</h2>'
        + '<p class="amdd-subtext">Representative computational studies and peer-reviewed publications powered by MHPC resources.</p>'
        + '<div class="amdd-sw-grid" style="margin-bottom:2.2rem">' + themesHtml + '</div>'
        + '<div class="amdd-pub-list">' + renderPubItems(d.publications) + '</div>'
        + '<a href="' + esc(resolvePath("/publications/")) + '" class="amdd-btn-outline">View All Group Publications &rarr;</a>'
      + '</div></div>'
      + '<div class="amdd-sec alt"><div class="amdd-sub-wrap">'
        + '<div class="amdd-kicker">Cluster Access &amp; Support</div>'
        + '<h2 class="amdd-h2">Access Policy &amp; Contact</h2>'
        + '<div class="amdd-contact-grid" style="margin-top:1.4rem">'
          + '<div class="amdd-contact-panel">'
            + renderContactsList(d.contacts)
            + '<div class="amdd-person-row">'
              + '<div class="amdd-person-role">Access Policy</div>'
              + '<p class="amdd-card-desc" style="margin-top:.3rem">' + esc(d.access_policy) + '</p>'
            + '</div>'
          + '</div>'
          + '<div class="amdd-contact-panel navy">'
            + '<div>'
              + '<div class="amdd-sub-eyebrow" style="margin-bottom:.75rem">Account Request</div>'
              + '<h3 style="font-size:1.25rem;font-weight:700;color:#FFFFFF;margin:0 0 .55rem;line-height:1.3">' + esc(d.cta_title) + '</h3>'
              + '<p style="font-size:.9rem;color:#CBD5E1;line-height:1.62;margin:0">' + esc(d.cta_desc) + '</p>'
            + '</div>'
            + '<div style="display:flex;flex-wrap:wrap;gap:.75rem">'
              + '<a href="' + esc(d.cta_email || "mailto:m.moaddeli@shirazu.ac.ir") + '" class="amdd-btn-solid">Request Account &rarr;</a>'
              + '<a href="' + esc(resolvePath("/lab/")) + '" class="amdd-btn-solid" style="background:rgba(255,255,255,0.12);color:#FFFFFF !important;border:1px solid rgba(255,255,255,0.22)">Visit Solar Cells Lab &rarr;</a>'
            + '</div>'
          + '</div>'
        + '</div>'
      + '</div></div>';
  }

  function renderCourses() {
    var root = document.getElementById("amdd-courses-root");
    if (!root) return;
    var d = parseMeta("amdd-courses-data");
    if (!d) return;
    var hero = d.hero || {};
    var groups = d.groups || [];

    var sectionsHtml = groups.map(function (g, idx) {
      var altCls = (idx % 2 === 1) ? " alt" : "";
      var colCls = (Number(g.columns) === 3 || (g.courses && g.courses.length === 3)) ? " three" : "";
      var cards = (g.courses || []).map(function (c) {
        var links = [];
        if (c.syllabus_url) {
          links.push('<a href="' + esc(resolvePath(c.syllabus_url)) + '" target="_blank" rel="noopener" class="amdd-t-dl">Syllabus PDF &rarr;</a>');
        }
        if (c.slides_url) {
          links.push('<a href="' + esc(resolvePath(c.slides_url)) + '" target="_blank" rel="noopener" class="amdd-t-dl">Lecture Notes &rarr;</a>');
        }
        var footHtml = links.length
          ? '<div style="display:flex;flex-wrap:wrap;gap:.45rem">' + links.join("") + '</div>'
          : '<span class="amdd-t-tag">' + esc(c.materials_note || "Syllabus & Lecture Notes · Available per semester") + '</span>';

        return '<div class="amdd-t-card">'
          + '<div>'
            + '<span class="amdd-t-badge">' + esc(c.badge) + '</span>'
            + '<h3 class="amdd-t-title">' + esc(c.title) + '</h3>'
            + '<p class="amdd-t-desc">' + esc(c.desc) + '</p>'
          + '</div>'
          + '<div class="amdd-t-foot">' + footHtml + '</div>'
        + '</div>';
      }).join("");

      var noteBox = (idx === groups.length - 1)
        ? '<div class="amdd-t-note">'
            + '<div><h3>' + esc(d.note_title || "Course Materials & Laboratory Workshops") + '</h3><p>' + esc(d.note_desc || "") + '</p></div>'
            + '<div style="display:flex;flex-wrap:wrap;gap:.7rem">'
              + '<a href="' + esc(resolvePath("/lab/")) + '" class="amdd-t-btn">Lab Workshops &rarr;</a>'
              + '<a href="' + esc(resolvePath("/members/kanani/")) + '" class="amdd-t-btn" style="background:rgba(255,255,255,0.12);color:#FFFFFF !important;border:1px solid rgba(255,255,255,0.24)">Instructor Profile</a>'
            + '</div>'
          + '</div>'
        : '';

      return '<div class="amdd-t-sec' + altCls + '"><div class="amdd-t-wrap">'
        + '<div class="amdd-t-head"><div>'
          + '<div class="amdd-t-kicker">' + esc(g.kicker) + '</div>'
          + '<h2 class="amdd-t-h2">' + esc(g.title) + '</h2>'
        + '</div></div>'
        + '<div class="amdd-t-grid' + colCls + '">' + cards + '</div>'
        + noteBox
      + '</div></div>';
    }).join("");

    root.innerHTML =
      '<div class="amdd-t-hero"><div class="amdd-t-wrap">'
        + '<div class="amdd-t-pill">' + esc(hero.pill) + '</div>'
        + '<h1 class="amdd-t-h1">' + esc(hero.title) + '</h1>'
        + '<p class="amdd-t-lead">' + esc(hero.lead) + '</p>'
      + '</div></div>'
      + sectionsHtml;
  }

  function renderContact() {
    var root = document.getElementById("amdd-contact-root");
    if (!root) return;
    var s = parseMeta("amdd-settings-data");
    if (!s || !s.contact) return;
    var c = s.contact;
    var p = c.primary || {};
    var f = c.facility || {};

    var profiles = [];
    if (p.scholar) profiles.push('<a href="' + esc(p.scholar) + '" target="_blank" rel="noopener">Google Scholar</a>');
    if (p.orcid) profiles.push('<a href="' + esc(p.orcid) + '" target="_blank" rel="noopener">ORCID</a>');
    if (p.university_page) profiles.push('<a href="' + esc(p.university_page) + '" target="_blank" rel="noopener">Shiraz University Page</a>');
    if (p.profile) profiles.push('<a href="' + esc(resolvePath(p.profile)) + '">Full Profile &rarr;</a>');

    var phoneRow = p.phone
      ? '<div><div class="amdd-c-row-label">Phone</div><div class="amdd-c-row-val">' + esc(p.phone) + '</div></div>'
      : '';

    var quickHtml = (c.quick_cards || []).map(function (q) {
      return '<div class="amdd-c-mini">'
        + '<div><h3>' + esc(q.title) + '</h3><p>' + esc(q.desc) + '</p></div>'
        + '<a href="' + esc(resolvePath(q.link_url)) + '" class="amdd-c-mini-link">' + esc(q.link_label) + ' &rarr;</a>'
        + '</div>';
    }).join("");

    root.innerHTML =
      '<div class="amdd-c-hero"><div class="amdd-c-wrap">'
        + '<div class="amdd-c-pill">' + esc(c.hero_pill) + '</div>'
        + '<h1 class="amdd-c-h1">' + esc(c.hero_title) + '</h1>'
        + '<p class="amdd-c-lead">' + esc(c.hero_lead) + '</p>'
      + '</div></div>'
      + '<div class="amdd-c-sec"><div class="amdd-c-wrap"><div class="amdd-c-grid">'
        + '<div class="amdd-c-card">'
          + '<div>'
            + '<div class="amdd-c-kicker">' + esc(p.kicker) + '</div>'
            + '<h2 class="amdd-c-name">' + esc(p.name) + '</h2>'
            + '<p class="amdd-c-role">' + esc(p.role) + '</p>'
            + '<div class="amdd-c-rows">'
              + '<div><div class="amdd-c-row-label">Affiliation &amp; Address</div><div class="amdd-c-row-val">' + esc(p.address) + '</div></div>'
              + phoneRow
              + '<div><div class="amdd-c-row-label">Academic Email</div><div class="amdd-c-row-val"><a href="mailto:' + esc(p.email) + '">' + esc(p.email) + '</a></div></div>'
              + (profiles.length ? '<div><div class="amdd-c-row-label">Academic Profiles</div><div class="amdd-c-row-val">' + profiles.join(" &middot; ") + '</div></div>' : '')
            + '</div>'
          + '</div>'
          + '<div class="amdd-c-actions">'
            + '<a href="mailto:' + esc(p.email) + '?subject=AMDD%20Research%20Group%20Inquiry" class="amdd-c-btn-primary">Send Email &rarr;</a>'
            + '<a href="' + esc(resolvePath("/research/#open-positions")) + '" class="amdd-c-btn-outline">View Open Positions</a>'
          + '</div>'
        + '</div>'
        + '<div class="amdd-c-card navy">'
          + '<div>'
            + '<div class="amdd-c-kicker">' + esc(f.kicker) + '</div>'
            + '<h2 class="amdd-c-name">' + esc(f.title) + '</h2>'
            + '<p class="amdd-c-role">' + esc(f.desc) + '</p>'
            + '<div style="border-top:1px solid rgba(255,255,255,0.16);padding-top:1rem;margin-top:.6rem">'
              + '<div style="font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#94A3B8;margin-bottom:.2rem">' + esc(f.manager_role) + '</div>'
              + '<div style="font-size:1.08rem;font-weight:700;color:#FFFFFF;margin-bottom:.2rem">' + esc(f.manager_name) + '</div>'
              + '<div style="font-size:.88rem;color:#CBD5E1;margin-bottom:.65rem">' + esc(f.manager_email)
                + (f.manager_profile ? ' &middot; <a href="' + esc(resolvePath(f.manager_profile)) + '" style="color:#FFFFFF;text-decoration:underline;text-underline-offset:3px">Profile &rarr;</a>' : '')
              + '</div>'
            + '</div>'
          + '</div>'
          + '<div class="amdd-c-actions">'
            + '<a href="mailto:' + esc(f.manager_email) + '?cc=' + esc(p.email || "") + '&amp;subject=Lab%20or%20MHPC%20Access%20Request" class="amdd-c-btn-white">Email Facility Manager &rarr;</a>'
            + '<a href="' + esc(resolvePath("/hpc/")) + '" class="amdd-c-btn-ghost">MHPC Details</a>'
          + '</div>'
        + '</div>'
      + '</div></div></div>'
      + '<div class="amdd-c-sec alt"><div class="amdd-c-wrap"><div class="amdd-c-subgrid">' + quickHtml + '</div></div></div>';
  }

  function initCmsPages() {
    renderLab();
    renderHpc();
    renderCourses();
    renderContact();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCmsPages);
  } else {
    initCmsPages();
  }
})();
</script>
"""

AMDD_RESEARCH_HTML = r"""{{- with hugo.Data.research -}}
<meta id="amdd-research-data" name="amdd-research-data" content="{{ . | jsonify }}">
<meta id="amdd-research-base" name="amdd-research-base" content="{{ site.Home.RelPermalink }}">
<style>
  .amdd-r-status.completed {
    color: #475569;
    background: #F1F5F9;
    border-color: #CBD5E1;
  }
</style>
<script>
(function () {
  var baseEl = document.getElementById("amdd-research-base");
  var BASE = baseEl ? (baseEl.getAttribute("content") || "/") : "/";
  if (!BASE) BASE = "/";
  if (BASE.charAt(BASE.length - 1) !== "/") BASE += "/";

  function resolvePath(p) {
    if (!p || typeof p !== "string") return "";
    if (/^(https?:|mailto:|#)/i.test(p)) return p;
    if (BASE !== "/" && p.indexOf(BASE) === 0) return p;
    if (p.charAt(0) === "/") return BASE + p.slice(1);
    return BASE + p;
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initResearch() {
    var dataEl = document.getElementById("amdd-research-data");
    if (!dataEl) return;
    var data;
    try {
      data = JSON.parse(dataEl.getAttribute("content") || "{}");
    } catch (e) {
      return;
    }

    var pillars = Array.isArray(data.pillars) ? data.pillars : [];

    /* 1. Home page research pillars */
    var homePillarsRoot = document.getElementById("amdd-home-pillars-root");
    if (homePillarsRoot && pillars.length) {
      homePillarsRoot.innerHTML = pillars.map(function (pl) {
        var anchor = resolvePath("/research/#" + (pl.id || ""));
        var imgSrc = resolvePath(pl.image);
        return '<div class="amdd-card">'
          + '<div class="amdd-img wide"><img src="' + esc(imgSrc) + '" alt="' + esc(pl.title) + '" onerror="this.style.display=\'none\'"></div>'
          + '<div class="amdd-body">'
            + '<div class="amdd-title"><a href="' + esc(anchor) + '">' + esc(pl.title) + '</a></div>'
            + '<p class="amdd-desc">' + esc(pl.short_desc || pl.full_desc || "") + '</p>'
            + '<a href="' + esc(anchor) + '" class="amdd-link">Explore &rarr;</a>'
          + '</div>'
        + '</div>';
      }).join("");
    }

    /* 2. Research page pillars */
    var resPillarsRoot = document.getElementById("amdd-research-pillars-root");
    if (resPillarsRoot && pillars.length) {
      resPillarsRoot.innerHTML = '<div class="amdd-r-pillars">' + pillars.map(function (pl, idx) {
        var imgSrc = resolvePath(pl.image);
        var linkHref = resolvePath(pl.link || "#projects");
        var chips = (pl.chips || []).map(function (ch) {
          return '<span class="amdd-r-chip">' + esc(ch) + '</span>';
        }).join("");
        var badgeNum = pl.number || (String(idx + 1).padStart(2, "0") + " · " + (pl.label || "RESEARCH").toUpperCase());
        var arrow = (String(pl.link || "").charAt(0) === "#") ? "&darr;" : "&rarr;";
        return '<div class="amdd-r-pillar" id="' + esc(pl.id || ("pillar-" + (idx + 1))) + '">'
          + '<div class="amdd-r-pillar-img">'
            + '<img src="' + esc(imgSrc) + '" alt="' + esc(pl.title) + '" onerror="this.style.display=\'none\'">'
            + '<span class="amdd-r-pillar-num">' + esc(badgeNum) + '</span>'
          + '</div>'
          + '<div class="amdd-r-pillar-body">'
            + '<h3 class="amdd-r-card-title">' + esc(pl.title) + '</h3>'
            + '<p class="amdd-r-card-desc">' + esc(pl.full_desc || pl.short_desc || "") + '</p>'
            + (chips ? '<div class="amdd-r-chips">' + chips + '</div>' : '')
            + '<a href="' + esc(linkHref) + '" class="amdd-r-more">' + esc(pl.link_label || "Learn more") + ' ' + arrow + '</a>'
          + '</div>'
        + '</div>';
      }).join("") + '</div>';
    }

    /* 3. Projects with dynamic pillar filters */
    var projRoot = document.getElementById("amdd-projects-root");
    if (projRoot && Array.isArray(data.projects)) {
      var projects = data.projects;
      var filters = [{ key: "all", label: "All Projects" }];
      var seen = { all: true };
      pillars.forEach(function (pl) {
        if (pl.id && !seen[pl.id]) {
          seen[pl.id] = true;
          filters.push({ key: pl.id, label: pl.label || pl.title });
        }
      });
      projects.forEach(function (p) {
        if (p.pillar && !seen[p.pillar]) {
          seen[p.pillar] = true;
          filters.push({ key: p.pillar, label: p.pillar_label || p.pillar });
        }
      });
      var activeFilter = "all";

      function renderProjects() {
        var counts = { all: projects.length };
        projects.forEach(function (p) {
          var k = p.pillar || "other";
          counts[k] = (counts[k] || 0) + 1;
        });

        var tabsHtml = '<div class="amdd-r-tabs">';
        filters.forEach(function (f) {
          var c = counts[f.key] || 0;
          if (f.key !== "all" && c === 0) return;
          var cls = "amdd-r-tab" + (activeFilter === f.key ? " active" : "");
          tabsHtml += '<button type="button" class="' + cls + '" data-filter="' + esc(f.key) + '">'
            + esc(f.label) + '<span class="amdd-r-count">' + c + '</span></button>';
        });
        tabsHtml += "</div>";

        var filtered = activeFilter === "all"
          ? projects
          : projects.filter(function (p) { return p.pillar === activeFilter; });

        var cardsHtml = '<div class="amdd-r-proj-grid">';
        filtered.forEach(function (p) {
          var imgSrc = resolvePath(p.image);
          var linkHref = resolvePath(p.link);
          var statusText = String(p.status || "Active");
          var isCompleted = /complete|finish|closed|archive/i.test(statusText);
          var tagsHtml = "";
          if (Array.isArray(p.tags) && p.tags.length) {
            tagsHtml = '<div class="amdd-r-chips">' + p.tags.map(function (t) {
              return '<span class="amdd-r-chip">' + esc(t) + "</span>";
            }).join("") + "</div>";
          }

          cardsHtml += '<article class="amdd-r-proj-card">';
          if (imgSrc) {
            cardsHtml += '<div class="amdd-r-proj-img">'
              + '<img src="' + esc(imgSrc) + '" alt="' + esc(p.title) + '" loading="lazy" onerror="this.parentElement.style.display=\'none\'">'
              + '<span class="amdd-r-pillar-badge">' + esc(p.pillar_label || p.pillar) + "</span>"
              + "</div>";
          }
          cardsHtml += '<div class="amdd-r-proj-body">'
            + '<div class="amdd-r-proj-top">'
            + '<span class="amdd-r-status' + (isCompleted ? ' completed' : '') + '">' + esc(statusText) + "</span>"
            + (p.lead ? '<span class="amdd-r-lead">' + esc(p.lead) + "</span>" : "")
            + "</div>"
            + '<h3 class="amdd-r-card-title">' + esc(p.title) + "</h3>"
            + '<p class="amdd-r-card-desc">' + esc(p.summary) + "</p>"
            + tagsHtml
            + (linkHref ? '<a href="' + esc(linkHref) + '" class="amdd-r-more">Related outputs &rarr;</a>' : "")
            + "</div></article>";
        });
        cardsHtml += "</div>";

        projRoot.innerHTML = tabsHtml + cardsHtml;
        projRoot.querySelectorAll(".amdd-r-tab").forEach(function (btn) {
          btn.addEventListener("click", function () {
            activeFilter = btn.getAttribute("data-filter") || "all";
            renderProjects();
          });
        });
      }

      renderProjects();
    }

    /* 4. Open Positions */
    var posRoot = document.getElementById("amdd-positions-root");
    if (posRoot && Array.isArray(data.open_positions)) {
      var posHtml = '<div class="amdd-r-pos-grid">';
      data.open_positions.forEach(function (pos) {
        var isOpen = String(pos.status || "Open").toLowerCase() === "open";
        var subject = encodeURIComponent(pos.contact_subject || ("AMDD Position Inquiry: " + (pos.title || "")));
        var mailHref = "mailto:mkanani@shirazu.ac.ir?subject=" + subject;
        var reqHtml = "";
        if (Array.isArray(pos.requirements) && pos.requirements.length) {
          reqHtml = '<ul class="amdd-r-req-list">' + pos.requirements.map(function (r) {
            return "<li>" + esc(r) + "</li>";
          }).join("") + "</ul>";
        }

        posHtml += '<div class="amdd-r-pos-card' + (isOpen ? "" : " closed") + '">'
          + '<div>'
          + '<div class="amdd-r-pos-meta">'
          + '<span class="amdd-r-badge-status ' + (isOpen ? "open" : "closed") + '">' + esc(pos.status || "Open") + "</span>"
          + '<span class="amdd-r-badge-level">' + esc(pos.level) + "</span>"
          + (pos.pillar ? '<span class="amdd-r-badge-pillar">' + esc(pos.pillar) + "</span>" : "")
          + "</div>"
          + '<h3 class="amdd-r-card-title">' + esc(pos.title) + "</h3>"
          + '<p class="amdd-r-card-desc">' + esc(pos.summary) + "</p>"
          + reqHtml
          + "</div>"
          + '<div class="amdd-r-pos-foot">'
          + (isOpen
            ? '<a href="' + mailHref + '" class="amdd-r-apply-btn">Inquire &amp; Apply via Email &rarr;</a>'
            : '<span class="amdd-r-closed-note">Position currently filled</span>')
          + "</div></div>";
      });
      posHtml += "</div>";
      posRoot.innerHTML = posHtml;
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initResearch);
  } else {
    initResearch();
  }
})();
</script>
{{- end -}}
"""

LAB_MD = r"""---
title: 'Solar Cells Laboratory'
summary: 'Fabrication and Analysis of Solar Cells Laboratory at Shiraz University.'
type: landing

design:
  spacing: '0'

sections:
  - block: markdown
    id: lab-page
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        .amdd-sub-hero{width:100vw;margin-left:calc(50% - 50vw);background:linear-gradient(90deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.52) 48%,rgba(20,33,61,0.08) 100%),var(--amdd-hero-bg,url(/uploads/lab-banner.jpg)) right center/cover no-repeat #14213D;padding:4.2rem clamp(1.5rem,4vw,3.5rem) 3.8rem;box-sizing:border-box;text-align:left;color:#FFFFFF}
        .amdd-sub-wrap{width:min(1180px,92vw);margin:0 auto;text-align:left}
        .amdd-sub-eyebrow{display:inline-block;font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.16);padding:.3rem .78rem;border-radius:999px;margin:0 0 1.1rem}
        .amdd-sub-h1{font-size:clamp(1.8rem,3vw,2.5rem);font-weight:700;line-height:1.18;letter-spacing:-.02em;color:#FFFFFF;max-width:620px;margin:0 0 .95rem}
        .amdd-sub-lead{font-size:1.02rem;line-height:1.7;color:#CBD5E1;max-width:580px;margin:0 0 1.75rem}
        .amdd-sub-meta{display:flex;flex-wrap:wrap;gap:.65rem;max-width:640px}
        .amdd-sub-badge{font-size:.78rem;font-weight:500;color:#E2E8F0;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);padding:.34rem .75rem;border-radius:6px}
        .amdd-sec{width:100vw;margin-left:calc(50% - 50vw);padding:3.4rem 0;box-sizing:border-box;background:#FFFFFF}
        .amdd-sec.alt{background:#F6F7F9;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5}
        .amdd-kicker{font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#526075;margin:0 0 .4rem}
        .amdd-h2{font-size:clamp(1.38rem,2.1vw,1.82rem);font-weight:700;color:#14213D;letter-spacing:-.015em;line-height:1.25;margin:0 0 .55rem}
        .amdd-subtext{font-size:.96rem;color:#526075;line-height:1.68;max-width:740px;margin:0 0 2rem}
        .amdd-eq-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
        .amdd-card-box{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.45rem 1.5rem;display:flex;flex-direction:column;gap:.5rem;transition:border-color .2s ease,box-shadow .2s ease}
        .amdd-card-box:hover{border-color:#14213D;box-shadow:0 8px 22px rgba(20,33,61,0.06)}
        .amdd-card-tag{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#526075}
        .amdd-card-title{font-size:1.05rem;font-weight:700;color:#14213D;line-height:1.35;margin:0}
        .amdd-card-desc{font-size:.9rem;color:#526075;line-height:1.62;margin:0}
        .amdd-pub-list{display:flex;flex-direction:column;gap:.9rem}
        .amdd-pub-item{background:#FFFFFF;border:1px solid #E5E5E5;border-left:3px solid #14213D;border-radius:8px;padding:1.15rem 1.4rem;display:flex;justify-content:space-between;align-items:flex-start;gap:1.2rem}
        .amdd-pub-title{font-size:.98rem;font-weight:600;color:#14213D;line-height:1.45;margin:0 0 .35rem}
        .amdd-pub-meta{font-size:.86rem;color:#526075;line-height:1.5;margin:0}
        .amdd-pub-doi{flex:none;display:inline-flex;align-items:center;padding:.38rem .78rem;border-radius:6px;border:1px solid #CBD5E1;background:#F8FAFC;color:#14213D !important;font-size:.8rem;font-weight:600;text-decoration:none !important;white-space:nowrap;transition:background .2s ease,border-color .2s ease}
        .amdd-pub-doi:hover{background:#14213D;color:#FFFFFF !important;border-color:#14213D}
        .amdd-ws-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
        .amdd-ws-card{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.4rem 1.5rem;display:flex;flex-direction:column;justify-content:space-between;gap:.75rem}
        .amdd-ws-pill{display:inline-block;width:fit-content;font-size:.72rem;font-weight:600;color:#14213D;background:#EEF2F6;border:1px solid #DCE4EE;padding:.22rem .6rem;border-radius:4px}
        .amdd-contact-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:1.5rem;align-items:stretch}
        .amdd-contact-panel{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.65rem 1.85rem}
        .amdd-contact-panel.navy{background:#14213D;border-color:#14213D;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:1.2rem}
        .amdd-person-row{padding:.75rem 0;border-bottom:1px solid #E5E5E5}
        .amdd-person-row:last-child{border-bottom:none;padding-bottom:0}
        .amdd-person-role{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#526075}
        .amdd-person-name{font-size:1.02rem;font-weight:700;color:#14213D;margin:.15rem 0}
        .amdd-person-name a{color:#14213D !important;text-decoration:none !important;transition:color .2s ease}
        .amdd-person-name a:hover{color:#1D4E89 !important;text-decoration:underline !important}
        .amdd-person-mail{font-size:.88rem;color:#1D4E89 !important;text-decoration:none !important}
        .amdd-person-mail:hover{text-decoration:underline !important}
        .amdd-btn-solid{display:inline-flex;align-items:center;gap:.4rem;padding:.68rem 1.35rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-weight:600;font-size:.9rem;text-decoration:none !important;width:fit-content;transition:background .2s ease}
        .amdd-btn-solid:hover{background:#F1F5F9}
        .amdd-btn-outline{display:inline-flex;align-items:center;gap:.4rem;padding:.62rem 1.2rem;border-radius:6px;border:1px solid #14213D;color:#14213D !important;font-weight:600;font-size:.88rem;text-decoration:none !important;margin-top:1.25rem;transition:background .2s ease,color .2s ease}
        .amdd-btn-outline:hover{background:#14213D;color:#FFFFFF !important}
        @media(max-width:960px){.amdd-eq-grid,.amdd-ws-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.amdd-contact-grid{grid-template-columns:1fr}}
        @media(max-width:768px){.amdd-sub-hero{background:linear-gradient(180deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.78) 100%),var(--amdd-hero-bg,url(/uploads/lab-banner.jpg)) center/cover no-repeat #14213D}}
        @media(max-width:640px){.amdd-eq-grid,.amdd-ws-grid{grid-template-columns:1fr}.amdd-pub-item{flex-direction:column}}
        </style>
        <div id="amdd-lab-root"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---
"""

HPC_MD = r"""---
title: 'MHPC Center'
summary: 'Materials High-Performance Computing Center (MHPC) at Shiraz University.'
type: landing

design:
  spacing: '0'

sections:
  - block: markdown
    id: hpc-page
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        .amdd-sub-hero{width:100vw;margin-left:calc(50% - 50vw);background:linear-gradient(90deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.52) 48%,rgba(20,33,61,0.08) 100%),var(--amdd-hero-bg,url(/uploads/hpc-banner.jpg)) right center/cover no-repeat #14213D;padding:4.2rem clamp(1.5rem,4vw,3.5rem) 3.8rem;box-sizing:border-box;text-align:left;color:#FFFFFF}
        .amdd-sub-wrap{width:min(1180px,92vw);margin:0 auto;text-align:left}
        .amdd-sub-eyebrow{display:inline-block;font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.16);padding:.3rem .78rem;border-radius:999px;margin:0 0 1.1rem}
        .amdd-sub-h1{font-size:clamp(1.8rem,3vw,2.5rem);font-weight:700;line-height:1.18;letter-spacing:-.02em;color:#FFFFFF;max-width:620px;margin:0 0 .95rem}
        .amdd-sub-lead{font-size:1.02rem;line-height:1.7;color:#CBD5E1;max-width:580px;margin:0 0 1.85rem}
        .amdd-kpi-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.85rem;max-width:640px}
        .amdd-kpi{background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:.95rem 1.15rem}
        .amdd-kpi-val{font-size:1.28rem;font-weight:700;color:#FFFFFF;line-height:1.2}
        .amdd-kpi-lbl{font-size:.76rem;color:#CBD5E1;margin-top:.22rem}
        .amdd-sec{width:100vw;margin-left:calc(50% - 50vw);padding:3.4rem 0;box-sizing:border-box;background:#FFFFFF}
        .amdd-sec.alt{background:#F6F7F9;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5}
        .amdd-kicker{font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#526075;margin:0 0 .4rem}
        .amdd-h2{font-size:clamp(1.38rem,2.1vw,1.82rem);font-weight:700;color:#14213D;letter-spacing:-.015em;line-height:1.25;margin:0 0 .55rem}
        .amdd-subtext{font-size:.96rem;color:#526075;line-height:1.68;max-width:760px;margin:0 0 2rem}
        .amdd-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1.15rem;margin-bottom:2rem}
        .amdd-step{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.35rem 1.35rem}
        .amdd-step-num{font-size:1.35rem;font-weight:700;color:#14213D;line-height:1;margin-bottom:.55rem}
        .amdd-card-title{font-size:1.03rem;font-weight:700;color:#14213D;line-height:1.35;margin:0 0 .4rem}
        .amdd-card-desc{font-size:.89rem;color:#526075;line-height:1.62;margin:0}
        .amdd-card-tag{font-size:.7rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#526075;margin-bottom:.45rem}
        .amdd-two-col{display:grid;grid-template-columns:1.15fr .85fr;gap:1.5rem;align-items:start}
        .amdd-table-wrap{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;overflow:hidden}
        .amdd-table{width:100%;border-collapse:collapse;font-size:.92rem;text-align:left}
        .amdd-table thead th{background:#14213D;color:#FFFFFF;font-weight:600;padding:.9rem 1.15rem;font-size:.84rem;letter-spacing:.04em;text-transform:uppercase}
        .amdd-table tbody td{padding:.9rem 1.15rem;color:#1E293B;border-bottom:1px solid #E5E5E5}
        .amdd-table tbody tr:last-child td{border-bottom:none}
        .amdd-table tbody tr:nth-child(even){background:#FAFBFD}
        .amdd-feat-box{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.45rem 1.6rem}
        .amdd-feat-list{list-style:none;padding:0;margin:.75rem 0 0;display:flex;flex-direction:column;gap:.75rem}
        .amdd-feat-list li{font-size:.9rem;color:#1E293B;line-height:1.55;padding-left:1.15rem;position:relative}
        .amdd-feat-list li::before{content:'';position:absolute;left:0;top:.52rem;width:6px;height:6px;border-radius:50%;background:#14213D}
        .amdd-poster-box{margin-top:1.75rem;background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1rem;text-align:center}
        .amdd-poster-box img{max-width:100%;height:auto;border-radius:6px;margin:0 auto;display:block}
        .amdd-sw-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
        .amdd-sw-card{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.4rem 1.5rem}
        .amdd-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:.85rem}
        .amdd-chip{font-size:.8rem;font-weight:500;color:#14213D;background:#F6F7F9;border:1px solid #DCE4EE;padding:.28rem .68rem;border-radius:5px}
        .amdd-pub-list{display:flex;flex-direction:column;gap:.9rem}
        .amdd-pub-item{background:#FFFFFF;border:1px solid #E5E5E5;border-left:3px solid #14213D;border-radius:8px;padding:1.15rem 1.4rem;display:flex;justify-content:space-between;align-items:flex-start;gap:1.2rem}
        .amdd-pub-title{font-size:.98rem;font-weight:600;color:#14213D;line-height:1.45;margin:0 0 .35rem}
        .amdd-pub-meta{font-size:.86rem;color:#526075;line-height:1.5;margin:0}
        .amdd-pub-doi{flex:none;display:inline-flex;align-items:center;padding:.38rem .78rem;border-radius:6px;border:1px solid #CBD5E1;background:#F8FAFC;color:#14213D !important;font-size:.8rem;font-weight:600;text-decoration:none !important;white-space:nowrap;transition:background .2s ease,border-color .2s ease}
        .amdd-pub-doi:hover{background:#14213D;color:#FFFFFF !important;border-color:#14213D}
        .amdd-contact-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:1.5rem;align-items:stretch}
        .amdd-contact-panel{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.65rem 1.85rem}
        .amdd-contact-panel.navy{background:#14213D;border-color:#14213D;color:#FFFFFF;display:flex;flex-direction:column;justify-content:space-between;gap:1.2rem}
        .amdd-person-row{padding:.75rem 0;border-bottom:1px solid #E5E5E5}
        .amdd-person-row:last-child{border-bottom:none;padding-bottom:0}
        .amdd-person-role{font-size:.72rem;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#526075}
        .amdd-person-name{font-size:1.02rem;font-weight:700;color:#14213D;margin:.15rem 0}
        .amdd-person-name a{color:#14213D !important;text-decoration:none !important;transition:color .2s ease}
        .amdd-person-name a:hover{color:#1D4E89 !important;text-decoration:underline !important}
        .amdd-person-mail{font-size:.88rem;color:#1D4E89 !important;text-decoration:none !important}
        .amdd-person-mail:hover{text-decoration:underline !important}
        .amdd-btn-solid{display:inline-flex;align-items:center;gap:.4rem;padding:.68rem 1.35rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-weight:600;font-size:.9rem;text-decoration:none !important;width:fit-content;transition:background .2s ease}
        .amdd-btn-solid:hover{background:#F1F5F9}
        .amdd-btn-outline{display:inline-flex;align-items:center;gap:.4rem;padding:.62rem 1.2rem;border-radius:6px;border:1px solid #14213D;color:#14213D !important;font-weight:600;font-size:.88rem;text-decoration:none !important;margin-top:1.25rem;transition:background .2s ease,color .2s ease}
        .amdd-btn-outline:hover{background:#14213D;color:#FFFFFF !important}
        @media(max-width:960px){.amdd-kpi-row,.amdd-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.amdd-two-col,.amdd-sw-grid,.amdd-contact-grid{grid-template-columns:1fr}}
        @media(max-width:768px){.amdd-sub-hero{background:linear-gradient(180deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.78) 100%),var(--amdd-hero-bg,url(/uploads/hpc-banner.jpg)) center/cover no-repeat #14213D}}
        @media(max-width:600px){.amdd-kpi-row,.amdd-steps{grid-template-columns:1fr}.amdd-pub-item{flex-direction:column}}
        </style>
        <div id="amdd-hpc-root"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---
"""

TEACHING_MD = r"""---
title: 'Courses'
summary: 'Graduate and undergraduate courses taught by Dr. Mansour Kanani at Shiraz University.'
type: landing

design:
  spacing: '0'

sections:
  - block: markdown
    id: courses-page
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        .amdd-t-hero{width:100vw;margin-left:calc(50% - 50vw);background:radial-gradient(circle at 80% 30%,rgba(45,212,191,0.13) 0%,rgba(20,33,61,0) 45%),#14213D;padding:3.8rem clamp(1.5rem,4vw,3.5rem) 3.3rem;box-sizing:border-box;text-align:left;color:#FFFFFF}
        .amdd-t-wrap{width:min(1180px,92vw);margin:0 auto;text-align:left}
        .amdd-t-pill{display:inline-block;font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);padding:.28rem .78rem;border-radius:999px;margin:0 0 1rem !important}
        .amdd-t-h1{font-size:clamp(1.85rem,3vw,2.5rem) !important;font-weight:700 !important;line-height:1.18 !important;letter-spacing:-.02em;color:#FFFFFF !important;margin:0 0 .85rem !important}
        .amdd-t-lead{font-size:1.02rem;line-height:1.7;color:#CBD5E1 !important;max-width:720px;margin:0 !important}
        .amdd-t-sec{width:100vw;margin-left:calc(50% - 50vw);padding:3.3rem 0;box-sizing:border-box;background:#FFFFFF}
        .amdd-t-sec.alt{background:#F6F7F9;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5}
        .amdd-t-head{display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:1.6rem}
        .amdd-t-kicker{font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#526075;margin:0 0 .35rem !important}
        .amdd-t-h2{font-size:clamp(1.35rem,2.1vw,1.75rem) !important;font-weight:700 !important;color:#14213D !important;margin:0 !important;line-height:1.25 !important}
        .amdd-t-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.3rem}
        .amdd-t-grid.three{grid-template-columns:repeat(3,minmax(0,1fr))}
        .amdd-t-card{background:#FFFFFF;border:1px solid #E5E5E5;border-top:3px solid #14213D;border-radius:10px;padding:1.45rem 1.55rem;display:flex;flex-direction:column;justify-content:space-between;gap:1rem;transition:border-color .2s ease,box-shadow .2s ease}
        .amdd-t-card:hover{border-color:#14213D;box-shadow:0 8px 22px rgba(20,33,61,0.06)}
        .amdd-t-badge{display:inline-block;width:fit-content;font-size:.7rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#14213D;background:#EEF2F6;border:1px solid #DCE4EE;padding:.2rem .58rem;border-radius:4px;margin-bottom:.65rem}
        .amdd-t-title{font-size:1.08rem !important;font-weight:700 !important;color:#14213D !important;line-height:1.35 !important;margin:0 0 .45rem !important}
        .amdd-t-desc{font-size:.89rem;color:#526075;line-height:1.62;margin:0 !important}
        .amdd-t-foot{padding-top:.8rem;border-top:1px solid #F1F5F9;display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:space-between}
        .amdd-t-tag{font-size:.75rem;font-weight:600;color:#64748B;background:#F8FAFC;border:1px solid #E2E8F0;padding:.22rem .6rem;border-radius:4px}
        .amdd-t-dl{display:inline-flex;align-items:center;gap:.3rem;font-size:.78rem;font-weight:600;color:#14213D !important;background:#EEF2F6;border:1px solid #CBD5E1;padding:.3rem .72rem;border-radius:5px;text-decoration:none !important;transition:all .18s ease}
        .amdd-t-dl:hover{background:#14213D;color:#FFFFFF !important;border-color:#14213D}
        .amdd-t-note{margin-top:2rem;background:#14213D;border-radius:10px;padding:1.7rem 2rem;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1.2rem;color:#FFFFFF}
        .amdd-t-note h3{font-size:1.2rem !important;font-weight:700 !important;color:#FFFFFF !important;margin:0 0 .3rem !important}
        .amdd-t-note p{font-size:.9rem;color:#CBD5E1 !important;line-height:1.6;max-width:650px;margin:0 !important}
        .amdd-t-btn{display:inline-flex;align-items:center;gap:.4rem;padding:.68rem 1.3rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-size:.88rem;font-weight:600;text-decoration:none !important;white-space:nowrap}
        .amdd-t-btn:hover{background:#F1F5F9}
        @media(max-width:920px){.amdd-t-grid.three{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:680px){.amdd-t-grid,.amdd-t-grid.three{grid-template-columns:1fr}}
        </style>
        <div id="amdd-courses-root"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---
"""

CONTACT_MD = r"""---
title: 'Contact'
summary: 'Contact the AMDD Research Group, Solar Cells Laboratory, and MHPC Center at Shiraz University.'
type: landing

design:
  spacing: '0'

sections:
  - block: markdown
    id: contact-page
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        .amdd-c-hero{width:100vw;margin-left:calc(50% - 50vw);background:radial-gradient(circle at 82% 28%,rgba(45,212,191,0.13) 0%,rgba(20,33,61,0) 45%),#14213D;padding:3.8rem clamp(1.5rem,4vw,3.5rem) 3.3rem;box-sizing:border-box;text-align:left;color:#FFFFFF}
        .amdd-c-wrap{width:min(1180px,92vw);margin:0 auto;text-align:left}
        .amdd-c-pill{display:inline-block;font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);padding:.28rem .78rem;border-radius:999px;margin:0 0 1rem !important}
        .amdd-c-h1{font-size:clamp(1.85rem,3vw,2.5rem) !important;font-weight:700 !important;line-height:1.18 !important;letter-spacing:-.02em;color:#FFFFFF !important;margin:0 0 .85rem !important}
        .amdd-c-lead{font-size:1.02rem;line-height:1.7;color:#CBD5E1 !important;max-width:700px;margin:0 !important}
        .amdd-c-sec{width:100vw;margin-left:calc(50% - 50vw);padding:3.4rem 0;box-sizing:border-box;background:#FFFFFF}
        .amdd-c-sec.alt{background:#F6F7F9;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5}
        .amdd-c-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:1.75rem;align-items:stretch}
        .amdd-c-card{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:10px;padding:1.85rem 2rem;display:flex;flex-direction:column;justify-content:space-between;gap:1.25rem}
        .amdd-c-card.navy{background:#14213D;border-color:#14213D;color:#FFFFFF}
        .amdd-c-kicker{font-size:.72rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:#526075;margin:0 0 .35rem !important}
        .amdd-c-card.navy .amdd-c-kicker{color:#CBD5E1}
        .amdd-c-name{font-size:1.35rem !important;font-weight:700 !important;color:#14213D !important;margin:0 0 .35rem !important;line-height:1.3 !important}
        .amdd-c-card.navy .amdd-c-name{color:#FFFFFF !important}
        .amdd-c-role{font-size:.93rem;color:#526075;line-height:1.6;margin:0 0 1rem !important}
        .amdd-c-card.navy .amdd-c-role{color:#CBD5E1 !important}
        .amdd-c-rows{border-top:1px solid #EEF2F6;padding-top:1rem;display:flex;flex-direction:column;gap:.8rem}
        .amdd-c-row-label{font-size:.72rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#64748B;margin-bottom:.15rem}
        .amdd-c-row-val{font-size:.94rem;color:#1E293B;line-height:1.55}
        .amdd-c-row-val a{color:#14213D !important;font-weight:600;text-decoration:none !important}
        .amdd-c-row-val a:hover{text-decoration:underline !important;text-underline-offset:3px}
        .amdd-c-actions{display:flex;flex-wrap:wrap;gap:.7rem;margin-top:.5rem}
        .amdd-c-btn-primary{display:inline-flex;align-items:center;gap:.4rem;padding:.7rem 1.35rem;border-radius:6px;background:#14213D;color:#FFFFFF !important;font-size:.88rem;font-weight:600;text-decoration:none !important;transition:background .2s ease}
        .amdd-c-btn-primary:hover{background:#1E3A5F}
        .amdd-c-btn-outline{display:inline-flex;align-items:center;gap:.4rem;padding:.68rem 1.15rem;border-radius:6px;border:1px solid #CBD5E1;background:#F8FAFC;color:#14213D !important;font-size:.85rem;font-weight:600;text-decoration:none !important;transition:all .2s ease}
        .amdd-c-btn-outline:hover{border-color:#14213D;background:#EEF2F6}
        .amdd-c-btn-white{display:inline-flex;align-items:center;gap:.4rem;padding:.7rem 1.35rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-size:.88rem;font-weight:600;text-decoration:none !important;transition:background .2s ease}
        .amdd-c-btn-white:hover{background:#F1F5F9}
        .amdd-c-btn-ghost{display:inline-flex;align-items:center;gap:.4rem;padding:.68rem 1.15rem;border-radius:6px;border:1px solid rgba(255,255,255,0.28);background:rgba(255,255,255,0.08);color:#FFFFFF !important;font-size:.85rem;font-weight:600;text-decoration:none !important;transition:background .2s ease}
        .amdd-c-btn-ghost:hover{background:rgba(255,255,255,0.16)}
        .amdd-c-subgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
        .amdd-c-mini{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.4rem 1.5rem;display:flex;flex-direction:column;justify-content:space-between;gap:.85rem}
        .amdd-c-mini h3{font-size:1.04rem !important;font-weight:700 !important;color:#14213D !important;margin:0 0 .35rem !important}
        .amdd-c-mini p{font-size:.88rem;color:#526075;line-height:1.6;margin:0 !important}
        .amdd-c-mini-link{font-size:.85rem;font-weight:600;color:#14213D !important;text-decoration:none !important}
        .amdd-c-mini-link:hover{text-decoration:underline !important;text-underline-offset:3px}
        @media(max-width:860px){.amdd-c-grid,.amdd-c-subgrid{grid-template-columns:1fr}}
        </style>
        <div id="amdd-contact-root"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---
"""

RESEARCH_MD_PILLARS_NEW = """        <div class="amdd-r-sec" id="pillars">
        <div class="amdd-r-wrap">
        <div class="amdd-r-kicker">Core Research Themes</div>
        <h2 class="amdd-r-h2">Connected Research Pillars</h2>
        <p class="amdd-r-subtext">Aligned with our four-stage methodology—Fabricate, Analyse, Simulate, and Learn from Data—every project links atomistic understanding with measurable device performance.</p>
        <div id="amdd-research-pillars-root"></div>
        </div>
        </div>
"""

INDEX_RESEARCH_BLOCK = """  - block: markdown
    id: research
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="amdd-wrap">
        <div class="amdd-sec-head">
        <div class="amdd-eyebrow">Research Pillars</div>
        <h2 class="amdd-h2">Connected research lines in energy &amp; functional materials</h2>
        </div>
        <div id="amdd-home-pillars-root" class="amdd-grid two"></div>
        </div>
    design:
      columns: '1'"""


def patch_members_hook():
    path = ROOT / "layouts/_partials/hooks/head-end/amdd-members.html"
    txt = path.read_text(encoding="utf-8")
    if "RAW_DATA.categories" in txt:
        print("amdd-members.html already supports dynamic categories.")
        return

    old_pattern = r"var CATEGORIES = \[[\s\S]*?\];"
    new_cats = r"""var DEFAULT_CATEGORIES = [
        { id: 'leader', label: 'Group Leader', short: 'Group Leader', desc: 'Principal Investigator & Director of AMDD', color: '#14213D', empty: 'Group Leader profile will appear here.' },
        { id: 'postdoc', label: 'Postdoctoral Researchers & Facility Managers', short: 'Postdocs & Managers', desc: 'Postdoctoral fellows and technical/executive leads of MHPC & Solar Cells Lab', color: '#0F766E', empty: 'Postdoctoral researchers and facility managers will appear here.' },
        { id: 'student', label: 'PhD, MSc & BSc Students', short: 'Students (PhD / MSc / BSc)', desc: 'Graduate and undergraduate researchers working across simulation, AI, and experiments', color: '#1D4E89', empty: 'PhD, MSc, and BSc student profiles are currently being added. Interested in joining AMDD?' },
        { id: 'alumni', label: 'Former Members & Alumni', short: 'Alumni', desc: 'Graduated researchers and past contributors of the group', color: '#64748B', empty: 'Former group members and alumni will be listed here.' }
      ];

      function hexTint(hex, alpha) {
        var h = String(hex || '#14213D').replace('#', '').trim();
        if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
        var num = parseInt(h, 16);
        if (isNaN(num)) return 'rgba(20,33,61,' + alpha + ')';
        return 'rgba(' + ((num >> 16) & 255) + ',' + ((num >> 8) & 255) + ',' + (num & 255) + ',' + alpha + ')';
      }

      var rawCats = (RAW_DATA && Array.isArray(RAW_DATA.categories) && RAW_DATA.categories.length)
        ? RAW_DATA.categories
        : DEFAULT_CATEGORIES;

      var CATEGORIES = rawCats.map(function (c) {
        var id = String(c.id || '').trim().toLowerCase();
        var col = c.color || '#14213D';
        var knownCls = (id === 'leader' || id === 'postdoc' || id === 'student' || id === 'alumni') ? ('amdd-cat-' + id) : '';
        var styleVar = knownCls ? '' : ('--cat-color:' + col + ';--cat-soft:' + hexTint(col, 0.08) + ';--cat-border:' + hexTint(col, 0.32) + ';--cat-badge-bg:' + hexTint(col, 0.14) + ';--cat-badge-fg:' + col + ';');
        return {
          id: id,
          label: c.label || c.short || id,
          short: c.short || c.label || id,
          desc: c.desc || '',
          dot: col,
          cls: knownCls,
          styleVar: styleVar,
          empty: c.empty || ('Members in ' + (c.label || id) + ' will be listed here.')
        };
      });"""

    updated, count = re.subn(old_pattern, lambda _: new_cats, txt, count=1)
    if count != 1:
        raise RuntimeError("Could not patch CATEGORIES in amdd-members.html")

    updated = updated.replace(
        "'<article class=\"amdd-mem-card ' + c.cls + ' cat-' + esc(c.id) + (hasProfile ? ' is-clickable' : '') + '\"' +",
        "'<article class=\"amdd-mem-card ' + c.cls + ' cat-' + esc(c.id) + (hasProfile ? ' is-clickable' : '') + '\"' + (c.styleVar ? ' style=\"' + esc(c.styleVar) + '\"' : '') +"
    )
    updated = updated.replace(
        "'<div class=\"amdd-mem-group ' + cat.cls + '\">' +",
        "'<div class=\"amdd-mem-group ' + cat.cls + '\"' + (cat.styleVar ? ' style=\"' + esc(cat.styleVar) + '\"' : '') + '>' +"
    )
    path.write_text(updated, encoding="utf-8")
    print("Updated: layouts/_partials/hooks/head-end/amdd-members.html (dynamic categories)")


def patch_research_md():
    path = ROOT / "content/research.md"
    txt = path.read_text(encoding="utf-8")
    if "amdd-research-pillars-root" in txt:
        print("content/research.md already uses dynamic pillars.")
        return
    pattern = r'        <div class="amdd-r-sec" id="pillars">[\s\S]*?(?=        <div class="amdd-r-sec alt" id="projects">)'
    updated, count = re.subn(pattern, lambda _: RESEARCH_MD_PILLARS_NEW, txt, count=1)
    if count != 1:
        raise RuntimeError("Could not patch pillars block in content/research.md")
    path.write_text(updated, encoding="utf-8")
    print("Updated: content/research.md (dynamic pillars)")


def patch_index_md():
    path = ROOT / "content/_index.md"
    txt = path.read_text(encoding="utf-8")
    if "amdd-home-pillars-root" in txt:
        print("content/_index.md already uses dynamic research pillars.")
        return
    pattern = r"  - block: markdown\r?\n    id: research[\s\S]*?    design:\r?\n      columns: '1'"
    updated, count = re.subn(pattern, lambda _: INDEX_RESEARCH_BLOCK, txt, count=1)
    if count != 1:
        raise RuntimeError("Could not patch research block in content/_index.md")
    path.write_text(updated, encoding="utf-8")
    print("Updated: content/_index.md (dynamic research pillars)")


def main():
    (ROOT / "layouts/_partials/hooks/head-end/amdd-cms-pages.html").write_text(AMDD_CMS_PAGES_HTML, encoding="utf-8")
    print("Created: layouts/_partials/hooks/head-end/amdd-cms-pages.html")

    (ROOT / "layouts/_partials/hooks/head-end/amdd-research.html").write_text(AMDD_RESEARCH_HTML, encoding="utf-8")
    print("Updated: layouts/_partials/hooks/head-end/amdd-research.html")

    (ROOT / "content/lab.md").write_text(LAB_MD, encoding="utf-8")
    print("Updated: content/lab.md")

    (ROOT / "content/hpc.md").write_text(HPC_MD, encoding="utf-8")
    print("Updated: content/hpc.md")

    (ROOT / "content/teaching.md").write_text(TEACHING_MD, encoding="utf-8")
    print("Updated: content/teaching.md")

    (ROOT / "content/contact.md").write_text(CONTACT_MD, encoding="utf-8")
    print("Updated: content/contact.md")

    patch_members_hook()
    patch_research_md()
    patch_index_md()
    print("\nPhase 1B complete! All pages are now 100% data-driven.")


if __name__ == "__main__":
    main()