(function () {
  var A = window.AMDDAdmin;
  if (!A) return;
  var api = A.api;
  var ui = A.ui;
  var md = A.md;
  var state = A.state;
  var esc = ui.esc;

  /* ── Shared Helpers ── */
  function previewUrl(p) {
    var s = String(p || '').trim();
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return s;
    return '../' + s.replace(/^\/+/, '');
  }

  function csvToArr(str) {
    return String(str || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function linesToArr(str) {
    return String(str || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function arrToLines(arr) {
    return Array.isArray(arr) ? arr.join('\n') : '';
  }

  function arrToCsv(arr) {
    return Array.isArray(arr) ? arr.join(', ') : '';
  }

  function moveInArray(arr, idx, dir) {
    var target = idx + dir;
    if (target < 0 || target >= arr.length) return false;
    var tmp = arr[idx];
    arr[idx] = arr[target];
    arr[target] = tmp;
    return true;
  }

  function renderSubTabs(sectionKey, tabs, defaultKey, onSwitch) {
    var active = state.subTabs[sectionKey] || defaultKey;
    var html = '<div class="subtabs">' + tabs.map(function (t) {
      return '<button type="button" class="subtab' + (t.key === active ? ' is-active' : '') + '" data-subtab="' + esc(t.key) + '">' + esc(t.label) + '</button>';
    }).join('') + '</div>';
    return {
      active: active,
      html: html,
      bind: function (root) {
        root.querySelectorAll('.subtab').forEach(function (btn) {
          btn.addEventListener('click', function () {
            state.subTabs[sectionKey] = btn.getAttribute('data-subtab');
            onSwitch();
          });
        });
      }
    };
  }

  async function batchMap(items, fn, concurrency) {
    var out = new Array(items.length);
    var idx = 0;
    var workers = new Array(Math.min(concurrency || 6, items.length)).fill(0).map(async function () {
      while (idx < items.length) {
        var cur = idx++;
        out[cur] = await fn(items[cur], cur);
      }
    });
    await Promise.all(workers);
    return out;
  }

  async function loadMarkdownCollection(prefix, cacheKey, force) {
    if (!force && state.cache[cacheKey]) return state.cache[cacheKey];
    var blobs = await api.getTree(prefix);
    var mdFiles = blobs.filter(function (b) {
      return /\/index\.md$/i.test(b.path);
    });
    var featuredSet = {};
    blobs.forEach(function (b) {
      if (/\/featured\.(jpg|jpeg|png|webp)$/i.test(b.path)) {
        featuredSet[b.path.replace(/\/[^/]+$/, '')] = b.path;
      }
    });
    var list = await batchMap(mdFiles, async function (b) {
      try {
        var f = await api.getFile(b.path);
        var parsed = md.parse(f.content);
        var folder = b.path.replace(/\/index\.md$/i, '');
        var slug = folder.split('/').pop();
        return {
          path: b.path,
          folder: folder,
          slug: slug,
          fm: parsed.fm || {},
          body: parsed.body || '',
          featuredFile: featuredSet[folder] || ''
        };
      } catch (e) {
        return null;
      }
    }, 6);
    var cleaned = list.filter(Boolean).sort(function (a, b) {
      return String(b.fm.date || '').localeCompare(String(a.fm.date || ''));
    });
    state.cache[cacheKey] = cleaned;
    return cleaned;
  }

  function buildMemberProfileMarkdown(m) {
    var name = m.name || 'Group Member';
    var role = m.role || 'Researcher, AMDD Group, Shiraz University';
    var badge = m.badge || 'AMDD Researcher';
    var topic = m.topic || '';
    var photo = m.photo || '/uploads/profile.jpg';
    var tags = (m.responsibilities || []).map(function (r) {
      return '<span class="amdd-prof-tag">' + esc(r) + '</span>';
    }).join('');
    var actions = [];
    if (m.email) actions.push('<a href="mailto:' + esc(m.email) + '" class="amdd-btn-solid">Email &rarr;</a>');
    if (m.scholar) actions.push('<a href="' + esc(m.scholar) + '" target="_blank" rel="noopener" class="amdd-btn-ghost">Google Scholar &nearr;</a>');
    if (m.orcid) actions.push('<a href="' + esc(m.orcid) + '" target="_blank" rel="noopener" class="amdd-btn-ghost">ORCID &nearr;</a>');

    return [
      '---',
      'title: ' + JSON.stringify(name),
      'summary: ' + JSON.stringify(role),
      'type: landing',
      'design:',
      "  spacing: '0'",
      'sections:',
      '  - block: markdown',
      '    id: member-profile',
      '    content:',
      "      title: ''",
      "      subtitle: ''",
      '      text: |-',
      '        <style>',
      '        .amdd-prof-hero{width:100vw;margin-left:calc(50% - 50vw);background:radial-gradient(circle at 82% 25%,rgba(45,212,191,0.12) 0%,rgba(20,33,61,0) 45%),#14213D;padding:3.8rem clamp(1.5rem,4vw,3.5rem) 3.4rem;box-sizing:border-box;text-align:left;color:#FFFFFF}',
      '        .amdd-prof-wrap{width:min(1140px,92vw);margin:0 auto;text-align:left}',
      '        .amdd-prof-head{display:flex;align-items:center;gap:2.2rem;flex-wrap:wrap}',
      '        .amdd-prof-avatar{width:140px;height:140px;border-radius:50%;object-fit:cover;object-position:top center;border:3px solid rgba(255,255,255,0.35);background:#0F1B33;flex:none;margin:0}',
      '        .amdd-prof-info{flex:1;min-width:260px}',
      '        .amdd-prof-pill{display:inline-block;font-size:.72rem;font-weight:700;letter-spacing:.13em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);padding:.28rem .75rem;border-radius:999px;margin:0 0 .85rem}',
      '        .amdd-prof-name{font-size:clamp(1.75rem,3vw,2.4rem);font-weight:700;line-height:1.18;color:#FFFFFF;margin:0 0 .55rem}',
      '        .amdd-prof-role{font-size:1.02rem;line-height:1.6;color:#CBD5E1;margin:0 0 1.25rem;max-width:740px}',
      '        .amdd-prof-tags{display:flex;flex-wrap:wrap;gap:.55rem;margin-bottom:1.35rem}',
      '        .amdd-prof-tag{font-size:.78rem;font-weight:500;color:#E2E8F0;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);padding:.3rem .72rem;border-radius:6px}',
      '        .amdd-prof-actions{display:flex;flex-wrap:wrap;gap:.75rem}',
      '        .amdd-btn-solid{display:inline-flex;align-items:center;gap:.4rem;padding:.62rem 1.25rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-weight:600;font-size:.88rem;text-decoration:none !important}',
      '        .amdd-btn-ghost{display:inline-flex;align-items:center;gap:.4rem;padding:.62rem 1.2rem;border-radius:6px;background:rgba(255,255,255,0.10);border:1px solid rgba(255,255,255,0.24);color:#FFFFFF !important;font-weight:500;font-size:.86rem;text-decoration:none !important}',
      '        .amdd-sec{width:100vw;margin-left:calc(50% - 50vw);padding:3.2rem 0;box-sizing:border-box;background:#FFFFFF}',
      '        .amdd-kicker{font-size:.73rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#526075;margin:0 0 .35rem}',
      '        .amdd-h2{font-size:clamp(1.32rem,2vw,1.72rem);font-weight:700;color:#14213D;margin:0 0 1.2rem}',
      '        .amdd-bio{font-size:.98rem;color:#1E293B;line-height:1.78;max-width:880px;margin:0}',
      '        </style>',
      '        <div class="amdd-prof-hero"><div class="amdd-prof-wrap"><div class="amdd-prof-head">',
      '        <img src="' + esc(photo) + '" alt="' + esc(name) + '" class="amdd-prof-avatar" onerror="this.style.display=\'none\'">',
      '        <div class="amdd-prof-info">',
      '        <div class="amdd-prof-pill">' + esc(badge) + ' &middot; AMDD Group</div>',
      '        <h1 class="amdd-prof-name">' + esc(name) + '</h1>',
      '        <p class="amdd-prof-role">' + esc(role) + '</p>',
      tags ? ('        <div class="amdd-prof-tags">' + tags + '</div>') : '',
      actions.length ? ('        <div class="amdd-prof-actions">' + actions.join('') + '</div>') : '',
      '        </div></div></div></div>',
      '        <div class="amdd-sec"><div class="amdd-prof-wrap">',
      '        <div class="amdd-kicker">Research Focus</div>',
      '        <h2 class="amdd-h2">Profile &amp; Interests</h2>',
      '        <p class="amdd-bio">' + esc(topic || (name + ' is a member of the Advanced Materials Design & Discovery (AMDD) research group at Shiraz University.')) + '</p>',
      '        </div></div>',
      '    design:',
      "      columns: '1'",
      '      spacing:',
      "        padding: ['0', '0', '0', '0']",
      '---',
      ''
    ].filter(Boolean).join('\n');
  }

  /* ═══════════════════════════════════════════════════════════════
     1. DASHBOARD
     ═══════════════════════════════════════════════════════════════ */
  A.sections.dashboard = async function (ws) {
    var results = await Promise.all([
      api.getYaml('data/members.yaml', { categories: [], members: [] }),
      api.getYaml('data/research.yaml', { pillars: [], projects: [], open_positions: [] }),
      api.getYaml('data/theses.yaml', { theses: [] }),
      api.getTree('content/publications/'),
      api.getTree('content/blog/')
    ]);
    var memData = results[0];
    var resData = results[1];
    var thData = results[2];
    var pubCount = results[3].filter(function (b) { return /\/index\.md$/i.test(b.path); }).length;
    var evCount = results[4].filter(function (b) { return /\/index\.md$/i.test(b.path); }).length;
    var openPos = (resData.open_positions || []).filter(function (p) { return String(p.status || '').toLowerCase() === 'open'; }).length;

    ws.innerHTML =
      '<div class="stats-grid">' +
        '<div class="stat-card" data-go="members"><div class="stat-val">' + (memData.members || []).length + '</div><div class="stat-lbl">Group Members</div></div>' +
        '<div class="stat-card" data-go="publications"><div class="stat-val">' + pubCount + '</div><div class="stat-lbl">Publications</div></div>' +
        '<div class="stat-card" data-go="theses"><div class="stat-val">' + (thData.theses || []).length + '</div><div class="stat-lbl">Student Theses</div></div>' +
        '<div class="stat-card" data-go="research"><div class="stat-val">' + (resData.projects || []).length + '</div><div class="stat-lbl">Research Projects</div></div>' +
        '<div class="stat-card" data-go="research"><div class="stat-val">' + openPos + '</div><div class="stat-lbl">Open Positions</div></div>' +
        '<div class="stat-card" data-go="events"><div class="stat-val">' + evCount + '</div><div class="stat-lbl">Events &amp; News</div></div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>Quick Actions</h3><p class="panel-sub">Jump directly to common updates. Every save automatically rebuilds the live website.</p></div></div>' +
        '<div class="quick-grid">' +
          '<button type="button" class="btn btn-primary" data-go="members">+ Add Member</button>' +
          '<button type="button" class="btn btn-primary" data-go="events">+ Post New Event</button>' +
          '<button type="button" class="btn btn-primary" data-go="publications">+ Add Publication by DOI</button>' +
          '<button type="button" class="btn btn-outline" data-go="research">Manage Projects &amp; Open Positions</button>' +
          '<button type="button" class="btn btn-outline" data-go="theses">Manage Theses</button>' +
          '<button type="button" class="btn btn-outline" data-go="settings">Upload CV / Group Photo</button>' +
        '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>How Publishing Works</h3><p class="panel-sub">Zero coding, zero server maintenance.</p></div></div>' +
        '<p style="margin:0;font-size:0.9rem;color:#475569;line-height:1.7">Whenever you click <strong>Save &amp; Publish</strong>, your update is committed directly to your repository and GitHub Actions automatically rebuilds the site. Watch the green <strong>Site Live</strong> badge in the top bar—updates typically appear online within 60 seconds.</p>' +
      '</div>';

    ws.querySelectorAll('[data-go]').forEach(function (el) {
      el.addEventListener('click', function () { ui.navigate(el.getAttribute('data-go')); });
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     2. MEMBERS & CATEGORIES
     ═══════════════════════════════════════════════════════════════ */
  A.sections.members = async function (ws) {
    var data = await api.getYaml('data/members.yaml', { categories: [], members: [] });
    if (!Array.isArray(data.members)) data.members = [];
    if (!Array.isArray(data.categories) || !data.categories.length) {
      data.categories = [
        { id: 'leader', label: 'Group Leader', short: 'Group Leader', desc: 'Principal Investigator', color: '#14213D' },
        { id: 'postdoc', label: 'Postdoctoral Researchers & Facility Managers', short: 'Postdocs & Managers', desc: 'Postdoctoral fellows & managers', color: '#0F766E' },
        { id: 'student', label: 'PhD, MSc & BSc Students', short: 'Students', desc: 'Graduate and undergraduate students', color: '#1D4E89' },
        { id: 'alumni', label: 'Former Members & Alumni', short: 'Alumni', desc: 'Graduated researchers', color: '#64748B' }
      ];
    }

    var tabs = renderSubTabs('members', [
      { key: 'list', label: 'Members (' + data.members.length + ')' },
      { key: 'cats', label: 'Categories (' + data.categories.length + ')' }
    ], 'list', function () { A.sections.members(ws); });

    async function saveMembersData(msg) {
      await api.saveYaml('data/members.yaml', data, msg);
      ui.toast('Members updated & publishing!', 'success');
      A.sections.members(ws);
    }

    function openMemberModal(idx) {
      var isNew = idx == null;
      var m = isNew ? { category: (data.categories[2] && data.categories[2].id) || 'student' } : data.members[idx];
      var catOptions = data.categories.map(function (c) {
        return '<option value="' + esc(c.id) + '"' + (c.id === m.category ? ' selected' : '') + '>' + esc(c.short || c.label) + '</option>';
      }).join('');

      var html =
        '<div class="form-grid">' +
          '<div class="field"><label>Full Name *</label><input type="text" id="m-name" value="' + esc(m.name) + '" placeholder="e.g., Ali Rezaei" required></div>' +
          '<div class="field"><label>Category</label><select id="m-cat">' + catOptions + '</select></div>' +
          '<div class="field"><label>Badge / Degree</label><input type="text" id="m-badge" value="' + esc(m.badge) + '" placeholder="e.g., PhD Candidate, MSc Student, Former MSc"></div>' +
          '<div class="field"><label>Role / Affiliation</label><input type="text" id="m-role" value="' + esc(m.role) + '" placeholder="Department of Materials Science & Engineering"></div>' +
          '<div class="field span-2"><label>Research Topic / Short Bio</label><textarea id="m-topic" placeholder="Brief summary of research topic or current position...">' + esc(m.topic) + '</textarea></div>' +
          '<div class="field span-2"><label>Responsibilities / Tags (comma-separated, optional)</label><input type="text" id="m-resp" value="' + esc(arrToCsv(m.responsibilities)) + '" placeholder="e.g., Solar Cells Lab, DFT Modeling"></div>' +
          '<div class="field"><label>Email</label><input type="email" id="m-email" value="' + esc(m.email) + '" placeholder="name@shirazu.ac.ir"></div>' +
          '<div class="field"><label>Google Scholar URL</label><input type="url" id="m-scholar" value="' + esc(m.scholar) + '" placeholder="https://scholar.google.com/..."></div>' +
          '<div class="field"><label>ORCID URL (optional)</label><input type="url" id="m-orcid" value="' + esc(m.orcid) + '" placeholder="https://orcid.org/..."></div>' +
          '<div class="field"><label>Profile Page Path (optional)</label><input type="text" id="m-profile" value="' + esc(m.profile) + '" placeholder="/members/ali-rezaei/"></div>' +
          '<div class="field span-2"><label>Profile Photo</label><div class="input-row"><input type="text" id="m-photo" value="' + esc(m.photo) + '" placeholder="/uploads/member.jpg"><button type="button" class="btn btn-outline btn-sm" id="btn-m-photo">Upload Photo</button></div><span class="field-hint">Images are automatically resized &amp; compressed before uploading.</span></div>' +
          '<div class="field span-2"><label class="checkbox-row"><input type="checkbox" id="m-gen-profile"' + (isNew ? ' checked' : '') + '><span>Automatically create/update a dedicated profile page (only for new or simple profiles; leave unchecked for Dr. Kanani / Dr. Moaddeli custom pages)</span></label></div>' +
        '</div>';

      var body = ui.openModal(isNew ? 'Add New Member' : 'Edit Member', html, async function (el) {
        var name = el.querySelector('#m-name').value.trim();
        if (!name) throw new Error('Full Name is required.');
        var slug = ui.slugify(name.replace(/^Dr\.?\s+/i, ''));
        var genProf = el.querySelector('#m-gen-profile').checked;
        var profileVal = el.querySelector('#m-profile').value.trim();
        if (genProf && !profileVal) profileVal = '/members/' + slug + '/';

        var obj = {
          name: name,
          category: el.querySelector('#m-cat').value,
          badge: el.querySelector('#m-badge').value.trim(),
          role: el.querySelector('#m-role').value.trim(),
          topic: el.querySelector('#m-topic').value.trim(),
          photo: el.querySelector('#m-photo').value.trim(),
          profile: profileVal,
          email: el.querySelector('#m-email').value.trim(),
          scholar: el.querySelector('#m-scholar').value.trim()
        };
        var resp = csvToArr(el.querySelector('#m-resp').value);
        if (resp.length) obj.responsibilities = resp;
        var orcid = el.querySelector('#m-orcid').value.trim();
        if (orcid) obj.orcid = orcid;

        if (isNew) data.members.push(obj);
        else data.members[idx] = obj;

        if (genProf && profileVal) {
          var pSlug = profileVal.replace(/^\/?members\//, '').replace(/\/+$/, '') || slug;
          await api.saveText('content/members/' + pSlug + '.md', buildMemberProfileMarkdown(obj), 'Create/update profile page for ' + name);
        }
        await saveMembersData((isNew ? 'Add' : 'Update') + ' member: ' + name);
      });

      ui.bindUploadField(body, '#btn-m-photo', '#m-photo', { maxWidth: 640, quality: 0.84 });
    }

    function openCatModal(idx) {
      var isNew = idx == null;
      var c = isNew ? { color: '#1D4E89' } : data.categories[idx];
      var html =
        '<div class="form-grid">' +
          '<div class="field"><label>Short Tab Name *</label><input type="text" id="c-short" value="' + esc(c.short) + '" placeholder="e.g., Visiting Researchers" required></div>' +
          '<div class="field"><label>Category ID (slug)</label><input type="text" id="c-id" value="' + esc(c.id) + '" placeholder="auto-generated if empty"></div>' +
          '<div class="field span-2"><label>Full Section Heading *</label><input type="text" id="c-label" value="' + esc(c.label) + '" placeholder="e.g., Visiting Researchers & Collaborators"></div>' +
          '<div class="field span-2"><label>Description</label><input type="text" id="c-desc" value="' + esc(c.desc) + '" placeholder="Short subtitle shown under category heading"></div>' +
          '<div class="field"><label>Accent Color</label><input type="color" id="c-color" value="' + esc(c.color || '#14213D') + '" style="height:40px;padding:4px"></div>' +
        '</div>';

      ui.openModal(isNew ? 'Add Member Category' : 'Edit Category', html, async function (el) {
        var shortName = el.querySelector('#c-short').value.trim();
        var label = el.querySelector('#c-label').value.trim() || shortName;
        if (!shortName) throw new Error('Short name is required.');
        var id = ui.slugify(el.querySelector('#c-id').value.trim() || shortName);
        var obj = {
          id: id,
          label: label,
          short: shortName,
          desc: el.querySelector('#c-desc').value.trim(),
          color: el.querySelector('#c-color').value || '#14213D'
        };
        if (isNew) data.categories.push(obj);
        else data.categories[idx] = obj;
        await saveMembersData((isNew ? 'Add' : 'Update') + ' member category: ' + shortName);
      });
    }

    var contentHtml = '';
    if (tabs.active === 'list') {
      var rows = data.members.map(function (m, i) {
        var catObj = data.categories.find(function (c) { return c.id === m.category; });
        var thumb = m.photo
          ? '<img class="item-thumb circle" src="' + esc(previewUrl(m.photo)) + '" onerror="this.style.display=\'none\'">'
          : '<div class="item-thumb circle" style="display:flex;align-items:center;justify-content:center;font-weight:700;color:#14213D">' + esc((m.name || 'M').slice(0, 2).toUpperCase()) + '</div>';
        return '<div class="item-row">' +
          '<div class="item-main">' + thumb + '<div>' +
            '<div class="item-title">' + esc(m.name) + ' <span class="badge">' + esc(catObj ? catObj.short : m.category) + '</span></div>' +
            '<div class="item-meta">' + esc(m.badge || '') + (m.role ? ' · ' + esc(m.role) : '') + '</div>' +
          '</div></div>' +
          '<div class="item-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-mv="-1" data-i="' + i + '" title="Move up">&uarr;</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-mv="1" data-i="' + i + '" title="Move down">&darr;</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-edit="' + i + '">Edit</button>' +
            '<button type="button" class="btn btn-danger btn-sm" data-del="' + i + '">Delete</button>' +
          '</div></div>';
      }).join('');
      contentHtml =
        '<div class="panel"><div class="panel-head"><div><h3>Group Members</h3><p class="panel-sub">Add students, postdocs, or move graduates to Alumni.</p></div>' +
        '<button type="button" class="btn btn-primary" id="btn-add-mem">+ Add Member</button></div>' +
        '<div class="item-list">' + (rows || '<div class="empty-box">No members yet.</div>') + '</div></div>';
    } else {
      var catRows = data.categories.map(function (c, i) {
        return '<div class="item-row">' +
          '<div class="item-main"><span style="width:16px;height:16px;border-radius:50%;background:' + esc(c.color || '#14213D') + ';flex:none"></span><div>' +
            '<div class="item-title">' + esc(c.label) + ' <span class="badge">' + esc(c.id) + '</span></div>' +
            '<div class="item-meta">' + esc(c.desc) + '</div>' +
          '</div></div>' +
          '<div class="item-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-cmv="-1" data-i="' + i + '">&uarr;</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-cmv="1" data-i="' + i + '">&darr;</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-cedit="' + i + '">Edit</button>' +
            '<button type="button" class="btn btn-danger btn-sm" data-cdel="' + i + '">Delete</button>' +
          '</div></div>';
      }).join('');
      contentHtml =
        '<div class="panel"><div class="panel-head"><div><h3>Member Categories</h3><p class="panel-sub">Add, rename, reorder, or change colors of member tabs on the Members page.</p></div>' +
        '<button type="button" class="btn btn-primary" id="btn-add-cat">+ Add Category</button></div>' +
        '<div class="item-list">' + catRows + '</div></div>';
    }

    ws.innerHTML = tabs.html + contentHtml;
    tabs.bind(ws);

    var addMem = ws.querySelector('#btn-add-mem');
    if (addMem) addMem.onclick = function () { openMemberModal(null); };
    var addCat = ws.querySelector('#btn-add-cat');
    if (addCat) addCat.onclick = function () { openCatModal(null); };

    ws.querySelectorAll('[data-edit]').forEach(function (b) { b.onclick = function () { openMemberModal(Number(b.dataset.edit)); }; });
    ws.querySelectorAll('[data-del]').forEach(function (b) {
      b.onclick = async function () {
        var i = Number(b.dataset.del);
        if (!confirm('Remove "' + data.members[i].name + '" from the members list?')) return;
        data.members.splice(i, 1);
        await saveMembersData('Remove member');
      };
    });
    ws.querySelectorAll('[data-mv]').forEach(function (b) {
      b.onclick = async function () {
        if (moveInArray(data.members, Number(b.dataset.i), Number(b.dataset.mv))) {
          await saveMembersData('Reorder members');
        }
      };
    });
    ws.querySelectorAll('[data-cedit]').forEach(function (b) { b.onclick = function () { openCatModal(Number(b.dataset.cedit)); }; });
    ws.querySelectorAll('[data-cdel]').forEach(function (b) {
      b.onclick = async function () {
        var i = Number(b.dataset.cdel);
        if (!confirm('Delete category "' + data.categories[i].short + '"?')) return;
        data.categories.splice(i, 1);
        await saveMembersData('Delete member category');
      };
    });
    ws.querySelectorAll('[data-cmv]').forEach(function (b) {
      b.onclick = async function () {
        if (moveInArray(data.categories, Number(b.dataset.i), Number(b.dataset.cmv))) {
          await saveMembersData('Reorder member categories');
        }
      };
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     3. EVENTS & NEWS (+ EVENT CATEGORIES)
     ═══════════════════════════════════════════════════════════════ */
  A.sections.events = async function (ws, force) {
    var loaded = await Promise.all([
      loadMarkdownCollection('content/blog/', '_events', force),
      api.getYaml('data/settings.yaml', { event_categories: [] })
    ]);
    var events = loaded[0];
    var settings = loaded[1];
    if (!Array.isArray(settings.event_categories)) settings.event_categories = ['Conference', 'Publication', 'Workshop'];

    var tabs = renderSubTabs('events', [
      { key: 'list', label: 'Events (' + events.length + ')' },
      { key: 'cats', label: 'Event Categories / Tags (' + settings.event_categories.length + ')' }
    ], 'list', function () { A.sections.events(ws); });

    function openEventModal(ev) {
      var isNew = !ev;
      var fm = isNew ? { title: '', date: new Date().toISOString().slice(0, 10), summary: '', tags: [], draft: false } : ev.fm;
      var bodyText = isNew ? '' : ev.body;
      var selectedTags = Array.isArray(fm.tags) ? fm.tags : [];
      var allTags = Array.from(new Set(settings.event_categories.concat(selectedTags)));

      var tagChecks = allTags.map(function (t) {
        var chk = selectedTags.indexOf(t) !== -1 ? ' checked' : '';
        return '<label class="tag-check"><input type="checkbox" class="ev-tag-cb" value="' + esc(t) + '"' + chk + '><span>' + esc(t) + '</span></label>';
      }).join('');

      var html =
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Event Title *</label><input type="text" id="ev-title" value="' + esc(fm.title) + '" placeholder="e.g., AMDD Group at International Solar Cells Symposium" required></div>' +
          '<div class="field"><label>Date *</label><input type="date" id="ev-date" value="' + esc(String(fm.date || '').slice(0, 10)) + '" required></div>' +
          '<div class="field" style="justify-content:center"><label>&nbsp;</label><label class="checkbox-row"><input type="checkbox" id="ev-draft"' + (fm.draft ? ' checked' : '') + '><span>Save as Draft (hidden from live site)</span></label></div>' +
          '<div class="field span-2"><label>Short Summary (shown on event card) *</label><textarea id="ev-summary" style="min-height:68px">' + esc(fm.summary) + '</textarea></div>' +
          '<div class="field span-2"><label>Categories / Tags</label><div class="tag-checks">' + tagChecks + '</div></div>' +
          '<div class="field span-2"><label>Add Extra Tags (comma-separated, optional)</label><input type="text" id="ev-extra-tags" placeholder="e.g., Award, Seminar"></div>' +
          '<div class="field span-2"><label>Full Announcement Text (Markdown supported)</label><textarea id="ev-body" style="min-height:140px">' + esc(bodyText) + '</textarea></div>' +
          '<div class="field span-2"><label>Cover Image (optional)</label><div class="input-row"><input type="file" id="ev-img-file" accept="image/*"></div><span class="field-hint">' + (ev && ev.featuredFile ? 'Current image exists. Select a new image to replace it.' : 'Optional banner image for this event card and page.') + '</span></div>' +
        '</div>';

      ui.openModal(isNew ? 'Post New Event' : 'Edit Event', html, async function (el) {
        var title = el.querySelector('#ev-title').value.trim();
        var date = el.querySelector('#ev-date').value.trim() || new Date().toISOString().slice(0, 10);
        if (!title) throw new Error('Event title is required.');
        var tags = [];
        el.querySelectorAll('.ev-tag-cb:checked').forEach(function (cb) { tags.push(cb.value); });
        csvToArr(el.querySelector('#ev-extra-tags').value).forEach(function (t) {
          if (tags.indexOf(t) === -1) tags.push(t);
        });
        var newFm = {
          title: title,
          date: date,
          summary: el.querySelector('#ev-summary').value.trim(),
          tags: tags
        };
        if (el.querySelector('#ev-draft').checked) newFm.draft = true;

        var folder = isNew ? ('content/blog/' + date.slice(0, 4) + '-' + ui.slugify(title)) : ev.folder;
        var mdOut = md.stringify(newFm, el.querySelector('#ev-body').value);
        await api.saveText(folder + '/index.md', mdOut, (isNew ? 'Add' : 'Update') + ' event: ' + title);

        var imgFile = el.querySelector('#ev-img-file').files && el.querySelector('#ev-img-file').files[0];
        if (imgFile) {
          await api.uploadBinary(folder + '/featured.jpg', imgFile, { maxWidth: 1200, quality: 0.82, message: 'Upload cover image for event: ' + title });
        }
        delete state.cache._events;
        ui.toast('Event saved & publishing!', 'success');
        A.sections.events(ws, true);
      });
    }

    var contentHtml = '';
    if (tabs.active === 'list') {
      var rows = events.map(function (ev, i) {
        var tags = (ev.fm.tags || []).map(function (t) { return '<span class="badge">' + esc(t) + '</span>'; }).join(' ');
        var draftBadge = ev.fm.draft ? ' <span class="badge amber">Draft</span>' : '';
        return '<div class="item-row">' +
          '<div class="item-main"><div>' +
            '<div class="item-title">' + esc(ev.fm.title || ev.slug) + draftBadge + '</div>' +
            '<div class="item-meta">' + esc(String(ev.fm.date || '').slice(0, 10)) + ' &nbsp;' + tags + '</div>' +
          '</div></div>' +
          '<div class="item-actions">' +
            '<button type="button" class="btn btn-outline btn-sm" data-ev-edit="' + i + '">Edit</button>' +
            '<button type="button" class="btn btn-danger btn-sm" data-ev-del="' + i + '">Delete</button>' +
          '</div></div>';
      }).join('');
      contentHtml =
        '<div class="panel"><div class="panel-head"><div><h3>Events &amp; Announcements</h3><p class="panel-sub">Published events appear on the Home page (latest 3) and the full Events page.</p></div>' +
        '<div style="display:flex;gap:.5rem"><button type="button" class="btn btn-outline btn-sm" id="btn-ev-refresh">Refresh</button><button type="button" class="btn btn-primary" id="btn-ev-add">+ New Event</button></div></div>' +
        '<div class="item-list">' + (rows || '<div class="empty-box">No events yet.</div>') + '</div></div>';
    } else {
      var catRows = settings.event_categories.map(function (cat, i) {
        return '<div class="item-row"><div class="item-main"><div class="item-title">' + esc(cat) + '</div></div>' +
          '<div class="item-actions"><button type="button" class="btn btn-danger btn-sm" data-ecat-del="' + i + '">Remove</button></div></div>';
      }).join('');
      contentHtml =
        '<div class="panel"><div class="panel-head"><div><h3>Event Categories &amp; Tags</h3><p class="panel-sub">Manage available categories (e.g., Workshop, Conference, Award) for quick selection when posting events.</p></div></div>' +
        '<div class="input-row" style="margin-bottom:1rem"><input type="text" id="new-ecat" placeholder="New category name (e.g., Seminar, Grant, Workshop)..."><button type="button" class="btn btn-primary" id="btn-ecat-add">+ Add Category</button></div>' +
        '<div class="item-list">' + catRows + '</div></div>';
    }

    ws.innerHTML = tabs.html + contentHtml;
    tabs.bind(ws);

    var addBtn = ws.querySelector('#btn-ev-add');
    if (addBtn) addBtn.onclick = function () { openEventModal(null); };
    var refBtn = ws.querySelector('#btn-ev-refresh');
    if (refBtn) refBtn.onclick = function () { A.sections.events(ws, true); };

    ws.querySelectorAll('[data-ev-edit]').forEach(function (b) {
      b.onclick = function () { openEventModal(events[Number(b.dataset.evEdit)]); };
    });
    ws.querySelectorAll('[data-ev-del]').forEach(function (b) {
      b.onclick = async function () {
        var ev = events[Number(b.dataset.evDel)];
        if (!confirm('Delete event "' + (ev.fm.title || ev.slug) + '"?')) return;
        await api.deleteFile(ev.path, 'Delete event: ' + ev.slug);
        if (ev.featuredFile) await api.deleteFile(ev.featuredFile, 'Delete event cover image');
        delete state.cache._events;
        ui.toast('Event deleted.', 'success');
        A.sections.events(ws, true);
      };
    });

    var addCatBtn = ws.querySelector('#btn-ecat-add');
    if (addCatBtn) {
      addCatBtn.onclick = async function () {
        var val = ws.querySelector('#new-ecat').value.trim();
        if (!val) return;
        if (settings.event_categories.indexOf(val) === -1) {
          settings.event_categories.push(val);
          await api.saveYaml('data/settings.yaml', settings, 'Add event category: ' + val);
          ui.toast('Category added!', 'success');
          A.sections.events(ws);
        }
      };
    }
    ws.querySelectorAll('[data-ecat-del]').forEach(function (b) {
      b.onclick = async function () {
        settings.event_categories.splice(Number(b.dataset.ecatDel), 1);
        await api.saveYaml('data/settings.yaml', settings, 'Remove event category');
        ui.toast('Category removed.', 'success');
        A.sections.events(ws);
      };
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     4. RESEARCH (PILLARS, PROJECTS, OPEN POSITIONS)
     ═══════════════════════════════════════════════════════════════ */
  A.sections.research = async function (ws) {
    var data = await api.getYaml('data/research.yaml', { pillars: [], projects: [], open_positions: [] });
    if (!Array.isArray(data.pillars)) data.pillars = [];
    if (!Array.isArray(data.projects)) data.projects = [];
    if (!Array.isArray(data.open_positions)) data.open_positions = [];

    var tabs = renderSubTabs('research', [
      { key: 'projects', label: 'Projects (' + data.projects.length + ')' },
      { key: 'positions', label: 'Open Positions (' + data.open_positions.length + ')' },
      { key: 'pillars', label: 'Research Pillars (' + data.pillars.length + ')' }
    ], 'projects', function () { A.sections.research(ws); });

    async function saveRes(msg) {
      await api.saveYaml('data/research.yaml', data, msg);
      ui.toast('Research page updated & publishing!', 'success');
      A.sections.research(ws);
    }

    function openProjectModal(idx) {
      var isNew = idx == null;
      var p = isNew ? { status: 'Active', pillar: (data.pillars[0] && data.pillars[0].id) || 'photovoltaics', link: '/publications/' } : data.projects[idx];
      var pillarOpts = data.pillars.map(function (pl) {
        return '<option value="' + esc(pl.id) + '" data-lbl="' + esc(pl.title) + '"' + (pl.id === p.pillar ? ' selected' : '') + '>' + esc(pl.title) + '</option>';
      }).join('');

      var html =
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Project Title *</label><input type="text" id="pr-title" value="' + esc(p.title) + '" required></div>' +
          '<div class="field"><label>Research Pillar</label><select id="pr-pillar">' + pillarOpts + '</select></div>' +
          '<div class="field"><label>Status</label><select id="pr-status"><option value="Active"' + (p.status !== 'Completed' ? ' selected' : '') + '>Active</option><option value="Completed"' + (p.status === 'Completed' ? ' selected' : '') + '>Completed</option></select></div>' +
          '<div class="field"><label>Project Lead(s)</label><input type="text" id="pr-lead" value="' + esc(p.lead) + '" placeholder="Dr. Mansour Kanani"></div>' +
          '<div class="field"><label>Related Link</label><input type="text" id="pr-link" value="' + esc(p.link) + '" placeholder="/publications/ or /hpc/"></div>' +
          '<div class="field span-2"><label>Summary *</label><textarea id="pr-summary">' + esc(p.summary) + '</textarea></div>' +
          '<div class="field span-2"><label>Keywords / Tags (comma-separated)</label><input type="text" id="pr-tags" value="' + esc(arrToCsv(p.tags)) + '" placeholder="SCAPS-1D, DFT, Thin-Film Lab"></div>' +
          '<div class="field span-2"><label>Project Image</label><div class="input-row"><input type="text" id="pr-img" value="' + esc(p.image) + '" placeholder="/uploads/project.jpg"><button type="button" class="btn btn-outline btn-sm" id="btn-pr-img">Upload Image</button></div></div>' +
        '</div>';

      var body = ui.openModal(isNew ? 'Add Research Project' : 'Edit Project', html, async function (el) {
        var title = el.querySelector('#pr-title').value.trim();
        if (!title) throw new Error('Project title is required.');
        var sel = el.querySelector('#pr-pillar');
        var pillarLabel = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].textContent : sel.value;
        var obj = {
          title: title,
          pillar: sel.value,
          pillar_label: pillarLabel,
          status: el.querySelector('#pr-status').value,
          image: el.querySelector('#pr-img').value.trim(),
          summary: el.querySelector('#pr-summary').value.trim(),
          tags: csvToArr(el.querySelector('#pr-tags').value),
          lead: el.querySelector('#pr-lead').value.trim(),
          link: el.querySelector('#pr-link').value.trim()
        };
        if (isNew) data.projects.push(obj);
        else data.projects[idx] = obj;
        await saveRes((isNew ? 'Add' : 'Update') + ' research project: ' + title);
      });
      ui.bindUploadField(body, '#btn-pr-img', '#pr-img', { maxWidth: 1200, quality: 0.82, addCacheBust: true });
    }

    function openPosModal(idx) {
      var isNew = idx == null;
      var pos = isNew ? { status: 'Open', level: 'MSc Thesis', pillar: 'Photovoltaics' } : data.open_positions[idx];
      var html =
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Position / Thesis Topic Title *</label><input type="text" id="op-title" value="' + esc(pos.title) + '" required></div>' +
          '<div class="field"><label>Degree Level</label><input type="text" id="op-level" value="' + esc(pos.level) + '" placeholder="PhD / MSc Thesis"></div>' +
          '<div class="field"><label>Status</label><select id="op-status"><option value="Open"' + (pos.status !== 'Closed' ? ' selected' : '') + '>Open</option><option value="Closed"' + (pos.status === 'Closed' ? ' selected' : '') + '>Closed</option></select></div>' +
          '<div class="field"><label>Pillar / Area</label><input type="text" id="op-pillar" value="' + esc(pos.pillar) + '" placeholder="Data-Driven & AI"></div>' +
          '<div class="field"><label>Email Subject Line</label><input type="text" id="op-subj" value="' + esc(pos.contact_subject) + '" placeholder="Application: ..."></div>' +
          '<div class="field span-2"><label>Description *</label><textarea id="op-sum">' + esc(pos.summary) + '</textarea></div>' +
          '<div class="field span-2"><label>Requirements (one per line)</label><textarea id="op-req">' + esc(arrToLines(pos.requirements)) + '</textarea></div>' +
        '</div>';

      ui.openModal(isNew ? 'Add Open Position' : 'Edit Position', html, async function (el) {
        var title = el.querySelector('#op-title').value.trim();
        if (!title) throw new Error('Title is required.');
        var obj = {
          title: title,
          level: el.querySelector('#op-level').value.trim() || 'MSc Thesis',
          pillar: el.querySelector('#op-pillar').value.trim(),
          status: el.querySelector('#op-status').value,
          summary: el.querySelector('#op-sum').value.trim(),
          requirements: linesToArr(el.querySelector('#op-req').value),
          contact_subject: el.querySelector('#op-subj').value.trim() || ('Application: ' + title)
        };
        if (isNew) data.open_positions.push(obj);
        else data.open_positions[idx] = obj;
        await saveRes((isNew ? 'Add' : 'Update') + ' open position: ' + title);
      });
    }

    function openPillarModal(idx) {
      var isNew = idx == null;
      var pl = isNew ? { link: '#projects', link_label: 'View Projects' } : data.pillars[idx];
      var html =
        '<div class="form-grid">' +
          '<div class="field"><label>Pillar Title *</label><input type="text" id="pl-title" value="' + esc(pl.title) + '" required></div>' +
          '<div class="field"><label>Short Filter Label *</label><input type="text" id="pl-label" value="' + esc(pl.label) + '" placeholder="e.g., Energy Storage"></div>' +
          '<div class="field"><label>Badge Number / Tag</label><input type="text" id="pl-num" value="' + esc(pl.number) + '" placeholder="05 · ENERGY STORAGE"></div>' +
          '<div class="field"><label>Anchor ID (slug)</label><input type="text" id="pl-id" value="' + esc(pl.id) + '" placeholder="auto-generated if empty"></div>' +
          '<div class="field span-2"><label>Short Description (for Home page card)</label><textarea id="pl-short" style="min-height:66px">' + esc(pl.short_desc) + '</textarea></div>' +
          '<div class="field span-2"><label>Full Description (for Research page)</label><textarea id="pl-full">' + esc(pl.full_desc) + '</textarea></div>' +
          '<div class="field span-2"><label>Keyword Chips (comma-separated)</label><input type="text" id="pl-chips" value="' + esc(arrToCsv(pl.chips)) + '"></div>' +
          '<div class="field"><label>Button Link</label><input type="text" id="pl-link" value="' + esc(pl.link) + '" placeholder="/publications/ or #projects"></div>' +
          '<div class="field"><label>Button Label</label><input type="text" id="pl-linklbl" value="' + esc(pl.link_label) + '" placeholder="Related Publications"></div>' +
          '<div class="field span-2"><label>Pillar Illustration / Photo</label><div class="input-row"><input type="text" id="pl-img" value="' + esc(pl.image) + '"><button type="button" class="btn btn-outline btn-sm" id="btn-pl-img">Upload Image</button></div></div>' +
        '</div>';

      var body = ui.openModal(isNew ? 'Add Research Pillar' : 'Edit Research Pillar', html, async function (el) {
        var title = el.querySelector('#pl-title').value.trim();
        if (!title) throw new Error('Pillar title is required.');
        var label = el.querySelector('#pl-label').value.trim() || title;
        var obj = {
          id: ui.slugify(el.querySelector('#pl-id').value.trim() || label),
          number: el.querySelector('#pl-num').value.trim(),
          label: label,
          title: title,
          short_desc: el.querySelector('#pl-short').value.trim(),
          full_desc: el.querySelector('#pl-full').value.trim(),
          image: el.querySelector('#pl-img').value.trim(),
          chips: csvToArr(el.querySelector('#pl-chips').value),
          link: el.querySelector('#pl-link').value.trim() || '#projects',
          link_label: el.querySelector('#pl-linklbl').value.trim() || 'Explore'
        };
        if (isNew) data.pillars.push(obj);
        else data.pillars[idx] = obj;
        await saveRes((isNew ? 'Add' : 'Update') + ' research pillar: ' + title);
      });
      ui.bindUploadField(body, '#btn-pl-img', '#pl-img', { maxWidth: 1200, quality: 0.82, addCacheBust: true });
    }

    var contentHtml = '';
    if (tabs.active === 'projects') {
      var pRows = data.projects.map(function (p, i) {
        var isAct = String(p.status || 'Active').toLowerCase() === 'active';
        return '<div class="item-row"><div class="item-main"><div>' +
          '<div class="item-title">' + esc(p.title) + ' <span class="badge ' + (isAct ? 'green' : 'gray') + '">' + esc(p.status || 'Active') + '</span></div>' +
          '<div class="item-meta">' + esc(p.pillar_label || p.pillar) + (p.lead ? ' · ' + esc(p.lead) : '') + '</div>' +
        '</div></div><div class="item-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-ptog="' + i + '">' + (isAct ? 'Mark Completed' : 'Set Active') + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-pedit="' + i + '">Edit</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-pdel="' + i + '">Delete</button>' +
        '</div></div>';
      }).join('');
      contentHtml = '<div class="panel"><div class="panel-head"><div><h3>Research Projects</h3><p class="panel-sub">Add new projects or toggle status between Active and Completed in one click.</p></div>' +
        '<button type="button" class="btn btn-primary" id="btn-add-pr">+ Add Project</button></div>' +
        '<div class="item-list">' + (pRows || '<div class="empty-box">No projects listed.</div>') + '</div></div>';
    } else if (tabs.active === 'positions') {
      var oRows = data.open_positions.map(function (pos, i) {
        var isOpen = String(pos.status || 'Open').toLowerCase() === 'open';
        return '<div class="item-row"><div class="item-main"><div>' +
          '<div class="item-title">' + esc(pos.title) + ' <span class="badge ' + (isOpen ? 'green' : 'gray') + '">' + esc(pos.status || 'Open') + '</span> <span class="badge">' + esc(pos.level) + '</span></div>' +
          '<div class="item-meta">' + esc(pos.pillar) + '</div>' +
        '</div></div><div class="item-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-otog="' + i + '">' + (isOpen ? 'Close Position' : 'Reopen') + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-oedit="' + i + '">Edit</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-odel="' + i + '">Delete</button>' +
        '</div></div>';
      }).join('');
      contentHtml = '<div class="panel"><div class="panel-head"><div><h3>Open Thesis Positions</h3><p class="panel-sub">Open or close positions instantly, or post new thesis topics.</p></div>' +
        '<button type="button" class="btn btn-primary" id="btn-add-op">+ Add Position</button></div>' +
        '<div class="item-list">' + (oRows || '<div class="empty-box">No open positions listed.</div>') + '</div></div>';
    } else {
      var plRows = data.pillars.map(function (pl, i) {
        return '<div class="item-row"><div class="item-main">' +
          (pl.image ? '<img class="item-thumb" src="' + esc(previewUrl(pl.image)) + '" onerror="this.style.display=\'none\'">' : '') +
          '<div><div class="item-title">' + esc(pl.title) + '</div><div class="item-meta">' + esc(pl.number || pl.id) + '</div></div>' +
        '</div><div class="item-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-plmv="-1" data-i="' + i + '">&uarr;</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-plmv="1" data-i="' + i + '">&darr;</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-pledit="' + i + '">Edit</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-pldel="' + i + '">Delete</button>' +
        '</div></div>';
      }).join('');
      contentHtml = '<div class="panel"><div class="panel-head"><div><h3>Core Research Pillars</h3><p class="panel-sub">Updates here automatically sync to both the Home page and the Research page.</p></div>' +
        '<button type="button" class="btn btn-primary" id="btn-add-pl">+ Add Research Pillar</button></div>' +
        '<div class="item-list">' + plRows + '</div></div>';
    }

    ws.innerHTML = tabs.html + contentHtml;
    tabs.bind(ws);

    var bPr = ws.querySelector('#btn-add-pr'); if (bPr) bPr.onclick = function () { openProjectModal(null); };
    var bOp = ws.querySelector('#btn-add-op'); if (bOp) bOp.onclick = function () { openPosModal(null); };
    var bPl = ws.querySelector('#btn-add-pl'); if (bPl) bPl.onclick = function () { openPillarModal(null); };

    ws.querySelectorAll('[data-ptog]').forEach(function (b) {
      b.onclick = async function () {
        var p = data.projects[Number(b.dataset.ptog)];
        p.status = (String(p.status || 'Active').toLowerCase() === 'active') ? 'Completed' : 'Active';
        await saveRes('Toggle project status: ' + p.title);
      };
    });
    ws.querySelectorAll('[data-pedit]').forEach(function (b) { b.onclick = function () { openProjectModal(Number(b.dataset.pedit)); }; });
    ws.querySelectorAll('[data-pdel]').forEach(function (b) {
      b.onclick = async function () {
        var i = Number(b.dataset.pdel);
        if (!confirm('Delete project "' + data.projects[i].title + '"?')) return;
        data.projects.splice(i, 1);
        await saveRes('Delete research project');
      };
    });

    ws.querySelectorAll('[data-otog]').forEach(function (b) {
      b.onclick = async function () {
        var pos = data.open_positions[Number(b.dataset.otog)];
        pos.status = (String(pos.status || 'Open').toLowerCase() === 'open') ? 'Closed' : 'Open';
        await saveRes('Toggle open position status: ' + pos.title);
      };
    });
    ws.querySelectorAll('[data-oedit]').forEach(function (b) { b.onclick = function () { openPosModal(Number(b.dataset.oedit)); }; });
    ws.querySelectorAll('[data-odel]').forEach(function (b) {
      b.onclick = async function () {
        var i = Number(b.dataset.odel);
        if (!confirm('Delete position "' + data.open_positions[i].title + '"?')) return;
        data.open_positions.splice(i, 1);
        await saveRes('Delete open position');
      };
    });

    ws.querySelectorAll('[data-pledit]').forEach(function (b) { b.onclick = function () { openPillarModal(Number(b.dataset.pledit)); }; });
    ws.querySelectorAll('[data-pldel]').forEach(function (b) {
      b.onclick = async function () {
        var i = Number(b.dataset.pldel);
        if (!confirm('Delete research pillar "' + data.pillars[i].title + '"?')) return;
        data.pillars.splice(i, 1);
        await saveRes('Delete research pillar');
      };
    });
    ws.querySelectorAll('[data-plmv]').forEach(function (b) {
      b.onclick = async function () {
        if (moveInArray(data.pillars, Number(b.dataset.i), Number(b.dataset.plmv))) {
          await saveRes('Reorder research pillars');
        }
      };
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     5. PUBLICATIONS (DOI AUTO-FETCH, FEATURED TOGGLE, ORCID SYNC)
     ═══════════════════════════════════════════════════════════════ */
  A.sections.publications = async function (ws, force) {
    var pubs = await loadMarkdownCollection('content/publications/', '_pubs', force);

    function getPubVenue(fm) {
      if (fm.publication && typeof fm.publication === 'object') return fm.publication.name || fm.publication.short_name || '';
      return String(fm.publication || fm.publication_short || '').replace(/^\*+|\*+$/g, '');
    }
    function getPubDoi(fm) {
      if (fm.hugoblox && fm.hugoblox.ids && fm.hugoblox.ids.doi) return fm.hugoblox.ids.doi;
      return fm.doi || '';
    }

    function openPubModal(pub, prefill) {
      var isNew = !pub;
      var fm = prefill || (isNew ? { title: '', authors: ['me'], date: new Date().toISOString().slice(0, 10), venue: '', doi: '', featured: false, abstract: '' } : {
        title: pub.fm.title || '',
        authors: pub.fm.authors || [],
        date: String(pub.fm.date || '').slice(0, 10),
        venue: getPubVenue(pub.fm),
        doi: getPubDoi(pub.fm),
        featured: Boolean(pub.fm.featured),
        abstract: pub.fm.abstract || pub.fm.summary || ''
      });

      var html =
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Paper Title *</label><input type="text" id="pb-title" value="' + esc(fm.title) + '" required></div>' +
          '<div class="field span-2"><label>Authors (comma-separated — use "me" for Dr. Kanani)</label><input type="text" id="pb-authors" value="' + esc(arrToCsv(fm.authors)) + '"></div>' +
          '<div class="field"><label>Journal / Conference</label><input type="text" id="pb-venue" value="' + esc(fm.venue) + '"></div>' +
          '<div class="field"><label>Publication Date *</label><input type="date" id="pb-date" value="' + esc(fm.date) + '"></div>' +
          '<div class="field"><label>DOI</label><input type="text" id="pb-doi" value="' + esc(fm.doi) + '" placeholder="10.1016/..."></div>' +
          '<div class="field" style="justify-content:center"><label>&nbsp;</label><label class="checkbox-row"><input type="checkbox" id="pb-feat"' + (fm.featured ? ' checked' : '') + '><span>Selected / Featured (highlighted &amp; shown on Home)</span></label></div>' +
          '<div class="field span-2"><label>Abstract</label><textarea id="pb-abs" style="min-height:130px">' + esc(fm.abstract) + '</textarea></div>' +
          '<div class="field span-2"><label>Graphical Abstract / Thumbnail Image (optional)</label><input type="file" id="pb-img" accept="image/*"><span class="field-hint">' + (pub && pub.featuredFile ? 'Thumbnail already exists; choose a new image to replace it.' : 'Optional image shown on the publication card.') + '</span></div>' +
        '</div>';

      ui.openModal(isNew ? 'Add Publication' : 'Edit Publication', html, async function (el) {
        var title = el.querySelector('#pb-title').value.trim();
        if (!title) throw new Error('Title is required.');
        var date = el.querySelector('#pb-date').value.trim() || new Date().toISOString().slice(0, 10);
        var venue = el.querySelector('#pb-venue').value.trim();
        var doi = el.querySelector('#pb-doi').value.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '');
        var authors = csvToArr(el.querySelector('#pb-authors').value);
        var featured = el.querySelector('#pb-feat').checked;
        var absText = el.querySelector('#pb-abs').value.trim();

        var newFm = isNew ? { publication_types: ['article-journal'] } : structuredClone(pub.fm);
        newFm.title = title;
        newFm.authors = authors;
        newFm.date = date;
        newFm.featured = featured;
        newFm.abstract = absText;
        if (venue) newFm.publication = { name: venue };
        if (doi) {
          delete newFm.doi;
          newFm.hugoblox = Object.assign({}, newFm.hugoblox || {}, { ids: { doi: doi } });
        }

        var slug = isNew ? ((prefill && prefill.slug) || ui.slugify(date.slice(0, 4) + '-' + title.split(/\s+/).slice(0, 5).join('-'))) : pub.slug;
        var folder = isNew ? ('content/publications/' + slug) : pub.folder;
        await api.saveText(folder + '/index.md', md.stringify(newFm, isNew ? '' : pub.body), (isNew ? 'Add' : 'Update') + ' publication: ' + title.slice(0, 60));

        if (isNew && prefill && prefill.bibtex) {
          await api.saveText(folder + '/cite.bib', prefill.bibtex, 'Add BibTeX for ' + slug);
        }
        var imgFile = el.querySelector('#pb-img').files && el.querySelector('#pb-img').files[0];
        if (imgFile) {
          await api.uploadBinary(folder + '/featured.jpg', imgFile, { maxWidth: 1000, quality: 0.82, message: 'Upload thumbnail for ' + slug });
        }
        delete state.cache._pubs;
        ui.toast('Publication saved & publishing!', 'success');
        A.sections.publications(ws, true);
      });
    }

    var searchQ = state._pubSearch || '';
    var filtered = pubs.filter(function (p) {
      if (!searchQ) return true;
      var hay = ((p.fm.title || '') + ' ' + getPubVenue(p.fm) + ' ' + String(p.fm.date || '')).toLowerCase();
      return hay.indexOf(searchQ.toLowerCase()) !== -1;
    });

    var rows = filtered.map(function (p) {
      var realIdx = pubs.indexOf(p);
      var feat = Boolean(p.fm.featured);
      var yr = String(p.fm.date || '').slice(0, 4);
      return '<div class="item-row" style="' + (feat ? 'border-left:4px solid #0F766E;background:#F6FCFB' : '') + '">' +
        '<div class="item-main"><div>' +
          '<div class="item-title">' + esc(p.fm.title || p.slug) + '</div>' +
          '<div class="item-meta"><span class="badge ' + (feat ? 'teal' : '') + '">' + esc(yr) + '</span> ' + esc(getPubVenue(p.fm)) + (p.fm.abstract ? ' · Abstract ✓' : ' · <span style="color:#B45309">No abstract</span>') + '</div>' +
        '</div></div>' +
        '<div class="item-actions">' +
          '<button type="button" class="btn btn-outline btn-sm" data-pfeat="' + realIdx + '">' + (feat ? 'Unselect' : 'Highlight') + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-pedit="' + realIdx + '">Edit</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-pdel="' + realIdx + '">Delete</button>' +
        '</div></div>';
    }).join('');

    ws.innerHTML =
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>Quick Add Paper by DOI or Auto-Sync</h3><p class="panel-sub">Paste any DOI to automatically fetch title, authors, journal, abstract, and BibTeX.</p></div>' +
        '<button type="button" class="btn btn-teal btn-sm" id="btn-sync-orcid">Sync ORCID / OpenAlex Now</button></div>' +
        '<div class="input-row">' +
          '<input type="text" id="inp-quick-doi" placeholder="Paste DOI (e.g., 10.1016/j.susmat.2025.e01308)">' +
          '<button type="button" class="btn btn-primary" id="btn-fetch-doi">Fetch &amp; Add Paper</button>' +
          '<button type="button" class="btn btn-outline" id="btn-add-manual">+ Manual</button>' +
        '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>All Publications (' + pubs.length + ')</h3><p class="panel-sub">Highlighted papers appear first on the Home page with a subtle teal card style.</p></div>' +
        '<div style="display:flex;gap:.5rem;align-items:center">' +
          '<input type="search" id="pub-filter-inp" value="' + esc(searchQ) + '" placeholder="Filter publications..." style="padding:.4rem .75rem;border:1px solid #CBD5E1;border-radius:7px;font-size:.84rem">' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-pub-refresh">Refresh</button>' +
        '</div></div>' +
        '<div class="item-list">' + (rows || '<div class="empty-box">No publications match your search.</div>') + '</div>' +
      '</div>';

    ws.querySelector('#btn-add-manual').onclick = function () { openPubModal(null, null); };
    ws.querySelector('#btn-pub-refresh').onclick = function () { A.sections.publications(ws, true); };
    ws.querySelector('#pub-filter-inp').addEventListener('input', function (e) {
      state._pubSearch = e.target.value;
      A.sections.publications(ws, false);
      var inp = ws.querySelector('#pub-filter-inp');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });

    ws.querySelector('#btn-fetch-doi').onclick = async function () {
      var raw = ws.querySelector('#inp-quick-doi').value.trim();
      var btn = ws.querySelector('#btn-fetch-doi');
      if (!raw) return ui.toast('Please paste a DOI first.', 'error');
      btn.disabled = true;
      btn.textContent = 'Fetching...';
      try {
        var meta = await A.doi.fetchMetadata(raw);
        openPubModal(null, meta);
      } catch (err) {
        ui.toast(err.message, 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Fetch & Add Paper';
      }
    };

    ws.querySelector('#btn-sync-orcid').onclick = async function () {
      var btn = ws.querySelector('#btn-sync-orcid');
      btn.disabled = true;
      btn.textContent = 'Starting sync...';
      try {
        await api.triggerWorkflow('sync-publications.yml');
        ui.toast('Auto-sync workflow started! New papers will be imported automatically in 1-2 minutes.', 'success');
      } catch (err) {
        ui.toast('Auto-sync workflow will be enabled in Phase 3 (not installed yet).', 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Sync ORCID / OpenAlex Now';
      }
    };

    ws.querySelectorAll('[data-pfeat]').forEach(function (b) {
      b.onclick = async function () {
        var p = pubs[Number(b.dataset.pfeat)];
        p.fm.featured = !p.fm.featured;
        await api.saveText(p.path, md.stringify(p.fm, p.body), 'Toggle featured: ' + p.slug);
        ui.toast(p.fm.featured ? 'Paper highlighted!' : 'Highlight removed.', 'success');
        A.sections.publications(ws, false);
      };
    });
    ws.querySelectorAll('[data-pedit]').forEach(function (b) { b.onclick = function () { openPubModal(pubs[Number(b.dataset.pedit)], null); }; });
    ws.querySelectorAll('[data-pdel]').forEach(function (b) {
      b.onclick = async function () {
        var p = pubs[Number(b.dataset.pdel)];
        if (!confirm('Delete publication "' + (p.fm.title || p.slug) + '"?')) return;
        await api.deleteFile(p.path, 'Delete publication: ' + p.slug);
        delete state.cache._pubs;
        ui.toast('Publication deleted.', 'success');
        A.sections.publications(ws, true);
      };
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     6. THESES (PhD / MSc / BSc)
     ═══════════════════════════════════════════════════════════════ */
  A.sections.theses = async function (ws) {
    var data = await api.getYaml('data/theses.yaml', { theses: [] });
    if (!Array.isArray(data.theses)) data.theses = [];

    async function saveTh(msg) {
      await api.saveYaml('data/theses.yaml', data, msg);
      ui.toast('Theses archive updated & publishing!', 'success');
      A.sections.theses(ws);
    }

    function openThesisModal(idx) {
      var isNew = idx == null;
      var t = isNew ? { level: 'MSc', status: 'Defended', year: new Date().getFullYear(), supervisors: 'Dr. Mansour Kanani' } : data.theses[idx];
      var html =
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Thesis Title *</label><input type="text" id="th-title" value="' + esc(t.title) + '" required></div>' +
          '<div class="field"><label>Student Name *</label><input type="text" id="th-student" value="' + esc(t.student) + '" required></div>' +
          '<div class="field"><label>Supervisor(s)</label><input type="text" id="th-sup" value="' + esc(t.supervisors) + '"></div>' +
          '<div class="field"><label>Degree Level</label><select id="th-level"><option value="PhD"' + (t.level === 'PhD' ? ' selected' : '') + '>PhD</option><option value="MSc"' + (t.level === 'MSc' ? ' selected' : '') + '>MSc</option><option value="BSc"' + (t.level === 'BSc' ? ' selected' : '') + '>BSc</option></select></div>' +
          '<div class="field"><label>Status</label><select id="th-status"><option value="Defended"' + (t.status !== 'In Progress' ? ' selected' : '') + '>Defended</option><option value="In Progress"' + (t.status === 'In Progress' ? ' selected' : '') + '>In Progress</option></select></div>' +
          '<div class="field"><label>Year</label><input type="number" id="th-year" value="' + esc(t.year) + '"></div>' +
          '<div class="field"><label>Research Pillar</label><input type="text" id="th-pillar" value="' + esc(t.pillar) + '" placeholder="Photovoltaics & Optoelectronics"></div>' +
          '<div class="field span-2"><label>Summary / Abstract</label><textarea id="th-sum">' + esc(t.summary) + '</textarea></div>' +
          '<div class="field"><label>Related Paper DOI or IranDoc URL</label><input type="text" id="th-doi" value="' + esc(t.paper_doi) + '" placeholder="https://doi.org/... or https://ganj.irandoc.ac.ir/..."></div>' +
          '<div class="field"><label>Student Profile Link (optional)</label><input type="text" id="th-prof" value="' + esc(t.student_profile) + '" placeholder="/members/ali-rezaei/"></div>' +
          '<div class="field"><label>Cover Image (optional)</label><div class="input-row"><input type="text" id="th-img" value="' + esc(t.image) + '"><button type="button" class="btn btn-outline btn-sm" id="btn-th-img">Upload</button></div></div>' +
          '<div class="field"><label>Thesis PDF / Abstract File (optional)</label><div class="input-row"><input type="text" id="th-pdf" value="' + esc(t.pdf) + '"><button type="button" class="btn btn-outline btn-sm" id="btn-th-pdf">Upload PDF</button></div></div>' +
        '</div>';

      var body = ui.openModal(isNew ? 'Add Student Thesis' : 'Edit Thesis', html, async function (el) {
        var title = el.querySelector('#th-title').value.trim();
        var student = el.querySelector('#th-student').value.trim();
        if (!title || !student) throw new Error('Title and student name are required.');
        var obj = {
          title: title,
          student: student,
          student_profile: el.querySelector('#th-prof').value.trim(),
          level: el.querySelector('#th-level').value,
          year: Number(el.querySelector('#th-year').value) || new Date().getFullYear(),
          status: el.querySelector('#th-status').value,
          supervisors: el.querySelector('#th-sup').value.trim(),
          pillar: el.querySelector('#th-pillar').value.trim(),
          summary: el.querySelector('#th-sum').value.trim(),
          image: el.querySelector('#th-img').value.trim(),
          paper_doi: el.querySelector('#th-doi').value.trim(),
          pdf: el.querySelector('#th-pdf').value.trim()
        };
        if (isNew) data.theses.unshift(obj);
        else data.theses[idx] = obj;
        await saveTh((isNew ? 'Add' : 'Update') + ' thesis: ' + student);
      });
      ui.bindUploadField(body, '#btn-th-img', '#th-img', { maxWidth: 1000, quality: 0.82 });
      ui.bindUploadField(body, '#btn-th-pdf', '#th-pdf', { accept: '.pdf,application/pdf', compressImage: false });
    }

    var rows = data.theses.map(function (t, i) {
      return '<div class="item-row"><div class="item-main"><div>' +
        '<div class="item-title">' + esc(t.title) + ' <span class="badge">' + esc(t.level) + '</span> <span class="badge ' + (t.status === 'Defended' ? 'green' : 'amber') + '">' + esc(t.status) + '</span></div>' +
        '<div class="item-meta">Student: ' + esc(t.student) + ' · ' + esc(t.year) + (t.pillar ? ' · ' + esc(t.pillar) : '') + '</div>' +
      '</div></div><div class="item-actions">' +
        '<button type="button" class="btn btn-outline btn-sm" data-tedit="' + i + '">Edit</button>' +
        '<button type="button" class="btn btn-danger btn-sm" data-tdel="' + i + '">Delete</button>' +
      '</div></div>';
    }).join('');

    ws.innerHTML =
      '<div class="panel"><div class="panel-head"><div><h3>Student Theses Archive (' + data.theses.length + ')</h3><p class="panel-sub">Displayed under the Theses tab on the Publications &amp; Theses page.</p></div>' +
      '<button type="button" class="btn btn-primary" id="btn-add-th">+ Add Thesis</button></div>' +
      '<div class="item-list">' + (rows || '<div class="empty-box">No theses added yet. Click "+ Add Thesis" to add your first PhD, MSc, or BSc thesis.</div>') + '</div></div>';

    ws.querySelector('#btn-add-th').onclick = function () { openThesisModal(null); };
    ws.querySelectorAll('[data-tedit]').forEach(function (b) { b.onclick = function () { openThesisModal(Number(b.dataset.tedit)); }; });
    ws.querySelectorAll('[data-tdel]').forEach(function (b) {
      b.onclick = async function () {
        var i = Number(b.dataset.tdel);
        if (!confirm('Delete thesis by ' + data.theses[i].student + '?')) return;
        data.theses.splice(i, 1);
        await saveTh('Delete thesis');
      };
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     7. SOLAR CELLS LAB
     ═══════════════════════════════════════════════════════════════ */
  A.sections.lab = async function (ws) {
    var data = await api.getYaml('data/lab.yaml', { hero: {}, equipment: [], themes: [], publications: [], workshops: [], contacts: [] });
    var tabs = renderSubTabs('lab', [
      { key: 'equipment', label: 'Equipment (' + (data.equipment || []).length + ')' },
      { key: 'workshops', label: 'Workshops (' + (data.workshops || []).length + ')' },
      { key: 'themes', label: 'Research Themes (' + (data.themes || []).length + ')' },
      { key: 'pubs', label: 'Lab Publications (' + (data.publications || []).length + ')' },
      { key: 'general', label: 'Hero & Access Policy' }
    ], 'equipment', function () { A.sections.lab(ws); });

    async function saveLab(msg) {
      await api.saveYaml('data/lab.yaml', data, msg);
      ui.toast('Solar Cells Lab updated & publishing!', 'success');
      A.sections.lab(ws);
    }

    function openCardModal(arrKey, label, idx, isWorkshop) {
      var arr = data[arrKey] || (data[arrKey] = []);
      var isNew = idx == null;
      var it = isNew ? {} : arr[idx];
      var html = '<div class="form-grid">' +
        '<div class="field"><label>' + (isWorkshop ? 'Badge / Category' : 'Category Tag') + '</label><input type="text" id="lc-tag" value="' + esc(isWorkshop ? it.pill : it.tag) + '" placeholder="' + (isWorkshop ? 'Hands-on Training' : 'Deposition') + '"></div>' +
        (isWorkshop ? '<div class="field"><label>Schedule Note</label><input type="text" id="lc-sched" value="' + esc(it.schedule) + '" placeholder="Schedule announced per semester"></div>' : '<div></div>') +
        '<div class="field span-2"><label>Title *</label><input type="text" id="lc-title" value="' + esc(it.title) + '" required></div>' +
        '<div class="field span-2"><label>Description *</label><textarea id="lc-desc">' + esc(it.desc) + '</textarea></div>' +
      '</div>';
      ui.openModal((isNew ? 'Add ' : 'Edit ') + label, html, async function (el) {
        var title = el.querySelector('#lc-title').value.trim();
        if (!title) throw new Error('Title is required.');
        var obj = isWorkshop
          ? { pill: el.querySelector('#lc-tag').value.trim(), title: title, desc: el.querySelector('#lc-desc').value.trim(), schedule: el.querySelector('#lc-sched').value.trim() }
          : { tag: el.querySelector('#lc-tag').value.trim(), title: title, desc: el.querySelector('#lc-desc').value.trim() };
        if (isNew) arr.push(obj); else arr[idx] = obj;
        await saveLab((isNew ? 'Add' : 'Update') + ' Lab ' + label + ': ' + title);
      });
    }

    function openCenterPubModal(arr, idx, saveFn, centerName) {
      var isNew = idx == null;
      var p = isNew ? {} : arr[idx];
      var html = '<div class="form-grid">' +
        '<div class="field span-2"><label>Paper Title *</label><input type="text" id="cp-title" value="' + esc(p.title) + '" required></div>' +
        '<div class="field span-2"><label>Authors</label><input type="text" id="cp-auth" value="' + esc(p.authors) + '"></div>' +
        '<div class="field"><label>Journal / Venue</label><input type="text" id="cp-venue" value="' + esc(p.venue) + '"></div>' +
        '<div class="field"><label>Year</label><input type="text" id="cp-year" value="' + esc(p.year) + '"></div>' +
        '<div class="field span-2"><label>DOI URL</label><input type="url" id="cp-doi" value="' + esc(p.doi) + '" placeholder="https://doi.org/..."></div>' +
      '</div>';
      ui.openModal((isNew ? 'Add ' : 'Edit ') + centerName + ' Publication', html, async function (el) {
        var title = el.querySelector('#cp-title').value.trim();
        if (!title) throw new Error('Title is required.');
        var obj = {
          title: title,
          authors: el.querySelector('#cp-auth').value.trim(),
          venue: el.querySelector('#cp-venue').value.trim(),
          year: el.querySelector('#cp-year').value.trim(),
          doi: el.querySelector('#cp-doi').value.trim()
        };
        if (isNew) arr.unshift(obj); else arr[idx] = obj;
        await saveFn((isNew ? 'Add' : 'Update') + ' ' + centerName + ' publication');
      });
    }

    var bodyHtml = '';
    if (tabs.active === 'equipment' || tabs.active === 'workshops' || tabs.active === 'themes') {
      var key = tabs.active;
      var labelMap = { equipment: 'Equipment Item', workshops: 'Workshop', themes: 'Research Theme' };
      var arr = data[key] || [];
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>' + labelMap[key] + 's</h3></div>' +
        '<button type="button" class="btn btn-primary" id="btn-lab-add">+ Add ' + labelMap[key] + '</button></div><div class="item-list">' +
        (arr.map(function (it, i) {
          return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(it.title) + ' <span class="badge">' + esc(it.tag || it.pill || '') + '</span></div>' +
            '<div class="item-meta">' + esc((it.desc || '').slice(0, 110)) + '</div></div></div>' +
            '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-ledit="' + i + '">Edit</button><button type="button" class="btn btn-danger btn-sm" data-ldel="' + i + '">Delete</button></div></div>';
        }).join('') || '<div class="empty-box">No items yet.</div>') + '</div></div>';
    } else if (tabs.active === 'pubs') {
      var pubs = data.publications || [];
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>Selected Lab Publications</h3></div>' +
        '<button type="button" class="btn btn-primary" id="btn-lpub-add">+ Add Lab Publication</button></div><div class="item-list">' +
        (pubs.map(function (p, i) {
          return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(p.title) + '</div>' +
            '<div class="item-meta">' + esc(p.venue) + ' (' + esc(p.year) + ')</div></div></div>' +
            '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-lpedit="' + i + '">Edit</button><button type="button" class="btn btn-danger btn-sm" data-lpdel="' + i + '">Delete</button></div></div>';
        }).join('') || '<div class="empty-box">No publications listed.</div>') + '</div></div>';
    } else {
      var h = data.hero || {};
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>Lab Hero Banner &amp; Access Policy</h3></div></div>' +
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Page Title</label><input type="text" id="lh-title" value="' + esc(h.title) + '"></div>' +
          '<div class="field span-2"><label>Intro Lead</label><textarea id="lh-lead">' + esc(h.lead) + '</textarea></div>' +
          '<div class="field span-2"><label>Hero Badges (comma-separated)</label><input type="text" id="lh-badges" value="' + esc(arrToCsv(h.badges)) + '"></div>' +
          '<div class="field span-2"><label>Banner Image</label><div class="input-row"><input type="text" id="lh-banner" value="' + esc(h.banner) + '"><button type="button" class="btn btn-outline btn-sm" id="btn-lh-banner">Upload Banner</button></div></div>' +
          '<div class="field span-2"><label>Access Policy</label><textarea id="lh-policy">' + esc(data.access_policy) + '</textarea></div>' +
          '<div class="field"><label>CTA Heading</label><input type="text" id="lh-ctat" value="' + esc(data.cta_title) + '"></div>' +
          '<div class="field"><label>CTA Description</label><input type="text" id="lh-ctad" value="' + esc(data.cta_desc) + '"></div>' +
        '</div><div style="margin-top:1.1rem"><button type="button" class="btn btn-primary" id="btn-lh-save">Save &amp; Publish Changes</button></div></div>';
    }

    ws.innerHTML = tabs.html + bodyHtml;
    tabs.bind(ws);

    var btnAdd = ws.querySelector('#btn-lab-add');
    if (btnAdd) btnAdd.onclick = function () { openCardModal(tabs.active, tabs.active, null, tabs.active === 'workshops'); };
    ws.querySelectorAll('[data-ledit]').forEach(function (b) { b.onclick = function () { openCardModal(tabs.active, tabs.active, Number(b.dataset.ledit), tabs.active === 'workshops'); }; });
    ws.querySelectorAll('[data-ldel]').forEach(function (b) {
      b.onclick = async function () {
        if (!confirm('Delete this item?')) return;
        data[tabs.active].splice(Number(b.dataset.ldel), 1);
        await saveLab('Delete Lab ' + tabs.active + ' item');
      };
    });

    var btnLP = ws.querySelector('#btn-lpub-add');
    if (btnLP) btnLP.onclick = function () { openCenterPubModal(data.publications || (data.publications = []), null, saveLab, 'Lab'); };
    ws.querySelectorAll('[data-lpedit]').forEach(function (b) { b.onclick = function () { openCenterPubModal(data.publications, Number(b.dataset.lpedit), saveLab, 'Lab'); }; });
    ws.querySelectorAll('[data-lpdel]').forEach(function (b) {
      b.onclick = async function () {
        if (!confirm('Remove this publication from Lab page?')) return;
        data.publications.splice(Number(b.dataset.lpdel), 1);
        await saveLab('Remove Lab publication');
      };
    });

    ui.bindUploadField(ws, '#btn-lh-banner', '#lh-banner', {
      getPath: function () { return 'static/uploads/lab-banner.jpg'; },
      maxWidth: 1600, quality: 0.82, addCacheBust: true
    });
    var btnSaveGen = ws.querySelector('#btn-lh-save');
    if (btnSaveGen) {
      btnSaveGen.onclick = async function () {
        data.hero = Object.assign({}, data.hero || {}, {
          title: ws.querySelector('#lh-title').value.trim(),
          lead: ws.querySelector('#lh-lead').value.trim(),
          badges: csvToArr(ws.querySelector('#lh-badges').value),
          banner: ws.querySelector('#lh-banner').value.trim()
        });
        data.access_policy = ws.querySelector('#lh-policy').value.trim();
        data.cta_title = ws.querySelector('#lh-ctat').value.trim();
        data.cta_desc = ws.querySelector('#lh-ctad').value.trim();
        await saveLab('Update Solar Cells Lab general settings');
      };
    }
  };

  /* ═══════════════════════════════════════════════════════════════
     8. MHPC CENTER
     ═══════════════════════════════════════════════════════════════ */
  A.sections.hpc = async function (ws) {
    var data = await api.getYaml('data/hpc.yaml', { hero: {}, steps: [], nodes: [], features: [], software: [], themes: [], publications: [] });
    var tabs = renderSubTabs('hpc', [
      { key: 'nodes', label: 'Hardware Nodes (' + (data.nodes || []).length + ')' },
      { key: 'software', label: 'Software (' + (data.software || []).length + ')' },
      { key: 'pubs', label: 'HPC Publications (' + (data.publications || []).length + ')' },
      { key: 'themes', label: 'Themes (' + (data.themes || []).length + ')' },
      { key: 'general', label: 'Hero, KPIs & Poster' }
    ], 'nodes', function () { A.sections.hpc(ws); });

    async function saveHpc(msg) {
      await api.saveYaml('data/hpc.yaml', data, msg);
      ui.toast('MHPC Center updated & publishing!', 'success');
      A.sections.hpc(ws);
    }

    var bodyHtml = '';
    if (tabs.active === 'nodes') {
      var rows = (data.nodes || []).map(function (n, i) {
        return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(n.name) + '</div>' +
          '<div class="item-meta">CPU: ' + esc(n.cpu) + ' · RAM: ' + esc(n.ram) + '</div></div></div>' +
          '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-nedit="' + i + '">Edit</button><button type="button" class="btn btn-danger btn-sm" data-ndel="' + i + '">Delete</button></div></div>';
      }).join('');
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>Compute Nodes Hardware Table</h3></div>' +
        '<button type="button" class="btn btn-primary" id="btn-n-add">+ Add Compute Node</button></div><div class="item-list">' + rows + '</div></div>';
    } else if (tabs.active === 'software') {
      var sRows = (data.software || []).map(function (s, i) {
        return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(s.title) + ' <span class="badge">' + esc(s.tag) + '</span></div>' +
          '<div class="item-meta">' + esc(arrToCsv(s.items)) + '</div></div></div>' +
          '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-sedit="' + i + '">Edit</button><button type="button" class="btn btn-danger btn-sm" data-sdel="' + i + '">Delete</button></div></div>';
      }).join('');
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>Installed Scientific Software Categories</h3></div>' +
        '<button type="button" class="btn btn-primary" id="btn-s-add">+ Add Software Group</button></div><div class="item-list">' + sRows + '</div></div>';
    } else if (tabs.active === 'pubs') {
      var pRows = (data.publications || []).map(function (p, i) {
        return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(p.title) + '</div>' +
          '<div class="item-meta">' + esc(p.venue) + ' (' + esc(p.year) + ')</div></div></div>' +
          '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-hpedit="' + i + '">Edit</button><button type="button" class="btn btn-danger btn-sm" data-hpdel="' + i + '">Delete</button></div></div>';
      }).join('');
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>Selected MHPC Publications</h3></div>' +
        '<button type="button" class="btn btn-primary" id="btn-hp-add">+ Add Publication</button></div><div class="item-list">' + pRows + '</div></div>';
    } else if (tabs.active === 'themes') {
      var tRows = (data.themes || []).map(function (t, i) {
        return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(t.title) + ' <span class="badge">' + esc(t.tag) + '</span></div>' +
          '<div class="item-meta">' + esc(t.desc) + '</div></div></div>' +
          '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-htedit="' + i + '">Edit</button><button type="button" class="btn btn-danger btn-sm" data-htdel="' + i + '">Delete</button></div></div>';
      }).join('');
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>Computational Research Themes</h3></div>' +
        '<button type="button" class="btn btn-primary" id="btn-ht-add">+ Add Theme</button></div><div class="item-list">' + tRows + '</div></div>';
    } else {
      var h = data.hero || {};
      var kpiLines = (h.kpis || []).map(function (k) { return k.value + ' | ' + k.label; }).join('\n');
      bodyHtml = '<div class="panel"><div class="panel-head"><div><h3>MHPC Hero, KPIs, Poster &amp; Policy</h3></div></div>' +
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Page Title</label><input type="text" id="hh-title" value="' + esc(h.title) + '"></div>' +
          '<div class="field span-2"><label>Intro Lead</label><textarea id="hh-lead">' + esc(h.lead) + '</textarea></div>' +
          '<div class="field span-2"><label>KPI Boxes (one per line: Value | Label)</label><textarea id="hh-kpis">' + esc(kpiLines) + '</textarea></div>' +
          '<div class="field span-2"><label>Key Operational Features (one per line)</label><textarea id="hh-feats">' + esc(arrToLines(data.features)) + '</textarea></div>' +
          '<div class="field"><label>MHPC Poster Image</label><div class="input-row"><input type="text" id="hh-poster" value="' + esc(data.poster || '/uploads/hpc-poster.jpg') + '"><button type="button" class="btn btn-outline btn-sm" id="btn-hh-poster">Upload Poster</button></div></div>' +
          '<div class="field"><label>Hero Banner Image</label><div class="input-row"><input type="text" id="hh-banner" value="' + esc(h.banner || '/uploads/hpc-banner.jpg') + '"><button type="button" class="btn btn-outline btn-sm" id="btn-hh-banner">Upload Banner</button></div></div>' +
          '<div class="field span-2"><label>Access Policy</label><textarea id="hh-policy">' + esc(data.access_policy) + '</textarea></div>' +
        '</div><div style="margin-top:1.1rem"><button type="button" class="btn btn-primary" id="btn-hh-save">Save &amp; Publish Changes</button></div></div>';
    }

    ws.innerHTML = tabs.html + bodyHtml;
    tabs.bind(ws);

    function openNodeModal(idx) {
      var isNew = idx == null;
      var n = isNew ? {} : data.nodes[idx];
      ui.openModal(isNew ? 'Add Compute Node' : 'Edit Node',
        '<div class="form-grid">' +
          '<div class="field"><label>Node Name *</label><input type="text" id="hn-name" value="' + esc(n.name) + '" placeholder="Node 4"></div>' +
          '<div class="field"><label>Memory (RAM) *</label><input type="text" id="hn-ram" value="' + esc(n.ram) + '" placeholder="256 GB"></div>' +
          '<div class="field span-2"><label>Processor (CPU / GPU) *</label><input type="text" id="hn-cpu" value="' + esc(n.cpu) + '" placeholder="2 × Intel Xeon ..."></div>' +
        '</div>',
        async function (el) {
          var obj = { name: el.querySelector('#hn-name').value.trim(), cpu: el.querySelector('#hn-cpu').value.trim(), ram: el.querySelector('#hn-ram').value.trim() };
          if (!obj.name) throw new Error('Node name is required.');
          if (isNew) data.nodes.push(obj); else data.nodes[idx] = obj;
          await saveHpc((isNew ? 'Add' : 'Update') + ' HPC node: ' + obj.name);
        });
    }

    function openSwModal(idx) {
      var isNew = idx == null;
      var s = isNew ? {} : data.software[idx];
      ui.openModal(isNew ? 'Add Software Group' : 'Edit Software Group',
        '<div class="form-grid">' +
          '<div class="field"><label>Category Tag</label><input type="text" id="hs-tag" value="' + esc(s.tag) + '" placeholder="First-Principles & Quantum"></div>' +
          '<div class="field"><label>Group Title *</label><input type="text" id="hs-title" value="' + esc(s.title) + '" placeholder="Electronic Structure"></div>' +
          '<div class="field span-2"><label>Software Packages (comma-separated) *</label><textarea id="hs-items">' + esc(arrToCsv(s.items)) + '</textarea></div>' +
        '</div>',
        async function (el) {
          var obj = { tag: el.querySelector('#hs-tag').value.trim(), title: el.querySelector('#hs-title').value.trim(), items: csvToArr(el.querySelector('#hs-items').value) };
          if (!obj.title) throw new Error('Title is required.');
          if (isNew) data.software.push(obj); else data.software[idx] = obj;
          await saveHpc((isNew ? 'Add' : 'Update') + ' HPC software group');
        });
    }

    function openHPubModal(idx) {
      var isNew = idx == null;
      var p = isNew ? {} : data.publications[idx];
      ui.openModal(isNew ? 'Add MHPC Publication' : 'Edit Publication',
        '<div class="form-grid">' +
          '<div class="field span-2"><label>Title *</label><input type="text" id="hp-t" value="' + esc(p.title) + '"></div>' +
          '<div class="field span-2"><label>Authors</label><input type="text" id="hp-a" value="' + esc(p.authors) + '"></div>' +
          '<div class="field"><label>Journal</label><input type="text" id="hp-v" value="' + esc(p.venue) + '"></div>' +
          '<div class="field"><label>Year</label><input type="text" id="hp-y" value="' + esc(p.year) + '"></div>' +
          '<div class="field span-2"><label>DOI URL</label><input type="url" id="hp-d" value="' + esc(p.doi) + '"></div>' +
        '</div>',
        async function (el) {
          var obj = { title: el.querySelector('#hp-t').value.trim(), authors: el.querySelector('#hp-a').value.trim(), venue: el.querySelector('#hp-v').value.trim(), year: el.querySelector('#hp-y').value.trim(), doi: el.querySelector('#hp-d').value.trim() };
          if (!obj.title) throw new Error('Title is required.');
          if (isNew) data.publications.unshift(obj); else data.publications[idx] = obj;
          await saveHpc((isNew ? 'Add' : 'Update') + ' MHPC publication');
        });
    }

    function openHThemeModal(idx) {
      var isNew = idx == null;
      var t = isNew ? {} : data.themes[idx];
      ui.openModal(isNew ? 'Add Theme' : 'Edit Theme',
        '<div class="form-grid">' +
          '<div class="field"><label>Tag</label><input type="text" id="ht-tag" value="' + esc(t.tag) + '"></div>' +
          '<div class="field"><label>Title *</label><input type="text" id="ht-t" value="' + esc(t.title) + '"></div>' +
          '<div class="field span-2"><label>Description</label><textarea id="ht-d">' + esc(t.desc) + '</textarea></div>' +
        '</div>',
        async function (el) {
          var obj = { tag: el.querySelector('#ht-tag').value.trim(), title: el.querySelector('#ht-t').value.trim(), desc: el.querySelector('#ht-d').value.trim() };
          if (!obj.title) throw new Error('Title is required.');
          if (isNew) data.themes.push(obj); else data.themes[idx] = obj;
          await saveHpc((isNew ? 'Add' : 'Update') + ' MHPC theme');
        });
    }

    var bn = ws.querySelector('#btn-n-add'); if (bn) bn.onclick = function () { openNodeModal(null); };
    ws.querySelectorAll('[data-nedit]').forEach(function (b) { b.onclick = function () { openNodeModal(Number(b.dataset.nedit)); }; });
    ws.querySelectorAll('[data-ndel]').forEach(function (b) { b.onclick = async function () { if (!confirm('Delete this node?')) return; data.nodes.splice(Number(b.dataset.ndel), 1); await saveHpc('Delete HPC node'); }; });

    var bs = ws.querySelector('#btn-s-add'); if (bs) bs.onclick = function () { openSwModal(null); };
    ws.querySelectorAll('[data-sedit]').forEach(function (b) { b.onclick = function () { openSwModal(Number(b.dataset.sedit)); }; });
    ws.querySelectorAll('[data-sdel]').forEach(function (b) { b.onclick = async function () { if (!confirm('Delete software group?')) return; data.software.splice(Number(b.dataset.sdel), 1); await saveHpc('Delete HPC software group'); }; });

    var bhp = ws.querySelector('#btn-hp-add'); if (bhp) bhp.onclick = function () { openHPubModal(null); };
    ws.querySelectorAll('[data-hpedit]').forEach(function (b) { b.onclick = function () { openHPubModal(Number(b.dataset.hpedit)); }; });
    ws.querySelectorAll('[data-hpdel]').forEach(function (b) { b.onclick = async function () { if (!confirm('Remove publication?')) return; data.publications.splice(Number(b.dataset.hpdel), 1); await saveHpc('Remove HPC publication'); }; });

    var bht = ws.querySelector('#btn-ht-add'); if (bht) bht.onclick = function () { openHThemeModal(null); };
    ws.querySelectorAll('[data-htedit]').forEach(function (b) { b.onclick = function () { openHThemeModal(Number(b.dataset.htedit)); }; });
    ws.querySelectorAll('[data-htdel]').forEach(function (b) { b.onclick = async function () { if (!confirm('Delete theme?')) return; data.themes.splice(Number(b.dataset.htdel), 1); await saveHpc('Delete HPC theme'); }; });

    ui.bindUploadField(ws, '#btn-hh-poster', '#hh-poster', { getPath: function () { return 'static/uploads/hpc-poster.jpg'; }, maxWidth: 1800, quality: 0.85, addCacheBust: true });
    ui.bindUploadField(ws, '#btn-hh-banner', '#hh-banner', { getPath: function () { return 'static/uploads/hpc-banner.jpg'; }, maxWidth: 1600, quality: 0.82, addCacheBust: true });

    var bhs = ws.querySelector('#btn-hh-save');
    if (bhs) {
      bhs.onclick = async function () {
        var kpis = linesToArr(ws.querySelector('#hh-kpis').value).map(function (line) {
          var parts = line.split('|');
          return { value: (parts[0] || '').trim(), label: (parts[1] || '').trim() };
        });
        data.hero = Object.assign({}, data.hero || {}, {
          title: ws.querySelector('#hh-title').value.trim(),
          lead: ws.querySelector('#hh-lead').value.trim(),
          banner: ws.querySelector('#hh-banner').value.trim(),
          kpis: kpis
        });
        data.features = linesToArr(ws.querySelector('#hh-feats').value);
        data.poster = ws.querySelector('#hh-poster').value.trim();
        data.access_policy = ws.querySelector('#hh-policy').value.trim();
        await saveHpc('Update MHPC general settings');
      };
    }
  };

  /* ═══════════════════════════════════════════════════════════════
     9. COURSES & SYLLABI
     ═══════════════════════════════════════════════════════════════ */
  A.sections.courses = async function (ws) {
    var data = await api.getYaml('data/courses.yaml', { hero: {}, groups: [] });
    if (!Array.isArray(data.groups)) data.groups = [];

    async function saveCourses(msg) {
      await api.saveYaml('data/courses.yaml', data, msg);
      ui.toast('Courses updated & publishing!', 'success');
      A.sections.courses(ws);
    }

    function openCourseModal(gIdx, cIdx) {
      var isNew = cIdx == null;
      var group = data.groups[gIdx];
      var c = isNew ? { badge: group.title.replace(/\s*Courses$/i, '') } : group.courses[cIdx];
      var html =
        '<div class="form-grid">' +
          '<div class="field"><label>Level Badge</label><input type="text" id="co-badge" value="' + esc(c.badge) + '" placeholder="MSc"></div>' +
          '<div class="field"><label>Materials Note (when no PDF linked)</label><input type="text" id="co-note" value="' + esc(c.materials_note) + '" placeholder="Syllabus & Slides · Available per semester"></div>' +
          '<div class="field span-2"><label>Course Title *</label><input type="text" id="co-title" value="' + esc(c.title) + '" required></div>' +
          '<div class="field span-2"><label>Description</label><textarea id="co-desc">' + esc(c.desc) + '</textarea></div>' +
          '<div class="field span-2"><label>Syllabus PDF / Link (optional)</label><div class="input-row"><input type="text" id="co-syl" value="' + esc(c.syllabus_url) + '" placeholder="/uploads/syllabus.pdf"><button type="button" class="btn btn-outline btn-sm" id="btn-co-syl">Upload PDF</button></div></div>' +
          '<div class="field span-2"><label>Lecture Notes / Slides PDF or URL (optional)</label><div class="input-row"><input type="text" id="co-sld" value="' + esc(c.slides_url) + '" placeholder="/uploads/slides.pdf or Drive URL"><button type="button" class="btn btn-outline btn-sm" id="btn-co-sld">Upload PDF</button></div></div>' +
        '</div>';
      var body = ui.openModal(isNew ? ('Add Course to ' + group.title) : 'Edit Course', html, async function (el) {
        var title = el.querySelector('#co-title').value.trim();
        if (!title) throw new Error('Course title is required.');
        var obj = {
          badge: el.querySelector('#co-badge').value.trim(),
          title: title,
          desc: el.querySelector('#co-desc').value.trim(),
          materials_note: el.querySelector('#co-note').value.trim(),
          syllabus_url: el.querySelector('#co-syl').value.trim(),
          slides_url: el.querySelector('#co-sld').value.trim()
        };
        if (!Array.isArray(group.courses)) group.courses = [];
        if (isNew) group.courses.push(obj); else group.courses[cIdx] = obj;
        await saveCourses((isNew ? 'Add' : 'Update') + ' course: ' + title);
      });
      ui.bindUploadField(body, '#btn-co-syl', '#co-syl', { accept: '.pdf,application/pdf', compressImage: false });
      ui.bindUploadField(body, '#btn-co-sld', '#co-sld', { accept: '.pdf,.zip,application/pdf', compressImage: false });
    }

    var groupsHtml = data.groups.map(function (g, gIdx) {
      var rows = (g.courses || []).map(function (c, cIdx) {
        var hasFiles = (c.syllabus_url ? ' · Syllabus ✓' : '') + (c.slides_url ? ' · Notes ✓' : '');
        return '<div class="item-row"><div class="item-main"><div><div class="item-title">' + esc(c.title) + ' <span class="badge">' + esc(c.badge) + '</span></div>' +
          '<div class="item-meta">' + esc((c.desc || '').slice(0, 95)) + hasFiles + '</div></div></div>' +
          '<div class="item-actions"><button type="button" class="btn btn-outline btn-sm" data-ced="' + gIdx + ':' + cIdx + '">Edit / Upload PDF</button>' +
          '<button type="button" class="btn btn-danger btn-sm" data-cdel="' + gIdx + ':' + cIdx + '">Delete</button></div></div>';
      }).join('');
      return '<div class="panel"><div class="panel-head"><div><h3>' + esc(g.title) + '</h3><p class="panel-sub">' + esc(g.kicker) + '</p></div>' +
        '<button type="button" class="btn btn-primary btn-sm" data-cadd="' + gIdx + '">+ Add Course</button></div>' +
        '<div class="item-list">' + (rows || '<div class="empty-box">No courses in this level yet.</div>') + '</div></div>';
    }).join('');

    ws.innerHTML = groupsHtml;
    ws.querySelectorAll('[data-cadd]').forEach(function (b) { b.onclick = function () { openCourseModal(Number(b.dataset.cadd), null); }; });
    ws.querySelectorAll('[data-ced]').forEach(function (b) {
      b.onclick = function () { var p = b.dataset.ced.split(':'); openCourseModal(Number(p[0]), Number(p[1])); };
    });
    ws.querySelectorAll('[data-cdel]').forEach(function (b) {
      b.onclick = async function () {
        var p = b.dataset.cdel.split(':');
        if (!confirm('Delete this course?')) return;
        data.groups[Number(p[0])].courses.splice(Number(p[1]), 1);
        await saveCourses('Delete course');
      };
    });
  };

  /* ═══════════════════════════════════════════════════════════════
     10. SETTINGS: CONTACT INFO & KEY SITE FILES
     ═══════════════════════════════════════════════════════════════ */
  A.sections.settings = async function (ws) {
    var data = await api.getYaml('data/settings.yaml', { contact: { primary: {}, facility: {} }, assets: {} });
    var c = data.contact || (data.contact = {});
    var p = c.primary || (c.primary = {});
    var f = c.facility || (c.facility = {});

    ws.innerHTML =
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>Key Site Files (One-Click Upload)</h3><p class="panel-sub">Replace Dr. Kanani\'s CV PDF, upload the group photo, or update the MHPC center poster.</p></div></div>' +
        '<div class="item-list">' +
          '<div class="item-row"><div class="item-main"><div><div class="item-title">Group Leader CV (resume.pdf)</div><div class="item-meta">Path: static/uploads/resume.pdf</div></div></div><div class="item-actions"><button type="button" class="btn btn-primary btn-sm" id="btn-up-cv">Upload CV PDF</button></div></div>' +
          '<div class="item-row"><div class="item-main"><div><div class="item-title">AMDD Group Photo (group-photo.jpg)</div><div class="item-meta">Automatically appears at the top of the Members section once uploaded.</div></div></div><div class="item-actions"><button type="button" class="btn btn-primary btn-sm" id="btn-up-gp">Upload Group Photo</button></div></div>' +
          '<div class="item-row"><div class="item-main"><div><div class="item-title">MHPC Center Poster (hpc-poster.jpg)</div><div class="item-meta">Automatically appears under the Hardware table on the MHPC page.</div></div></div><div class="item-actions"><button type="button" class="btn btn-primary btn-sm" id="btn-up-poster">Upload HPC Poster</button></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="panel">' +
        '<div class="panel-head"><div><h3>Contact Page Information</h3><p class="panel-sub">Update office address, phone number, email, and academic profile links.</p></div></div>' +
        '<div class="form-grid">' +
          '<div class="field"><label>Group Leader Name</label><input type="text" id="ct-name" value="' + esc(p.name) + '"></div>' +
          '<div class="field"><label>Academic Email</label><input type="email" id="ct-email" value="' + esc(p.email) + '"></div>' +
          '<div class="field span-2"><label>Role / Title</label><input type="text" id="ct-role" value="' + esc(p.role) + '"></div>' +
          '<div class="field span-2"><label>Department &amp; Address</label><input type="text" id="ct-addr" value="' + esc(p.address) + '"></div>' +
          '<div class="field"><label>Office Phone (optional)</label><input type="text" id="ct-phone" value="' + esc(p.phone) + '" placeholder="+98 71 ..."></div>' +
          '<div class="field"><label>Google Scholar URL</label><input type="url" id="ct-scholar" value="' + esc(p.scholar) + '"></div>' +
          '<div class="field"><label>ORCID URL</label><input type="url" id="ct-orcid" value="' + esc(p.orcid) + '"></div>' +
          '<div class="field"><label>University Page URL</label><input type="url" id="ct-univ" value="' + esc(p.university_page) + '"></div>' +
          '<div class="field"><label>Facility Manager Name</label><input type="text" id="ct-fmname" value="' + esc(f.manager_name) + '"></div>' +
          '<div class="field"><label>Facility Manager Email</label><input type="email" id="ct-fmmail" value="' + esc(f.manager_email) + '"></div>' +
        '</div>' +
        '<div style="margin-top:1.15rem"><button type="button" class="btn btn-primary" id="btn-ct-save">Save &amp; Publish Contact Info</button></div>' +
      '</div>';

    function bindDirectUpload(btnId, accept, targetPath, opts) {
      var btn = ws.querySelector(btnId);
      if (!btn) return;
      btn.onclick = function () {
        var inp = document.createElement('input');
        inp.type = 'file';
        inp.accept = accept;
        inp.onchange = async function () {
          var file = inp.files && inp.files[0];
          if (!file) return;
          var orig = btn.textContent;
          btn.disabled = true;
          btn.textContent = 'Uploading...';
          try {
            await api.uploadBinary(targetPath, file, opts);
            ui.toast('Uploaded ' + targetPath.split('/').pop() + ' & publishing!', 'success');
          } catch (err) {
            ui.toast('Upload failed: ' + err.message, 'error');
          } finally {
            btn.disabled = false;
            btn.textContent = orig;
          }
        };
        inp.click();
      };
    }

    bindDirectUpload('#btn-up-cv', '.pdf,application/pdf', 'static/uploads/resume.pdf', { compressImage: false, message: 'Update CV PDF' });
    bindDirectUpload('#btn-up-gp', 'image/*', 'static/uploads/group-photo.jpg', { maxWidth: 1600, quality: 0.85, message: 'Upload group photo' });
    bindDirectUpload('#btn-up-poster', 'image/*', 'static/uploads/hpc-poster.jpg', { maxWidth: 1800, quality: 0.86, message: 'Upload MHPC poster' });

    ws.querySelector('#btn-ct-save').onclick = async function () {
      p.name = ws.querySelector('#ct-name').value.trim();
      p.email = ws.querySelector('#ct-email').value.trim();
      p.role = ws.querySelector('#ct-role').value.trim();
      p.address = ws.querySelector('#ct-addr').value.trim();
      p.phone = ws.querySelector('#ct-phone').value.trim();
      p.scholar = ws.querySelector('#ct-scholar').value.trim();
      p.orcid = ws.querySelector('#ct-orcid').value.trim();
      p.university_page = ws.querySelector('#ct-univ').value.trim();
      f.manager_name = ws.querySelector('#ct-fmname').value.trim();
      f.manager_email = ws.querySelector('#ct-fmmail').value.trim();
      await api.saveYaml('data/settings.yaml', data, 'Update contact information');
      ui.toast('Contact info saved & publishing!', 'success');
    };
  };
})();