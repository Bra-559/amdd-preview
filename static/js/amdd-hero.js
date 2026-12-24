(function () {
  function initAmddHero() {
    var canvas = document.getElementById('amdd-hero-canvas');
    if (!canvas) return;
    var stage = canvas.parentElement;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 560, H = 460, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      var rect = stage.getBoundingClientRect();
      W = Math.max(300, rect.width || 560);
      H = Math.max(260, rect.height || 460);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(stage);
    } else {
      window.addEventListener('resize', resize);
    }

    // 1. Perovskite-inspired 3D Crystal Lattice (Advanced Materials core)
    var nodes = [];
    // 8 cube corners (A-site, Teal)
    var signs = [-1, 1];
    for (var xi = 0; xi < 2; xi++) {
      for (var yi = 0; yi < 2; yi++) {
        for (var zi = 0; zi < 2; zi++) {
          nodes.push({ x: signs[xi], y: signs[yi], z: signs[zi], kind: 'corner', r: 4.8 });
        }
      }
    }
    // 6 face centers (X-site octahedron, Warm Gold)
    var faces = [
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1]
    ];
    for (var fi = 0; fi < faces.length; fi++) {
      nodes.push({ x: faces[fi][0], y: faces[fi][1], z: faces[fi][2], kind: 'octa', r: 5.4 });
    }
    // 1 central B-site core atom (Bright Solar Yellow)
    var coreIdx = nodes.length;
    nodes.push({ x: 0, y: 0, z: 0, kind: 'core', r: 8.5 });

    // Crystal bonds
    var edges = [];
    // Cube edges (0..7)
    for (var i = 0; i < 8; i++) {
      for (var j = i + 1; j < 8; j++) {
        var d = Math.abs(nodes[i].x - nodes[j].x) + Math.abs(nodes[i].y - nodes[j].y) + Math.abs(nodes[i].z - nodes[j].z);
        if (d === 2) edges.push({ a: i, b: j, kind: 'cube' });
      }
    }
    // Octahedron edges (8..13)
    for (var a = 8; a < 14; a++) {
      for (var b = a + 1; b < 14; b++) {
        var dot = nodes[a].x * nodes[b].x + nodes[a].y * nodes[b].y + nodes[a].z * nodes[b].z;
        if (dot === 0) edges.push({ a: a, b: b, kind: 'octa' });
      }
    }
    // Core-to-octahedron bonds
    for (var c = 8; c < 14; c++) {
      edges.push({ a: coreIdx, b: c, kind: 'core' });
    }

    // 2. Energy pulses gliding along 3D crystal bonds (Simulation)
    var bondPulses = [];
    for (var p = 0; p < 12; p++) {
      bondPulses.push({
        edgeIdx: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        speed: 0.006 + Math.random() * 0.008,
        color: p % 2 === 0 ? '#FFD500' : '#2DD4BF'
      });
    }

    // 3. Ambient AI Neural Constellation particles
    var aiNodes = [];
    for (var k = 0; k < 28; k++) {
      var ang = Math.random() * Math.PI * 2;
      var rad = 0.28 + Math.random() * 0.2;
      aiNodes.push({
        angle: ang,
        rad: rad,
        yFactor: 0.72 + Math.random() * 0.22,
        speed: (Math.random() > 0.5 ? 1 : -1) * (0.0014 + Math.random() * 0.0022),
        size: 1.8 + Math.random() * 1.9,
        phase: Math.random() * Math.PI * 2,
        color: k % 3 === 0 ? '#FFD500' : '#2DD4BF'
      });
    }

    // 4. Orbital quantum rings (Computational DFT)
    var orbits = [
      { rx: 1.55, ry: 0.58, tiltX: 0.55, tiltY: 0.25, tiltZ: 0.35, color: '#2DD4BF', speed: 0.018, phase: 0.2 },
      { rx: 1.65, ry: 0.52, tiltX: -0.48, tiltY: 0.55, tiltZ: -0.62, color: '#FFD500', speed: -0.015, phase: 2.3 },
      { rx: 1.42, ry: 0.65, tiltX: 1.05, tiltY: -0.35, tiltZ: 0.92, color: '#2A9D8F', speed: 0.013, phase: 4.1 }
    ];

    // 5. Data stream packets connecting the 4 corner pillars to the 3D crystal
    var streams = [
      { ax: 0.16, ay: 0.13, ctrlX: 0.32, ctrlY: 0.28, color: '#2DD4BF', dir: 1 },
      { ax: 0.84, ay: 0.13, ctrlX: 0.68, ctrlY: 0.28, color: '#FFD500', dir: -1 },
      { ax: 0.16, ay: 0.87, ctrlX: 0.32, ctrlY: 0.72, color: '#2DD4BF', dir: 1 },
      { ax: 0.84, ay: 0.87, ctrlX: 0.68, ctrlY: 0.72, color: '#FFD500', dir: -1 }
    ];

    // Mouse parallax state
    var mx = 0, my = 0, tmx = 0, tmy = 0;
    stage.addEventListener('mousemove', function (e) {
      var r = stage.getBoundingClientRect();
      tmx = ((e.clientX - r.left) / r.width - 0.5) * 0.9;
      tmy = ((e.clientY - r.top) / r.height - 0.5) * 0.9;
    });
    stage.addEventListener('mouseleave', function () {
      tmx = 0;
      tmy = 0;
    });

    function rotate3D(x, y, z, ax, ay, az) {
      // Y rotation
      var cy = Math.cos(ay), sy = Math.sin(ay);
      var x1 = x * cy - z * sy;
      var z1 = x * sy + z * cy;
      // X rotation
      var cx = Math.cos(ax), sx = Math.sin(ax);
      var y2 = y * cx - z1 * sx;
      var z2 = y * sx + z1 * cx;
      // Z rotation
      var cz = Math.cos(az), sz = Math.sin(az);
      var x3 = x1 * cz - y2 * sz;
      var y3 = x1 * sz + y2 * cz;
      return { x: x3, y: y3, z: z2 };
    }

    function project(p, cx, cy, scale) {
      var persp = 3.8 / (3.8 - p.z * 0.58);
      return {
        x: cx + p.x * scale * persp,
        y: cy + p.y * scale * persp,
        z: p.z,
        s: persp
      };
    }

    function quadPoint(p0, p1, p2, t) {
      var mt = 1 - t;
      return {
        x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
        y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y
      };
    }

    var time = 0;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw() {
      ctx.clearRect(0, 0, W, H);
      var cx = W * 0.5;
      var cy = H * 0.5;
      var scale = Math.min(W, H) * 0.215;

      mx += (tmx - mx) * 0.05;
      my += (tmy - my) * 0.05;

      // Ambient central halo
      var glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, scale * 2.1);
      glow.addColorStop(0, 'rgba(255, 213, 0, 0.20)');
      glow.addColorStop(0.45, 'rgba(42, 157, 143, 0.12)');
      glow.addColorStop(1, 'rgba(20, 33, 61, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 2.1, 0, Math.PI * 2);
      ctx.fill();

      // Subtle animated Experimental/Quantum Spectral Wave in background
      for (var wv = 0; wv < 2; wv++) {
        ctx.beginPath();
        var waveY = cy + scale * (wv === 0 ? 1.25 : 1.38);
        for (var sx = W * 0.08; sx <= W * 0.92; sx += 4) {
          var norm = (sx - W * 0.08) / (W * 0.84);
          var env = Math.sin(norm * Math.PI);
          var amp = (wv === 0 ? 14 : 9) * env;
          var freq = wv === 0 ? 11 : 17;
          var yVal = waveY + Math.sin(norm * freq - time * (wv === 0 ? 2.1 : -1.6)) * amp
            + Math.cos(norm * 5 + time * 1.1) * (amp * 0.35);
          if (sx === W * 0.08) ctx.moveTo(sx, yVal);
          else ctx.lineTo(sx, yVal);
        }
        ctx.strokeStyle = wv === 0 ? 'rgba(45, 212, 191, 0.22)' : 'rgba(255, 213, 0, 0.16)';
        ctx.lineWidth = wv === 0 ? 1.4 : 1.1;
        ctx.stroke();
      }

      // AI Neural Constellation particles & dynamic proximity edges
      var aiCoords = [];
      for (var k = 0; k < aiNodes.length; k++) {
        var an = aiNodes[k];
        an.angle += an.speed;
        var px = cx + Math.cos(an.angle) * W * an.rad;
        var py = cy + Math.sin(an.angle) * H * an.rad * an.yFactor;
        aiCoords.push({ x: px, y: py, node: an });
      }
      for (var m = 0; m < aiCoords.length; m++) {
        for (var n = m + 1; n < aiCoords.length; n++) {
          var dx = aiCoords[m].x - aiCoords[n].x;
          var dy = aiCoords[m].y - aiCoords[n].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 82) {
            ctx.beginPath();
            ctx.moveTo(aiCoords[m].x, aiCoords[m].y);
            ctx.lineTo(aiCoords[n].x, aiCoords[n].y);
            ctx.strokeStyle = 'rgba(45, 212, 191, ' + ((1 - dist / 82) * 0.18).toFixed(3) + ')';
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }
      for (var q = 0; q < aiCoords.length; q++) {
        var ac = aiCoords[q];
        var alpha = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(time * 2.2 + ac.node.phase));
        ctx.beginPath();
        ctx.arc(ac.x, ac.y, ac.node.size, 0, Math.PI * 2);
        ctx.fillStyle = ac.node.color === '#FFD500'
          ? 'rgba(255, 213, 0, ' + alpha.toFixed(2) + ')'
          : 'rgba(45, 212, 191, ' + alpha.toFixed(2) + ')';
        ctx.fill();
      }

      // Data streams connecting the 4 pillars to center crystal
      for (var s = 0; s < streams.length; s++) {
        var st = streams[s];
        var p0 = { x: W * st.ax, y: H * st.ay };
        var p1 = { x: W * st.ctrlX, y: H * st.ctrlY };
        var p2 = { x: cx, y: cy };

        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.quadraticCurveTo(p1.x, p1.y, p2.x, p2.y);
        ctx.strokeStyle = st.color === '#FFD500' ? 'rgba(255, 213, 0, 0.16)' : 'rgba(45, 212, 191, 0.18)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // 2 moving glowing packets per stream
        for (var pk = 0; pk < 2; pk++) {
          var rawT = (time * 0.34 + pk * 0.5 + s * 0.19) % 1;
          var ptT = st.dir === 1 ? rawT : 1 - rawT;
          var pt = quadPoint(p0, p1, p2, ptT);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.7, 0, Math.PI * 2);
          ctx.fillStyle = st.color;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = st.color === '#FFD500' ? 'rgba(255, 213, 0, 0.24)' : 'rgba(45, 212, 191, 0.24)';
          ctx.fill();
        }
      }

      // 3D Orbital Quantum Rings & orbiting electrons
      var rotAx = 0.42 + Math.sin(time * 0.45) * 0.18 + my;
      var rotAy = time * 0.38 + mx;
      var rotAz = 0.16 * Math.cos(time * 0.32);

      for (var oi = 0; oi < orbits.length; oi++) {
        var orb = orbits[oi];
        ctx.beginPath();
        var steps = 64;
        for (var stp = 0; stp <= steps; stp++) {
          var th = (stp / steps) * Math.PI * 2;
          var ox = Math.cos(th) * orb.rx;
          var oy = Math.sin(th) * orb.ry;
          var r1 = rotate3D(ox, oy, 0, orb.tiltX, orb.tiltY, orb.tiltZ);
          var r2 = rotate3D(r1.x, r1.y, r1.z, rotAx * 0.35, rotAy * 0.35, 0);
          var pr = project(r2, cx, cy, scale);
          if (stp === 0) ctx.moveTo(pr.x, pr.y);
          else ctx.lineTo(pr.x, pr.y);
        }
        ctx.strokeStyle = orb.color === '#FFD500' ? 'rgba(255, 213, 0, 0.22)' : 'rgba(45, 212, 191, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Orbiting glowing electron with trail
        var eAngle = time * orb.speed * 55 + orb.phase;
        for (var tr = 6; tr >= 0; tr--) {
          var ta = eAngle - tr * 0.12 * (orb.speed > 0 ? 1 : -1);
          var ex = Math.cos(ta) * orb.rx;
          var ey = Math.sin(ta) * orb.ry;
          var er1 = rotate3D(ex, ey, 0, orb.tiltX, orb.tiltY, orb.tiltZ);
          var er2 = rotate3D(er1.x, er1.y, er1.z, rotAx * 0.35, rotAy * 0.35, 0);
          var epr = project(er2, cx, cy, scale);
          var tAlpha = (1 - tr / 7) * 0.85;
          ctx.beginPath();
          ctx.arc(epr.x, epr.y, (tr === 0 ? 3.5 : 2.3 * (1 - tr / 8)) * epr.s, 0, Math.PI * 2);
          ctx.fillStyle = orb.color === '#FFD500'
            ? 'rgba(255, 213, 0, ' + tAlpha.toFixed(2) + ')'
            : 'rgba(45, 212, 191, ' + tAlpha.toFixed(2) + ')';
          ctx.fill();
        }
      }

      // Project 3D Crystal Lattice vertices
      var proj = [];
      for (var vi = 0; vi < nodes.length; vi++) {
        var nd = nodes[vi];
        var breathe = 1 + 0.035 * Math.sin(time * 2.1 + vi * 0.4);
        var rp = rotate3D(nd.x * breathe, nd.y * breathe, nd.z * breathe, rotAx, rotAy, rotAz);
        var pp = project(rp, cx, cy, scale);
        proj.push({ x: pp.x, y: pp.y, z: pp.z, s: pp.s, kind: nd.kind, r: nd.r });
      }

      // Draw translucent inner octahedron faces (gives real 3D crystalline depth)
      var octaFaces = [
        [8, 10, 12], [8, 10, 13], [8, 11, 12], [8, 11, 13],
        [9, 10, 12], [9, 10, 13], [9, 11, 12], [9, 11, 13]
      ];
      for (var ofi = 0; ofi < octaFaces.length; ofi++) {
        var f = octaFaces[ofi];
        var fz = (proj[f[0]].z + proj[f[1]].z + proj[f[2]].z) / 3;
        ctx.beginPath();
        ctx.moveTo(proj[f[0]].x, proj[f[0]].y);
        ctx.lineTo(proj[f[1]].x, proj[f[1]].y);
        ctx.lineTo(proj[f[2]].x, proj[f[2]].y);
        ctx.closePath();
        var fAlpha = 0.04 + Math.max(0, (fz + 1) * 0.045);
        ctx.fillStyle = ofi % 2 === 0
          ? 'rgba(45, 212, 191, ' + fAlpha.toFixed(3) + ')'
          : 'rgba(255, 213, 0, ' + (fAlpha * 0.85).toFixed(3) + ')';
        ctx.fill();
      }

      // Draw Crystal Bonds
      for (var ei = 0; ei < edges.length; ei++) {
        var ed = edges[ei];
        var pa = proj[ed.a], pb = proj[ed.b];
        var avgZ = (pa.z + pb.z) * 0.5;
        var depthAlpha = Math.max(0.14, Math.min(0.85, 0.45 + avgZ * 0.25));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        if (ed.kind === 'cube') {
          ctx.strokeStyle = 'rgba(148, 163, 184, ' + (depthAlpha * 0.55).toFixed(2) + ')';
          ctx.lineWidth = 1.05;
        } else if (ed.kind === 'octa') {
          ctx.strokeStyle = 'rgba(45, 212, 191, ' + (depthAlpha * 0.85).toFixed(2) + ')';
          ctx.lineWidth = 1.35;
        } else {
          ctx.strokeStyle = 'rgba(255, 213, 0, ' + (depthAlpha * 0.85).toFixed(2) + ')';
          ctx.lineWidth = 1.5;
        }
        ctx.stroke();
      }

      // Draw bond energy pulses
      for (var bp = 0; bp < bondPulses.length; bp++) {
        var pl = bondPulses[bp];
        pl.t += pl.speed;
        if (pl.t >= 1) {
          pl.t = 0;
          pl.edgeIdx = Math.floor(Math.random() * edges.length);
        }
        var ped = edges[pl.edgeIdx];
        var aPt = proj[ped.a], bPt = proj[ped.b];
        var px2 = aPt.x + (bPt.x - aPt.x) * pl.t;
        var py2 = aPt.y + (bPt.y - aPt.y) * pl.t;
        ctx.beginPath();
        ctx.arc(px2, py2, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = pl.color;
        ctx.fill();
      }

      // Z-sort atoms so front atoms cleanly overlap back atoms
      var sorted = proj.slice().sort(function (u, v) { return u.z - v.z; });
      for (var si = 0; si < sorted.length; si++) {
        var atom = sorted[si];
        var ar = atom.r * atom.s;
        if (atom.kind === 'core') {
          var cg = ctx.createRadialGradient(atom.x, atom.y, 1, atom.x, atom.y, ar * 3.1);
          cg.addColorStop(0, 'rgba(255, 250, 210, 1)');
          cg.addColorStop(0.32, 'rgba(255, 213, 0, 0.88)');
          cg.addColorStop(0.7, 'rgba(252, 163, 17, 0.22)');
          cg.addColorStop(1, 'rgba(252, 163, 17, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(atom.x, atom.y, ar * 3.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          var isGold = atom.kind === 'octa';
          // Outer soft halo
          ctx.beginPath();
          ctx.arc(atom.x, atom.y, ar * 1.9, 0, Math.PI * 2);
          ctx.fillStyle = isGold ? 'rgba(255, 213, 0, 0.18)' : 'rgba(45, 212, 191, 0.18)';
          ctx.fill();
          // Shaded 3D sphere
          var sg = ctx.createRadialGradient(atom.x - ar * 0.3, atom.y - ar * 0.3, ar * 0.15, atom.x, atom.y, ar);
          if (isGold) {
            sg.addColorStop(0, '#FFF6BF');
            sg.addColorStop(0.55, '#FFD500');
            sg.addColorStop(1, '#D97706');
          } else {
            sg.addColorStop(0, '#CCFBF1');
            sg.addColorStop(0.55, '#2DD4BF');
            sg.addColorStop(1, '#0F766E');
          }
          ctx.beginPath();
          ctx.arc(atom.x, atom.y, ar, 0, Math.PI * 2);
          ctx.fillStyle = sg;
          ctx.fill();
        }
      }

      if (!reduced) {
        time += 0.016;
        requestAnimationFrame(draw);
      }
    }

    draw();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAmddHero);
  } else {
    initAmddHero();
  }
})();