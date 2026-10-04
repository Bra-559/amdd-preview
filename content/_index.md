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
        <div style="max-width:660px;background:rgba(255,255,255,.94);padding:2.5rem;border-radius:.5rem;box-shadow:0 8px 28px rgba(11,58,117,.10)">
        <p style="font-size:.8rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#067A68;margin:0 0 .75rem">Department of Materials Science and Engineering · Shiraz University</p>
        <div style="font-size:2.4rem;line-height:1.15;font-weight:600;color:#0B3A75;margin:0 0 1rem">Investigating, designing and discovering next-generation energy materials through experiments, computation and AI.</div>
        <p style="font-size:1.1rem;color:#51647A;margin:0 0 1.5rem">We combine first-principles and molecular dynamics computations, device modelling and simulation, and laboratory fabrication, enhanced with data-driven approaches. Lighting up the scientific pathway.</p>
        <a href="#vision" style="display:inline-block;padding:.75rem 1.5rem;border-radius:4px;background:#0B3A75;color:#fff;font-weight:600;margin-right:.75rem;text-decoration:none">Vision</a>
        <a href="#research" style="display:inline-block;padding:.75rem 1.5rem;border-radius:4px;border:1px solid #0B3A75;color:#0B3A75;font-weight:600;text-decoration:none">Research</a>
        </div>
        <div style="display:flex;gap:1rem;align-items:stretch;max-width:560px;margin-top:2rem">
        <div style="width:96px;height:96px;flex:none;border-radius:6px;background:#E3F4F0;border:2px dashed #067A68;display:flex;align-items:center;justify-content:center;color:#05665A;font-weight:600">MK</div>
        <div style="flex:1;background:rgba(255,255,255,.94);padding:.9rem 1.2rem;border-radius:.5rem;box-shadow:0 8px 28px rgba(11,58,117,.10)"><div style="font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:#51647A">Group leader</div><div style="font-size:1.25rem;font-weight:600;color:#14263B">Dr. Mansour Kanani</div><div style="font-size:.95rem;color:#51647A">Assistant Professor, Materials Physics and Advanced Simulations · <a href="experience/">Profile →</a></div></div>
        </div>
    design:
      columns: '1'
      # Uncomment when you have the photo (put it in assets/media/hero.jpg):
      # background:
      #   image:
      #     filename: hero.jpg
      #     filters:
      #       brightness: 1.0

  - block: markdown
    id: vision
    content:
      title: 'Vision'
      subtitle: 'Combined experiment, physics-based modelling and Scientific AI'
      text: |-
        **01 · Fabricate:** Thin films and solar cells are made in our own laboratory.

        **02 · Analyse:** Measurements are compared with calculations to understand what controls performance.

        **03 · Simulate:** DFT, molecular dynamics and multiscale models predict structure and properties.

        **04 · Learn from data:** Machine learning accelerates screening and links results across the cycle.
    design:
      columns: '1'

  - block: research-areas
    id: research
    content:
      title: Research
      subtitle: Four connected research lines
      items:
        - title: Computational materials science
          description: Electronic structure, defects, interfaces and dynamics of semiconductors and functional materials.
          icon: hero/cpu-chip
          url: research/
        - title: Fabrication and characterization
          description: Synthesis and analysis of thin films, sensors and energy-storage materials.
          icon: hero/beaker
          url: research/
        - title: Data-driven methods
          description: Machine-learned potentials and screening workflows that complement physics-based models.
          icon: hero/sparkles
          url: research/
        - title: Photovoltaics and optoelectronics
          description: Perovskite and tandem solar cells, from band-gap engineering to device simulation.
          icon: hero/sun
          url: research/
    design:
      layout: cards

  - block: markdown
    id: lab
    content:
      title: 'Lab and HPC'
      subtitle: ''
      text: |-
        ### Fabrication and Analysis of Solar Cells Laboratory
        The experimental side of the group: fabrication and characterization of solar cells and thin-film materials.

        - Physical Vapor Deposition (PVD)
        - Sputtering
        - Photoluminescence (PL)
        - Sun simulator
        - Hall-effect measurement

        ### Materials High-Performance Computing Center
        A Slurm-managed cluster for atomistic and quantum-mechanical simulation. Installed codes include Quantum ESPRESSO, LAMMPS, YAMBO, ABINIT, exciting, GROMACS and COMSOL.

        ### Collaboration
        Researchers from within Shiraz University can use the laboratory and the computing cluster. [Contact us](contact/) to arrange access.

        [Lab and HPC details →](lab/)
    design:
      columns: '1'

  - block: collection
    id: papers
    content:
      title: Selected Publications
      filters:
        folders:
          - publications
        featured_only: true
    design:
      view: article-grid
      columns: 2

  - block: team-showcase
    id: members
    content:
      title: Members
      text: Our group brings together MSc and PhD students working across simulation and experiment.
    design: {}

  - block: collection
    id: news
    content:
      title: News
      page_type: blog
      count: 3
      order: desc
    design:
      view: card
---