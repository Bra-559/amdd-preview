---
title: ''
summary: ''
date: 2026-10-04
type: landing

sections:
  - block: markdown
    id: hero
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        html{scroll-behavior:smooth}
        .amdd-hero{width:100vw;margin-left:calc(50% - 50vw);background:radial-gradient(circle at 78% 48%,rgba(42,157,143,0.14) 0%,rgba(20,33,61,0) 48%),radial-gradient(circle at 84% 24%,rgba(255,213,0,0.08) 0%,rgba(20,33,61,0) 40%),#14213D;padding:3.5rem clamp(1.5rem,3vw,3.5rem);box-sizing:border-box;text-align:left;overflow:hidden}
        .amdd-hero-in{max-width:1520px;margin:0 auto;min-height:66vh;display:grid;grid-template-columns:1fr 1fr;gap:clamp(3.5rem,6vw,7.5rem);align-items:center}
        .amdd-hero-copy{display:flex;flex-direction:column;justify-content:center;gap:2.1rem}
        .amdd-eyebrow-dark{display:inline-block;font-size:.73rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#CBD5E1;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);padding:.32rem .78rem;border-radius:999px;margin:0 0 1.2rem}
        .amdd-h1{font-size:clamp(1.85rem,3vw,2.65rem);line-height:1.15;font-weight:700;color:#FFFFFF;letter-spacing:-.02em;max-width:620px;margin:0 0 1.1rem}
        .amdd-lead{font-size:1.02rem;line-height:1.68;color:#CBD5E1;max-width:580px;margin:0 0 1.8rem}
        .amdd-actions{display:flex;flex-wrap:wrap;gap:.85rem;align-items:center}
        .amdd-btn-primary{display:inline-flex;align-items:center;gap:.4rem;padding:.72rem 1.45rem;border-radius:6px;background:#FFFFFF;color:#14213D !important;font-weight:600;font-size:.92rem;text-decoration:none !important;transition:background .2s ease,transform .2s ease}
        .amdd-btn-primary:hover{background:#F1F5F9;transform:translateY(-1px)}
        .amdd-leader{display:flex;gap:1rem;align-items:center;max-width:580px;padding-top:1.55rem;border-top:1px solid rgba(255,255,255,0.13)}
        .amdd-leader img{width:62px;height:62px;flex:none;border-radius:50%;object-fit:cover;border:1.5px solid rgba(255,255,255,0.4);margin:0}
        .amdd-leader-role{font-size:.7rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#94A3B8}
        .amdd-leader-name{font-size:1.06rem;font-weight:600;color:#FFFFFF;margin:.1rem 0}
        .amdd-leader-meta{font-size:.87rem;color:#CBD5E1}
        .amdd-leader-meta a{color:#FFFFFF !important;text-decoration:underline;text-underline-offset:3px;white-space:nowrap}
        .amdd-viz-stage{position:relative;width:100%;max-width:600px;aspect-ratio:16/13;margin:0 0 0 auto;user-select:none}
        .amdd-viz-stage canvas{width:100%;height:100%;display:block}
        .amdd-pill{position:absolute;padding:.48rem .78rem;border-radius:8px;background:rgba(13,22,42,0.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.15);pointer-events:none}
        .amdd-pill-t{display:flex;align-items:center;gap:.45rem;font-size:.7rem;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:#FFFFFF;line-height:1.2}
        .amdd-pill-s{font-size:.66rem;color:#94A3B8;margin-top:.16rem;padding-left:.8rem;line-height:1.2}
        .amdd-dot{width:6px;height:6px;border-radius:50%;flex:none}
        .amdd-dot.teal{background:#2DD4BF;box-shadow:0 0 8px #2DD4BF}
        .amdd-dot.gold{background:#FFD500;box-shadow:0 0 8px #FFD500}
        .amdd-p-tl{top:4%;left:2%}
        .amdd-p-tr{top:4%;right:2%}
        .amdd-p-bl{bottom:5%;left:2%}
        .amdd-p-br{bottom:5%;right:2%}
        @media(max-width:980px){.amdd-hero-in{grid-template-columns:1fr;gap:2.2rem}.amdd-viz-stage{max-width:520px;margin:0 auto}}
        @media(max-width:540px){.amdd-pill{padding:.38rem .58rem}.amdd-pill-s{display:none}}
        .amdd-wrap{width:min(1220px,92vw);margin-left:calc(50% - min(1220px,92vw)/2);text-align:left}
        .amdd-sec-head{margin-bottom:2rem}
        .amdd-eyebrow{font-size:.74rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#526075;margin:0 0 .45rem}
        .amdd-h2{font-size:clamp(1.45rem,2.2vw,1.95rem);font-weight:700;color:#14213D;letter-spacing:-.015em;line-height:1.25;margin:0}
        .amdd-grid{display:grid;gap:0;grid-template-columns:repeat(4,1fr);border:1px solid #E5E5E5;border-radius:8px;overflow:hidden;background:#FFFFFF}
        .amdd-grid.two{grid-template-columns:repeat(2,1fr);gap:1.5rem;border:none;border-radius:0;background:transparent;overflow:visible}
        @media(max-width:960px){.amdd-grid{grid-template-columns:1fr 1fr}.amdd-grid.two{grid-template-columns:1fr 1fr}}
        @media(max-width:600px){.amdd-grid,.amdd-grid.two{grid-template-columns:1fr}}
        .amdd-cell{background:#FFFFFF;border-right:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5;display:flex;flex-direction:column;transition:background .2s ease}
        .amdd-cell:nth-child(4n){border-right:none}
        .amdd-cell:hover{background:#F8FAFC}
        .amdd-card{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;overflow:hidden;display:flex;flex-direction:column;transition:border-color .2s ease,box-shadow .2s ease}
        .amdd-card:hover{border-color:#14213D;box-shadow:0 8px 24px rgba(20,33,61,0.06)}
        .amdd-img{position:relative;aspect-ratio:16/10;background:#F6F7F9;border-bottom:1px solid #E5E5E5;display:flex;align-items:center;justify-content:center;color:#64748B;font-size:.78rem;font-weight:500;overflow:hidden}
        .amdd-img.wide{aspect-ratio:21/9}
        .amdd-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;margin:0;transition:transform .35s ease}
        .amdd-cell:hover .amdd-img img,.amdd-card:hover .amdd-img img{transform:scale(1.03)}
        .amdd-body{padding:1.35rem 1.4rem 1.5rem;display:flex;flex-direction:column;flex:1}
        .amdd-num{font-size:1.55rem;font-weight:700;color:#14213D;line-height:1;letter-spacing:-.02em;margin-bottom:.65rem}
        .amdd-title{font-size:1.08rem;font-weight:700;color:#14213D;line-height:1.35;margin:0 0 .5rem}
        .amdd-title a{color:#14213D !important;text-decoration:none !important}
        .amdd-desc{font-size:.9rem;color:#526075;line-height:1.6;margin:0;flex:1}
        .amdd-link{display:inline-flex;align-items:center;gap:.35rem;margin-top:1.1rem;font-size:.86rem;font-weight:600;color:#14213D !important;text-decoration:none !important}
        .amdd-link:hover{text-decoration:underline !important;text-underline-offset:3px}
        .amdd-infra{width:100vw;margin-left:calc(50% - 50vw);background:#F6F7F9;border-top:1px solid #E5E5E5;border-bottom:1px solid #E5E5E5;padding:3.5rem 0}
        .amdd-infra-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:2rem;align-items:stretch}
        @media(max-width:860px){.amdd-infra-grid{grid-template-columns:1fr}}
        .amdd-panel{background:#FFFFFF;border:1px solid #E5E5E5;border-radius:8px;padding:1.75rem 2rem;display:flex;flex-direction:column;justify-content:space-between}
        .amdd-panel.accent{border-left:3px solid #14213D}
        .amdd-chips{display:flex;flex-wrap:wrap;gap:.45rem;margin:1.15rem 0 1.25rem}
        .amdd-chip{font-size:.76rem;font-weight:500;color:#1E293B;background:#F6F7F9;border:1px solid #E5E5E5;padding:.26rem .62rem;border-radius:4px}
        </style>
        <div class="amdd-hero">
        <div class="amdd-hero-in">
        <div class="amdd-hero-copy">
        <div>
        <div class="amdd-eyebrow-dark">Department of Materials Science &amp; Engineering · Shiraz University</div>
        <h1 class="amdd-h1">Investigating, designing and discovering next-generation advanced materials through computation, experiments and AI.</h1>
        <p class="amdd-lead">We unite first-principles quantum theory, multiscale atomistic simulation, laboratory fabrication, and data-driven scientific AI to accelerate materials discovery. Lighting up the scientific pathway.</p>
        <div class="amdd-actions">
        <a href="#vision" class="amdd-btn-primary">Our Vision ↓</a>
        </div>
        </div>
        <div class="amdd-leader">
        <img src="uploads/profile.jpg" alt="Dr. Mansour Kanani">
        <div>
        <div class="amdd-leader-role">Group Leader</div>
        <div class="amdd-leader-name">Dr. Mansour Kanani</div>
        <div class="amdd-leader-meta">Assistant Professor, Materials Physics &amp; Advanced Simulations · <a href="members/kanani/">Profile →</a></div>
        </div>
        </div>
        </div>
        <div class="amdd-viz-stage" aria-label="Interactive 3D visualization of Advanced Materials Discovery: Computational, Simulation, Experimental, and Scientific AI">
        <canvas id="amdd-hero-canvas"></canvas>
        <div class="amdd-pill amdd-p-tl"><div class="amdd-pill-t"><span class="amdd-dot teal"></span>Multiscale Computational</div><div class="amdd-pill-s">DFT / COMSOL / SCAPS-1D · Quantum Theory</div></div>
        <div class="amdd-pill amdd-p-tr"><div class="amdd-pill-t"><span class="amdd-dot gold"></span>Simulation</div><div class="amdd-pill-s">MD &amp; MC · Multiscale Modeling</div></div>
        <div class="amdd-pill amdd-p-bl"><div class="amdd-pill-t"><span class="amdd-dot teal"></span>Experimental</div><div class="amdd-pill-s">Synthesis · Characterization</div></div>
        <div class="amdd-pill amdd-p-br"><div class="amdd-pill-t"><span class="amdd-dot gold"></span>Scientific AI</div><div class="amdd-pill-s">ML / DL / LLM · Data Discovery</div></div>
        </div>
        </div>
        </div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
      background:
        color: '#14213D'
        text_color_light: true

  - block: markdown
    id: vision
    content:
      title: ''
      subtitle: ''
      text: |-
        <style>
        .amdd-vision-img{background:#14213D !important}
        .amdd-vision-img img{object-fit:contain !important}
        .amdd-vision-body{padding:1.25rem 1.35rem 1.45rem !important}
        .amdd-vision-desc{font-size:1rem !important;font-weight:500 !important;color:#1E293B !important;line-height:1.65 !important;margin:0}
        </style>
        <div class="amdd-wrap">
        <div class="amdd-sec-head">
        <div class="amdd-eyebrow">Research Methodology</div>
        <h2 class="amdd-h2">Four connected stages from atomistic theory to working devices</h2>
        </div>
        <div class="amdd-grid">
        <div class="amdd-cell">
        <div class="amdd-img amdd-vision-img"><img src="uploads/vision-fabricate.gif" alt="01 Fabricate"></div>
        <div class="amdd-body amdd-vision-body"><p class="amdd-vision-desc">Thin films and solar cells are fabricated in our own laboratory using PVD and sputtering.</p></div>
        </div>
        <div class="amdd-cell">
        <div class="amdd-img amdd-vision-img"><img src="uploads/vision-analyse.gif" alt="02 Analyse"></div>
        <div class="amdd-body amdd-vision-body"><p class="amdd-vision-desc">Optical and electrical measurements are compared with theory to identify performance bottlenecks.</p></div>
        </div>
        <div class="amdd-cell">
        <div class="amdd-img amdd-vision-img"><img src="uploads/vision-simulate.gif" alt="03 Simulate"></div>
        <div class="amdd-body amdd-vision-body"><p class="amdd-vision-desc">DFT, molecular dynamics and multiscale models predict crystal structure, interfaces and transport.</p></div>
        </div>
        <div class="amdd-cell">
        <div class="amdd-img amdd-vision-img"><img src="uploads/vision-data.gif" alt="04 Learn from Data"></div>
        <div class="amdd-body amdd-vision-body"><p class="amdd-vision-desc">Machine-learning potentials and screening workflows accelerate discovery across the full cycle.</p></div>
        </div>
        </div>
        </div>
    design:
      columns: '1'

  - block: markdown
    id: research
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="amdd-wrap">
        <div class="amdd-sec-head">
        <div class="amdd-eyebrow">Research Pillars</div>
        <h2 class="amdd-h2">Four connected research lines in energy &amp; functional materials</h2>
        </div>
        <div class="amdd-grid two">
        <div class="amdd-card">
        <div class="amdd-img wide"><img src="uploads/research-computational.jpg?v=2" alt="Computational materials science" onerror="this.style.display='none'"></div>
        <div class="amdd-body">
        <div class="amdd-title"><a href="research/#computational">Computational Materials Science</a></div>
        <p class="amdd-desc">Electronic structure, defects, interfaces and atomistic dynamics of semiconductors and functional alloys.</p>
        <a href="research/#computational" class="amdd-link">Explore →</a>
        </div>
        </div>
        <div class="amdd-card">
        <div class="amdd-img wide"><img src="uploads/research-fabrication.jpg?v=2" alt="Fabrication and characterization" onerror="this.style.display='none'"></div>
        <div class="amdd-body">
        <div class="amdd-title"><a href="research/#fabrication">Fabrication &amp; Characterization</a></div>
        <p class="amdd-desc">Synthesis and experimental analysis of thin films, gas sensors and energy-storage electrode materials.</p>
        <a href="research/#fabrication" class="amdd-link">Explore →</a>
        </div>
        </div>
        <div class="amdd-card">
        <div class="amdd-img wide"><img src="uploads/research-data.jpg?v=2" alt="Data-driven methods" onerror="this.style.display='none'"></div>
        <div class="amdd-body">
        <div class="amdd-title"><a href="research/#data-driven">Data-Driven &amp; AI Methods</a></div>
        <p class="amdd-desc">Machine-learned interatomic potentials and high-throughput screening workflows complementing physics-based models.</p>
        <a href="research/#data-driven" class="amdd-link">Explore →</a>
        </div>
        </div>
        <div class="amdd-card">
        <div class="amdd-img wide"><img src="uploads/research-pv.jpg?v=2" alt="Photovoltaics and optoelectronics" onerror="this.style.display='none'"></div>
        <div class="amdd-body">
        <div class="amdd-title"><a href="research/#photovoltaics">Photovoltaics &amp; Optoelectronics</a></div>
        <p class="amdd-desc">Perovskite and tandem solar cells, from band-gap engineering and thermal management to full device simulation.</p>
        <a href="research/#photovoltaics" class="amdd-link">Explore →</a>
        </div>
        </div>
        </div>
        </div>
    design:
      columns: '1'

  - block: markdown
    id: lab
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="amdd-infra">
        <div class="amdd-wrap">
        <div class="amdd-sec-head">
        <div class="amdd-eyebrow">Infrastructure</div>
        <h2 class="amdd-h2">Solar Cells Laboratory &amp; High-Performance Computing</h2>
        </div>
        <div class="amdd-infra-grid">
        <div class="amdd-panel">
        <div>
        <div class="amdd-eyebrow">Experimental Facility</div>
        <div class="amdd-title" style="font-size:1.25rem;margin-bottom:.6rem">Fabrication &amp; Analysis of Solar Cells Laboratory</div>
        <p class="amdd-desc">Dedicated to thin-film deposition, photovoltaic device fabrication, and optical/electrical characterization tightly coupled with our simulation workflows.</p>
        <div class="amdd-chips">
        <span class="amdd-chip">PVD</span>
        <span class="amdd-chip">Magnetron Sputtering</span>
        <span class="amdd-chip">Photoluminescence (PL)</span>
        <span class="amdd-chip">Sun Simulator</span>
        <span class="amdd-chip">Hall-Effect</span>
        </div>
        </div>
        <a href="lab/" class="amdd-link">Explore Solar Cells Lab →</a>
        </div>
        <div class="amdd-panel accent">
        <div>
        <div class="amdd-eyebrow">Computing Cluster</div>
        <div class="amdd-title" style="font-size:1.25rem;margin-bottom:.6rem">Materials High-Performance Computing Center (MHPC)</div>
        <p class="amdd-desc">A Slurm-managed computing cluster running parallel atomistic and quantum-mechanical simulations, accessible to Shiraz University researchers.</p>
        <div class="amdd-chips">
        <span class="amdd-chip">3 Compute Nodes</span>
        <span class="amdd-chip">Slurm Queue</span>
        <span class="amdd-chip">Quantum ESPRESSO</span>
        <span class="amdd-chip">LAMMPS</span>
        <span class="amdd-chip">YAMBO</span>
        <span class="amdd-chip">COMSOL</span>
        </div>
        </div>
        <a href="hpc/" class="amdd-link">Explore MHPC Cluster →</a>
        </div>
        </div>
        </div>
        </div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']

  - block: markdown
    id: papers
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="amdd-pubs-root" data-mode="home"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']

  - block: markdown
    id: members
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="amdd-members-root" data-mode="home"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']

  - block: markdown
    id: news
    content:
      title: ''
      subtitle: ''
      text: |-
        <div class="amdd-events-root" data-mode="home"></div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---