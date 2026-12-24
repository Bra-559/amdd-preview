---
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
        .amdd-sub-hero{width:100vw;margin-left:calc(50% - 50vw);background:linear-gradient(90deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.52) 48%,rgba(20,33,61,0.08) 100%),url(/uploads/hpc-banner.jpg) right center/cover no-repeat #14213D;padding:4.2rem clamp(1.5rem,4vw,3.5rem) 3.8rem;box-sizing:border-box;text-align:left;color:#FFFFFF}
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
        @media(max-width:768px){.amdd-sub-hero{background:linear-gradient(180deg,rgba(20,33,61,0.88) 0%,rgba(20,33,61,0.78) 100%),url(/uploads/hpc-banner.jpg) center/cover no-repeat #14213D}}
        @media(max-width:600px){.amdd-kpi-row,.amdd-steps{grid-template-columns:1fr}.amdd-pub-item{flex-direction:column}}
        </style>
        <div class="amdd-sub-hero">
        <div class="amdd-sub-wrap">
        <div class="amdd-sub-eyebrow">AMDD Computing Infrastructure · Shiraz University</div>
        <h1 class="amdd-sub-h1">Materials High-Performance Computing Center (MHPC)</h1>
        <p class="amdd-sub-lead">A Slurm-managed computing cluster providing parallel atomistic, quantum-mechanical, and multiscale simulation resources to researchers, graduate students, and faculty members across Shiraz University.</p>
        <div class="amdd-kpi-row">
        <div class="amdd-kpi"><div class="amdd-kpi-val">3 Nodes</div><div class="amdd-kpi-lbl">Dedicated Compute Cluster</div></div>
        <div class="amdd-kpi"><div class="amdd-kpi-val">288 GB</div><div class="amdd-kpi-lbl">Total Cluster Memory</div></div>
        <div class="amdd-kpi"><div class="amdd-kpi-val">Slurm</div><div class="amdd-kpi-lbl">Smart Queue Scheduling</div></div>
        <div class="amdd-kpi"><div class="amdd-kpi-val">15+ Codes</div><div class="amdd-kpi-lbl">DFT, MD, ML &amp; Multiphysics</div></div>
        </div>
        </div>
        </div>
        <div class="amdd-sec">
        <div class="amdd-sub-wrap">
        <div class="amdd-kicker">Cluster Workflow</div>
        <h2 class="amdd-h2">How the MHPC Cluster Works</h2>
        <p class="amdd-subtext">Users access the master server over secure SSH, manage simulation inputs in a shared NFS directory, and dispatch parallel workloads automatically via Slurm.</p>
        <div class="amdd-steps">
        <div class="amdd-step">
        <div class="amdd-step-num">01</div>
        <h3 class="amdd-card-title">Remote Connection</h3>
        <p class="amdd-card-desc">Connect securely to the main login server via SSH (e.g., PuTTY or terminal) using your assigned cluster account.</p>
        </div>
        <div class="amdd-step">
        <div class="amdd-step-num">02</div>
        <h3 class="amdd-card-title">Shared NFS Storage</h3>
        <p class="amdd-card-desc">Transfer input files and structures via WinSCP or SCP to the centralized <code>/home</code> space mounted over NFS.</p>
        </div>
        <div class="amdd-step">
        <div class="amdd-step-num">03</div>
        <h3 class="amdd-card-title">Slurm Job Queue</h3>
        <p class="amdd-card-desc">Submit batch scripts through the Slurm workload manager, which schedules parallel jobs across available compute nodes.</p>
        </div>
        <div class="amdd-step">
        <div class="amdd-step-num">04</div>
        <h3 class="amdd-card-title">Analysis &amp; Retrieval</h3>
        <p class="amdd-card-desc">Monitor run progress and read output trajectories, spectra, or charge densities directly from the shared directory.</p>
        </div>
        </div>
        <div class="amdd-two-col">
        <div>
        <div class="amdd-kicker" style="margin-bottom:.65rem">Hardware Specification</div>
        <div class="amdd-table-wrap">
        <table class="amdd-table">
        <thead>
        <tr><th>Node</th><th>Processor (CPU)</th><th>Memory (RAM)</th></tr>
        </thead>
        <tbody>
        <tr><td><strong>Node 1</strong></td><td>2 × Intel Xeon E5-2680 v4</td><td>128 GB</td></tr>
        <tr><td><strong>Node 2</strong></td><td>2 × Intel Xeon E5-2680 v4</td><td>128 GB</td></tr>
        <tr><td><strong>Node 3</strong></td><td>Intel Core i7-8700K</td><td>32 GB</td></tr>
        </tbody>
        </table>
        </div>
        </div>
        <div class="amdd-feat-box">
        <div class="amdd-kicker">Center Highlights</div>
        <h3 class="amdd-card-title" style="margin-bottom:.2rem">Key Operational Features</h3>
        <ul class="amdd-feat-list">
        <li>Stable and secure multi-user access with dedicated system administration.</li>
        <li>Optimal hardware utilization through fair-share Slurm queueing and scheduling.</li>
        <li>Technical support and scientific consultation on software choice, parallel settings, and job optimization.</li>
        </ul>
        </div>
        </div>
        <div class="amdd-poster-box">
        <img src="/uploads/hpc-poster.jpg" alt="Materials High-Performance Computing Center (MHPC) Poster" onerror="this.closest('.amdd-poster-box').style.display='none'">
        </div>
        </div>
        </div>
        <div class="amdd-sec alt">
        <div class="amdd-sub-wrap">
        <div class="amdd-kicker">Computational Ecosystem</div>
        <h2 class="amdd-h2">Installed Software &amp; Scientific Codes</h2>
        <p class="amdd-subtext">Pre-configured and optimized scientific packages covering electronic-structure theory, classical/ML molecular dynamics, and continuum device modelling.</p>
        <div class="amdd-sw-grid">
        <div class="amdd-sw-card">
        <div class="amdd-card-tag">First-Principles &amp; Quantum</div>
        <h3 class="amdd-card-title">Electronic Structure &amp; Excited States</h3>
        <div class="amdd-chips">
        <span class="amdd-chip">Quantum ESPRESSO</span>
        <span class="amdd-chip">thermo_pw</span>
        <span class="amdd-chip">YAMBO</span>
        <span class="amdd-chip">ABINIT</span>
        <span class="amdd-chip">exciting</span>
        </div>
        </div>
        <div class="amdd-sw-card">
        <div class="amdd-card-tag">Atomistic &amp; Machine Learning</div>
        <h3 class="amdd-card-title">Molecular Dynamics &amp; ML Potentials</h3>
        <div class="amdd-chips">
        <span class="amdd-chip">LAMMPS</span>
        <span class="amdd-chip">GROMACS</span>
        <span class="amdd-chip">MLIP</span>
        <span class="amdd-chip">BIOVIA Materials Studio</span>
        </div>
        </div>
        <div class="amdd-sw-card">
        <div class="amdd-card-tag">Continuum &amp; Scientific Computing</div>
        <h3 class="amdd-card-title">Multiphysics, FEA &amp; Toolchains</h3>
        <div class="amdd-chips">
        <span class="amdd-chip">COMSOL Multiphysics</span>
        <span class="amdd-chip">Ansys</span>
        <span class="amdd-chip">Abaqus</span>
        <span class="amdd-chip">MATLAB</span>
        <span class="amdd-chip">Python</span>
        <span class="amdd-chip">Intel oneAPI</span>
        </div>
        </div>
        </div>
        </div>
        </div>
        <div class="amdd-sec">
        <div class="amdd-sub-wrap">
        <div class="amdd-kicker">Cluster-Enabled Science</div>
        <h2 class="amdd-h2">Computational Research &amp; Selected Publications</h2>
        <p class="amdd-subtext">Representative computational studies and peer-reviewed publications powered by MHPC resources.</p>
        <div class="amdd-sw-grid" style="margin-bottom:2.2rem">
        <div class="amdd-sw-card">
        <div class="amdd-card-tag">Quantum Materials</div>
        <h3 class="amdd-card-title">Hybrid Perovskites &amp; Defect Physics</h3>
        <p class="amdd-card-desc">Spin-orbit DFT-1/2 band-gap parametrization, mixed-cation stability, and surface adsorption mechanisms in semiconductors and gas-sensing nanowires.</p>
        </div>
        <div class="amdd-sw-card">
        <div class="amdd-card-tag">Atomistic Dynamics</div>
        <h3 class="amdd-card-title">Nucleation, Fluids &amp; Interfaces</h3>
        <p class="amdd-card-desc">Large-scale molecular dynamics of polycrystalline salt nucleation, biphasic CO₂ capture solvents, and lamellar alloy interfaces.</p>
        </div>
        <div class="amdd-sw-card">
        <div class="amdd-card-tag">Device Modelling</div>
        <h3 class="amdd-card-title">Tandem Photovoltaics &amp; Thermal Transport</h3>
        <p class="amdd-card-desc">Coupled optical transfer-matrix, SCAPS-1D, and thermal generation modelling of perovskite/CZTSSe and perovskite/silicon tandem cells.</p>
        </div>
        </div>
        <div class="amdd-pub-list">
        <div class="amdd-pub-item">
        <div>
        <div class="amdd-pub-title">Evaporation-induced polycrystalline sodium and potassium chloride salt nucleation: molecular dynamics simulation study</div>
        <div class="amdd-pub-meta">S. Sarikhanikhorrami, A. Alamdari, M. Khorram, M. Kanani · <em>Journal of Molecular Liquids</em> (2025)</div>
        </div>
        <a href="https://doi.org/10.1016/j.molliq.2025.128167" target="_blank" rel="noopener" class="amdd-pub-doi">DOI →</a>
        </div>
        <div class="amdd-pub-item">
        <div>
        <div class="amdd-pub-title">Heat generation in perovskite/CZTSSe tandem solar cells</div>
        <div class="amdd-pub-meta">M. Bahrami, M. M. Najafali, J. Maleki, F. Khalaji, M. Kanani, M. Moaddeli, N. E. Gorji · <em>Sustainable Materials and Technologies</em> (2025)</div>
        </div>
        <a href="https://doi.org/10.1016/j.susmat.2025.e01308" target="_blank" rel="noopener" class="amdd-pub-doi">DOI →</a>
        </div>
        <div class="amdd-pub-item">
        <div>
        <div class="amdd-pub-title">Au-decorated ZnO nanowires for the detection of NO₂ gas: A DFT study</div>
        <div class="amdd-pub-meta">M. Bonyani, S. M. Zebarjad, M. Kanani, M. Moaddeli, H. W. Kim, S. S. Kim · <em>Applied Surface Science</em> (2024)</div>
        </div>
        <a href="https://doi.org/10.1016/j.apsusc.2024.159773" target="_blank" rel="noopener" class="amdd-pub-doi">DOI →</a>
        </div>
        <div class="amdd-pub-item">
        <div>
        <div class="amdd-pub-title">Electronic and Structural Properties of Mixed-Cation Hybrid Perovskites Studied By Efficient Spin-Orbit Included DFT-1/2 Approach</div>
        <div class="amdd-pub-meta">M. Moaddeli, M. Kanani, A. Grünebohm · <em>Physical Chemistry Chemical Physics</em> (2023)</div>
        </div>
        <a href="https://doi.org/10.1039/d3cp02472e" target="_blank" rel="noopener" class="amdd-pub-doi">DOI →</a>
        </div>
        </div>
        <a href="/publications/" class="amdd-btn-outline">View All Group Publications →</a>
        </div>
        </div>
        <div class="amdd-sec alt">
        <div class="amdd-sub-wrap">
        <div class="amdd-kicker">Cluster Access &amp; Support</div>
        <h2 class="amdd-h2">Access Policy &amp; Contact</h2>
        <div class="amdd-contact-grid" style="margin-top:1.4rem">
        <div class="amdd-contact-panel">
        <div class="amdd-person-row">
        <div class="amdd-person-role">Center Director</div>
        <div class="amdd-person-name">Dr. Mansour Kanani</div>
        <a href="mailto:mkanani@shirazu.ac.ir" class="amdd-person-mail">mkanani@shirazu.ac.ir</a>
        </div>
        <div class="amdd-person-row">
        <div class="amdd-person-role">Technical Manager</div>
        <div class="amdd-person-name"><a href="/members/moaddeli/">Dr. Mohammad Moaddeli →</a></div>
        <a href="mailto:m.moaddeli@shirazu.ac.ir" class="amdd-person-mail">m.moaddeli@shirazu.ac.ir</a>
        </div>
        <div class="amdd-person-row">
        <div class="amdd-person-role">Access Policy</div>
        <p class="amdd-card-desc" style="margin-top:.3rem">Researchers, students, and faculty members from Shiraz University can apply for computing accounts on the MHPC cluster by contacting the director or the technical manager.</p>
        </div>
        </div>
        <div class="amdd-contact-panel navy">
        <div>
        <div class="amdd-sub-eyebrow" style="margin-bottom:.75rem">Account Request</div>
        <h3 style="font-size:1.25rem;font-weight:700;color:#FFFFFF;margin:0 0 .55rem;line-height:1.3">Request MHPC Computing Access</h3>
        <p style="font-size:.9rem;color:#CBD5E1;line-height:1.62;margin:0">Include your department, advisor name, required simulation codes (e.g., Quantum ESPRESSO, LAMMPS, COMSOL), and estimated computing needs.</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:.75rem">
        <a href="mailto:m.moaddeli@shirazu.ac.ir?cc=mkanani@shirazu.ac.ir&amp;subject=MHPC%20Cluster%20Access%20Request" class="amdd-btn-solid">Request Account →</a>
        <a href="/lab/" class="amdd-btn-solid" style="background:rgba(255,255,255,0.12);color:#FFFFFF !important;border:1px solid rgba(255,255,255,0.22)">Visit Solar Cells Lab →</a>
        </div>
        </div>
        </div>
        </div>
        </div>
    design:
      columns: '1'
      spacing:
        padding: ['0', '0', '0', '0']
---