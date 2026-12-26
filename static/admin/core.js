(function () {
  var STORAGE_KEY = 'amdd_admin_auth_v1';

  var state = {
    owner: 'Bra-559',
    repo: 'amdd-preview',
    branch: 'main',
    token: '',
    shas: {},
    cache: {},
    activeSection: 'dashboard',
    subTabs: {}
  };

  var sections = {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 64) || ('item-' + Date.now());
  }

  function utf8ToBase64(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = '';
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function base64ToUtf8(b64) {
    var bin = atob(String(b64 || '').replace(/\s/g, ''));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function arrayBufferToBase64(buf) {
    var bytes = new Uint8Array(buf);
    var bin = '';
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  function toast(msg, type) {
    var stack = document.getElementById('toast-stack');
    if (!stack) return;
    var el = document.createElement('div');
    el.className = 'toast ' + (type || 'info');
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(function () { el.remove(); }, 4200);
  }

  function ghHeaders(extra) {
    return Object.assign({
      'Accept': 'application/vnd.github+json',
      'Authorization': 'Bearer ' + state.token,
      'X-GitHub-Api-Version': '2022-11-28'
    }, extra || {});
  }

  async function ghRequest(path, opts) {
    var url = 'https://api.github.com' + path;
    var res = await fetch(url, Object.assign({ headers: ghHeaders() }, opts || {}));
    if (res.status === 204) return null;
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      var err = new Error(data.message || ('GitHub API error ' + res.status));
      err.status = res.status;
      throw err;
    }
    return data;
  }

  function repoPath(sub) {
    return '/repos/' + encodeURIComponent(state.owner) + '/' + encodeURIComponent(state.repo) + sub;
  }

  async function getFile(filePath) {
    var encPath = filePath.split('/').map(encodeURIComponent).join('/');
    var data = await ghRequest(repoPath('/contents/' + encPath + '?ref=' + encodeURIComponent(state.branch)));
    state.shas[filePath] = data.sha;
    return { content: base64ToUtf8(data.content || ''), sha: data.sha };
  }

  async function getFileShaOrNull(filePath) {
    try {
      var encPath = filePath.split('/').map(encodeURIComponent).join('/');
      var data = await ghRequest(repoPath('/contents/' + encPath + '?ref=' + encodeURIComponent(state.branch)));
      state.shas[filePath] = data.sha;
      return data.sha;
    } catch (e) {
      if (e.status === 404) return null;
      throw e;
    }
  }

  async function putBase64(filePath, b64Content, message) {
    var encPath = filePath.split('/').map(encodeURIComponent).join('/');
    var sha = state.shas[filePath];
    if (!sha) sha = await getFileShaOrNull(filePath);
    var body = {
      message: message || ('Update ' + filePath + ' via AMDD Admin'),
      content: b64Content,
      branch: state.branch
    };
    if (sha) body.sha = sha;

    try {
      var res = await ghRequest(repoPath('/contents/' + encPath), {
        method: 'PUT',
        headers: ghHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify(body)
      });
      if (res && res.content && res.content.sha) state.shas[filePath] = res.content.sha;
      scheduleDeployPoll();
      return res;
    } catch (e) {
      if (e.status === 409) {
        body.sha = await getFileShaOrNull(filePath);
        var retry = await ghRequest(repoPath('/contents/' + encPath), {
          method: 'PUT',
          headers: ghHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify(body)
        });
        if (retry && retry.content && retry.content.sha) state.shas[filePath] = retry.content.sha;
        scheduleDeployPoll();
        return retry;
      }
      throw e;
    }
  }

  async function saveText(filePath, text, message) {
    return putBase64(filePath, utf8ToBase64(text), message);
  }

  async function deleteFile(filePath, message) {
    var sha = state.shas[filePath] || await getFileShaOrNull(filePath);
    if (!sha) return;
    var encPath = filePath.split('/').map(encodeURIComponent).join('/');
    await ghRequest(repoPath('/contents/' + encPath), {
      method: 'DELETE',
      headers: ghHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({
        message: message || ('Delete ' + filePath + ' via AMDD Admin'),
        sha: sha,
        branch: state.branch
      })
    });
    delete state.shas[filePath];
    scheduleDeployPoll();
  }

  async function getYaml(filePath, fallback, force) {
    if (!force && state.cache[filePath] !== undefined) {
      return structuredClone(state.cache[filePath]);
    }
    if (typeof window.jsyaml === 'undefined') {
      throw new Error('YAML parser library failed to load. Check internet connection.');
    }
    try {
      var f = await getFile(filePath);
      var parsed = window.jsyaml.load(f.content);
      var val = parsed == null ? (fallback || {}) : parsed;
      state.cache[filePath] = val;
      return structuredClone(val);
    } catch (e) {
      if (e.status === 404 && fallback !== undefined) {
        state.cache[filePath] = fallback;
        return structuredClone(fallback);
      }
      throw e;
    }
  }

  async function saveYaml(filePath, data, message) {
    if (typeof window.jsyaml === 'undefined') {
      throw new Error('YAML parser library failed to load.');
    }
    var yamlText = window.jsyaml.dump(data, { lineWidth: -1, noRefs: true, quotingType: '"' });
    await saveText(filePath, yamlText, message);
    state.cache[filePath] = structuredClone(data);
  }

  async function getTree(prefix) {
    var data = await ghRequest(repoPath('/git/trees/' + encodeURIComponent(state.branch) + '?recursive=1'));
    var items = (data && data.tree) || [];
    if (!prefix) return items;
    return items.filter(function (it) { return it.type === 'blob' && it.path.indexOf(prefix) === 0; });
  }

  function compressImage(file, maxWidth, quality) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onerror = function () { reject(new Error('Failed to read image file')); };
      reader.onload = function () {
        var img = new Image();
        img.onerror = function () { reject(new Error('Invalid image file')); };
        img.onload = function () {
          var w = img.width;
          var h = img.height;
          var mw = maxWidth || 1200;
          if (w > mw) {
            h = Math.round(h * (mw / w));
            w = mw;
          }
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext('2d');
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          canvas.toBlob(function (blob) {
            if (!blob) return reject(new Error('Image compression failed'));
            blob.arrayBuffer().then(resolve).catch(reject);
          }, 'image/jpeg', quality || 0.82);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function uploadBinary(repoFilePath, file, opts) {
    var o = opts || {};
    var isCompressibleImg = o.compressImage !== false &&
      /^image\/(jpeg|jpg|png|webp)$/i.test(file.type || '');
    var buf;
    if (isCompressibleImg) {
      buf = await compressImage(file, o.maxWidth || 1200, o.quality || 0.82);
    } else {
      buf = await file.arrayBuffer();
    }
    var b64 = arrayBufferToBase64(buf);
    await putBase64(repoFilePath, b64, o.message || ('Upload ' + repoFilePath + ' via AMDD Admin'));
    return '/' + repoFilePath.replace(/^static\//, '');
  }

  async function triggerWorkflow(workflowFile) {
    await ghRequest(repoPath('/actions/workflows/' + encodeURIComponent(workflowFile) + '/dispatches'), {
      method: 'POST',
      headers: ghHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ ref: state.branch })
    });
    scheduleDeployPoll();
  }

  /* Markdown Frontmatter helpers */
  function parseMarkdown(raw) {
    var m = String(raw || '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) return { fm: {}, body: String(raw || '') };
    var fm = window.jsyaml.load(m[1]) || {};
    return { fm: fm, body: m[2].trim() };
  }

  function stringifyMarkdown(fm, body) {
    var head = window.jsyaml.dump(fm, { lineWidth: -1, noRefs: true, quotingType: '"' }).trim();
    return '---\n' + head + '\n---\n\n' + String(body || '').trim() + '\n';
  }

  /* DOI Auto-Fetch (Crossref + OpenAlex + arXiv) */
  function cleanAbstract(txt) {
    return String(txt || '')
      .replace(/<jats:title[^>]*>[\s\S]*?<\/jats:title>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/^abstract\s*[:.\-–—]?\s*/i, '')
      .trim();
  }

  async function fetchDoiMetadata(rawDoi) {
    var doi = String(rawDoi || '').trim()
      .replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
      .replace(/^doi:\s*/i, '');
    if (!doi) throw new Error('Please enter a valid DOI.');

    var res = await fetch('https://api.crossref.org/works/' + encodeURIComponent(doi));
    if (!res.ok) throw new Error('DOI not found in Crossref.');
    var msg = (await res.json()).message || {};

    var title = Array.isArray(msg.title) ? (msg.title[0] || '') : (msg.title || '');
    var venue = Array.isArray(msg['container-title']) ? (msg['container-title'][0] || '') : '';
    var authors = (msg.author || []).map(function (a) {
      var full = [a.given || '', a.family || ''].join(' ').trim();
      if (/mansour\s+kanani|m\.?\s*kanani/i.test(full)) return 'me';
      return full;
    }).filter(Boolean);

    var parts = (msg.published && msg.published['date-parts'] && msg.published['date-parts'][0]) ||
                (msg.issued && msg.issued['date-parts'] && msg.issued['date-parts'][0]) || [new Date().getFullYear(), 1, 1];
    var y = String(parts[0] || new Date().getFullYear());
    var mo = String(parts[1] || 1).padStart(2, '0');
    var da = String(parts[2] || 1).padStart(2, '0');
    var dateStr = y + '-' + mo + '-' + da;

    var abstractText = cleanAbstract(msg.abstract || '');
    if (abstractText.length < 40) {
      try {
        var oaRes = await fetch('https://api.openalex.org/works/https://doi.org/' + encodeURIComponent(doi));
        if (oaRes.ok) {
          var oa = await oaRes.json();
          var inv = oa.abstract_inverted_index;
          if (inv && typeof inv === 'object') {
            var words = [];
            Object.keys(inv).forEach(function (w) {
              inv[w].forEach(function (pos) { words[pos] = w; });
            });
            abstractText = cleanAbstract(words.filter(Boolean).join(' '));
          }
        }
      } catch (e) {}
    }

    var firstFam = (msg.author && msg.author[0] && msg.author[0].family) ? msg.author[0].family : 'author';
    var citeKey = slugify(y + '-' + firstFam + '-' + title.split(/\s+/).slice(0, 3).join('-')).replace(/-/g, '_');
    var bibAuthors = (msg.author || []).map(function (a) {
      return [a.family || '', a.given || ''].filter(Boolean).join(', ');
    }).join(' and ');
    var bibtex = '@article{' + citeKey + ',\n' +
      '  title = {' + title + '},\n' +
      '  author = {' + bibAuthors + '},\n' +
      '  journal = {' + venue + '},\n' +
      '  year = {' + y + '},\n' +
      '  doi = {' + doi + '}\n' +
      '}\n';

    return {
      title: title,
      authors: authors,
      venue: venue,
      date: dateStr,
      year: y,
      doi: doi,
      abstract: abstractText,
      bibtex: bibtex,
      slug: slugify(y + '-' + firstFam + '-' + title.split(/\s+/).slice(0, 5).join('-'))
    };
  }

  /* Deployment Status Monitor */
  var pollTimer = null;
  async function refreshDeployStatus() {
    var pill = document.getElementById('deploy-pill');
    var txt = document.getElementById('deploy-text');
    if (!pill || !txt || !state.token) return;
    try {
      var data = await ghRequest(repoPath('/actions/workflows/hugo.yml/runs?per_page=1'));
      var run = data && data.workflow_runs && data.workflow_runs[0];
      pill.classList.remove('ok', 'busy', 'fail');
      if (!run) {
        txt.textContent = 'No deploys yet';
        return;
      }
      if (run.status === 'completed') {
        if (run.conclusion === 'success') {
          pill.classList.add('ok');
          txt.textContent = 'Site Live ✓';
        } else {
          pill.classList.add('fail');
          txt.textContent = 'Build Failed';
        }
      } else {
        pill.classList.add('busy');
        txt.textContent = 'Publishing changes...';
        clearTimeout(pollTimer);
        pollTimer = setTimeout(refreshDeployStatus, 10000);
      }
    } catch (e) {
      txt.textContent = 'Status unavailable';
    }
  }

  function scheduleDeployPoll() {
    clearTimeout(pollTimer);
    var pill = document.getElementById('deploy-pill');
    var txt = document.getElementById('deploy-text');
    if (pill && txt) {
      pill.classList.remove('ok', 'fail');
      pill.classList.add('busy');
      txt.textContent = 'Queued to publish...';
    }
    pollTimer = setTimeout(refreshDeployStatus, 5000);
  }

  /* Universal Modal */
  var currentSaveFn = null;
  function openModal(title, bodyHtml, onSave, saveLabel) {
    var bd = document.getElementById('modal-backdrop');
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    var saveBtn = document.getElementById('modal-save');
    saveBtn.textContent = saveLabel || 'Save & Publish';
    saveBtn.disabled = false;
    currentSaveFn = onSave;
    bd.hidden = false;
    return document.getElementById('modal-body');
  }

  function closeModal() {
    document.getElementById('modal-backdrop').hidden = true;
    document.getElementById('modal-body').innerHTML = '';
    currentSaveFn = null;
  }

  function bindUploadField(container, btnSelector, inputSelector, opts) {
    var btn = container.querySelector(btnSelector);
    var inp = container.querySelector(inputSelector);
    if (!btn || !inp) return;
    btn.addEventListener('click', function () {
      var picker = document.createElement('input');
      picker.type = 'file';
      picker.accept = (opts && opts.accept) || 'image/*';
      picker.onchange = async function () {
        var file = picker.files && picker.files[0];
        if (!file) return;
        var origText = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Uploading...';
        try {
          var targetPath;
          if (opts && typeof opts.getPath === 'function') {
            targetPath = opts.getPath(file);
          } else {
            var isPdf = /\.pdf$/i.test(file.name) || file.type === 'application/pdf';
            var ext = isPdf ? '.pdf' : (/\.gif$/i.test(file.name) ? '.gif' : '.jpg');
            var base = slugify(file.name.replace(/\.[^.]+$/, ''));
            var folder = (opts && opts.folder) || 'static/uploads';
            targetPath = folder + '/' + base + '-' + Date.now().toString().slice(-4) + ext;
          }
          var publicUrl = await uploadBinary(targetPath, file, opts);
          inp.value = (opts && opts.addCacheBust) ? (publicUrl + '?v=' + Date.now().toString().slice(-4)) : publicUrl;
          toast('File uploaded successfully.', 'success');
        } catch (err) {
          toast('Upload failed: ' + err.message, 'error');
        } finally {
          btn.disabled = false;
          btn.textContent = origText;
        }
      };
      picker.click();
    });
  }

  /* Navigation */
  var SECTION_TITLES = {
    dashboard: 'Dashboard',
    members: 'Members & Categories',
    events: 'Events & News',
    research: 'Research Pillars, Projects & Open Positions',
    publications: 'Publications',
    theses: 'Student Theses (PhD / MSc / BSc)',
    lab: 'Solar Cells Laboratory',
    hpc: 'MHPC Computing Center',
    courses: 'Courses & Syllabi',
    settings: 'Contact Info & Key Site Files'
  };

  async function navigate(sectionName) {
    state.activeSection = sectionName;
    document.querySelectorAll('#sb-nav .sb-item').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-section') === sectionName);
    });
    document.getElementById('page-title').textContent = SECTION_TITLES[sectionName] || sectionName;
    document.getElementById('sidebar').classList.remove('is-open');

    var ws = document.getElementById('workspace');
    ws.innerHTML = '<div class="loading-box">Loading ' + esc(SECTION_TITLES[sectionName] || sectionName) + '...</div>';

    var renderer = sections[sectionName];
    if (!renderer) {
      ws.innerHTML = '<div class="empty-box">Section module is not loaded yet.</div>';
      return;
    }
    try {
      await renderer(ws);
    } catch (err) {
      ws.innerHTML = '<div class="alert-error">Failed to load section: ' + esc(err.message) + '</div>';
    }
  }

  function showApp() {
    document.getElementById('login-screen').hidden = true;
    document.getElementById('app-shell').hidden = false;
    document.getElementById('sb-repo-label').textContent = state.owner + '/' + state.repo + ' (' + state.branch + ')';
    refreshDeployStatus();
    navigate(state.activeSection || 'dashboard');
  }

  function showLogin() {
    document.getElementById('app-shell').hidden = true;
    document.getElementById('login-screen').hidden = false;
  }

  async function verifyAndEnter(owner, repo, branch, token, remember) {
    state.owner = owner.trim();
    state.repo = repo.trim();
    state.branch = branch.trim() || 'main';
    state.token = token.trim();
    state.cache = {};
    state.shas = {};

    var info = await ghRequest(repoPath(''));
    if (info.permissions && info.permissions.push === false) {
      throw new Error('This token has read-only access. It needs Contents: Read and Write permission.');
    }

    var payload = JSON.stringify({ owner: state.owner, repo: state.repo, branch: state.branch, token: state.token });
    if (remember) {
      localStorage.setItem(STORAGE_KEY, payload);
      sessionStorage.removeItem(STORAGE_KEY);
    } else {
      sessionStorage.setItem(STORAGE_KEY, payload);
      localStorage.removeItem(STORAGE_KEY);
    }
    showApp();
  }

  function boot() {
    document.getElementById('modal-close').onclick = closeModal;
    document.getElementById('modal-cancel').onclick = closeModal;
    document.getElementById('modal-backdrop').addEventListener('click', function (e) {
      if (e.target.id === 'modal-backdrop') closeModal();
    });
    document.getElementById('modal-save').addEventListener('click', async function () {
      if (!currentSaveFn) return;
      var btn = document.getElementById('modal-save');
      var orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Saving...';
      try {
        var shouldClose = await currentSaveFn(document.getElementById('modal-body'));
        if (shouldClose !== false) closeModal();
      } catch (err) {
        toast('Error: ' + err.message, 'error');
      } finally {
        btn.disabled = false;
        btn.textContent = orig;
      }
    });

    document.getElementById('btn-sb-open').onclick = function () {
      document.getElementById('sidebar').classList.add('is-open');
    };
    document.getElementById('btn-sb-close').onclick = function () {
      document.getElementById('sidebar').classList.remove('is-open');
    };
    document.getElementById('deploy-pill').onclick = refreshDeployStatus;
    document.getElementById('btn-logout').onclick = function () {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
      state.token = '';
      state.cache = {};
      showLogin();
    };

    document.querySelectorAll('#sb-nav .sb-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        navigate(btn.getAttribute('data-section'));
      });
    });

    document.getElementById('login-form').addEventListener('submit', async function (e) {
      e.preventDefault();
      var errEl = document.getElementById('login-error');
      var btn = document.getElementById('btn-login');
      errEl.hidden = true;
      btn.disabled = true;
      btn.textContent = 'Verifying access...';
      try {
        await verifyAndEnter(
          document.getElementById('inp-owner').value,
          document.getElementById('inp-repo').value,
          document.getElementById('inp-branch').value,
          document.getElementById('inp-token').value,
          document.getElementById('inp-remember').checked
        );
      } catch (err) {
        errEl.textContent = err.message;
        errEl.hidden = false;
      } finally {
        btn.disabled = false;
        btn.textContent = 'Sign In to Dashboard →';
      }
    });

    var saved = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        var auth = JSON.parse(saved);
        if (auth && auth.token) {
          state.owner = auth.owner || state.owner;
          state.repo = auth.repo || state.repo;
          state.branch = auth.branch || state.branch;
          state.token = auth.token;
          showApp();
          return;
        }
      } catch (e) {}
    }
    showLogin();
  }

  window.AMDDAdmin = {
    state: state,
    sections: sections,
    api: {
      getFile: getFile,
      saveText: saveText,
      deleteFile: deleteFile,
      getYaml: getYaml,
      saveYaml: saveYaml,
      getTree: getTree,
      uploadBinary: uploadBinary,
      triggerWorkflow: triggerWorkflow,
      refreshDeployStatus: refreshDeployStatus
    },
    md: {
      parse: parseMarkdown,
      stringify: stringifyMarkdown
    },
    doi: {
      fetchMetadata: fetchDoiMetadata
    },
    ui: {
      esc: esc,
      slugify: slugify,
      toast: toast,
      openModal: openModal,
      closeModal: closeModal,
      bindUploadField: bindUploadField,
      navigate: navigate
    }
  };

  document.addEventListener('DOMContentLoaded', boot);
})();