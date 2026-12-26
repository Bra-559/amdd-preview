from pathlib import Path

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

LAB_YAML = """hero:
  eyebrow: "AMDD Experimental Facility · Shiraz University"
  title: "Fabrication & Analysis of Solar Cells Laboratory"
  lead: "Our experimental facility focuses on thin-film deposition, next-generation photovoltaic device fabrication, and optical and electrical characterization—tightly coupled with our first-principles and multiscale simulation workflows."
  banner: "/uploads/lab-banner.jpg"
  badges:
    - "Thin-Film Deposition"
    - "Photovoltaic Devices"
    - "Optical & Electrical Analysis"
    - "Department of Materials Science & Engineering"

equipment:
  - tag: "Deposition"
    title: "Physical Vapor Deposition (PVD)"
    desc: "Controlled thermal and vacuum deposition of metal contacts, functional thin films, and multilayer stacks for solar cells and sensors."
  - tag: "Deposition"
    title: "Magnetron Sputtering"
    desc: "Uniform, high-adhesion deposition of transparent conductive oxides (TCOs), charge-transport layers, and semiconductor thin films."
  - tag: "Optical Analysis"
    title: "Photoluminescence (PL)"
    desc: "Non-destructive optical spectroscopy for probing band-gap alignment, radiative recombination, and defect states in absorber layers."
  - tag: "Device Testing"
    title: "Sun Simulator"
    desc: "Standardized illumination testing for J–V characterization, power conversion efficiency (PCE), open-circuit voltage, and stability analysis."
  - tag: "Electrical Analysis"
    title: "Hall-Effect Measurement"
    desc: "Quantitative characterization of carrier concentration, mobility, resistivity, and conductivity type in semiconductor thin films."
  - tag: "Theory–Experiment Loop"
    title: "Simulation-Guided Fabrication"
    desc: "Direct feedback loop linking measured optoelectronic responses with DFT and device models developed on the MHPC cluster."

themes:
  - tag: "Photovoltaics"
    title: "Perovskite & Tandem Solar Cells"
    desc: "Green, low-temperature processing of high-cesium perovskites, absorber optimization, and optoelectronic loss analysis for tandem devices."
  - tag: "Chemical Sensing"
    title: "Nanostructured Gas Sensors"
    desc: "Synthesis and selective room-temperature sensing evaluation of decorated metal-oxide nanowires (ZnO) and 2D microflakes (WS₂)."
  - tag: "Energy Storage & Capture"
    title: "Battery Cathodes & CO₂ Capture"
    desc: "Electrochemical verification of co-doped Li-ion battery cathodes and experimental validation of phase-separating biphasic CO₂ solvents."

publications:
  - title: "Green, low-temperature annealed high cesium content perovskites for tandem solar cells"
    authors: "A. Hasseli, E. Sadeghi, M. Kanani, P. Rafieepour, S. Molavali, F. Sadeghfar"
    venue: "Indian Journal of Physics"
    year: "2024"
    doi: "https://doi.org/10.1007/s12648-024-03417-8"
  - title: "Molecular dynamics simulation and experimental verification of a biphasic solvent for CO₂ capture"
    authors: "M. Alipour, M. Kanani, A. Hafizi"
    venue: "Journal of Molecular Liquids"
    year: "2024"
    doi: "https://doi.org/10.1016/j.molliq.2024.126009"
  - title: "Effect of sodium and yttrium co-doping on electrochemical performance of LiNi₀.₈Co₀.₁₅Al₀.₀₅O₂ cathode material for Li-ion batteries: Computational and experimental investigation"
    authors: "S. Ziraki, M. Kanani, B. Hashemi, M. M. Loghavi"
    venue: "Journal of Energy Storage"
    year: "2023"
    doi: "https://doi.org/10.1016/j.est.2023.107983"
  - title: "PtS-decorated WS₂ microflakes based sensors for selective ammonia detection at room temperature"
    authors: "Q. Guang, B. Huang, J. Yu, M. Bonyani, M. Moaddeli, M. Kanani et al."
    venue: "Sensors and Actuators B: Chemical"
    year: "2023"
    doi: "https://doi.org/10.1016/j.snb.2023.134399"

workshops:
  - pill: "Hands-on Training"
    title: "Thin-Film Deposition (PVD & Sputtering)"
    desc: "Principles of vacuum deposition, substrate preparation, parameter control, and safety procedures for functional thin films."
    schedule: "Schedule announced per semester"
  - pill: "Characterization"
    title: "Solar Cell Testing & Optoelectronic Analysis"
    desc: "Practical workflow for sun simulator J–V measurements, photoluminescence spectroscopy, and Hall-effect data interpretation."
    schedule: "Schedule announced per semester"
  - pill: "Hybrid Workflow"
    title: "Coupling Experiments with Device Simulation"
    desc: "Bridging measured optical and transport parameters with SCAPS-1D and atomistic simulation models."
    schedule: "Open to Shiraz University researchers"

contacts:
  - role: "Laboratory Director"
    name: "Dr. Mansour Kanani"
    profile: "/members/kanani/"
    email: "mkanani@shirazu.ac.ir"
  - role: "Executive Manager"
    name: "Dr. Mohammad Moaddeli"
    profile: "/members/moaddeli/"
    email: "m.moaddeli@shirazu.ac.ir"

access_policy: "Researchers, graduate students, and faculty members from Shiraz University—as well as external academic collaborators—may request thin-film deposition, characterization, or joint experimental projects upon prior coordination."
cta_title: "Schedule Measurements or Joint Research"
cta_desc: "Contact us with your sample details, target deposition or analysis technique, and project scope."
cta_email: "mailto:mkanani@shirazu.ac.ir?cc=m.moaddeli@shirazu.ac.ir&subject=Solar%20Cells%20Lab%20Inquiry"
"""

HPC_YAML = """hero:
  eyebrow: "AMDD Computing Infrastructure · Shiraz University"
  title: "Materials High-Performance Computing Center (MHPC)"
  lead: "A Slurm-managed computing cluster providing parallel atomistic, quantum-mechanical, and multiscale simulation resources to researchers, graduate students, and faculty members across Shiraz University."
  banner: "/uploads/hpc-banner.jpg"
  kpis:
    - value: "3 Nodes"
      label: "Dedicated Compute Cluster"
    - value: "288 GB"
      label: "Total Cluster Memory"
    - value: "Slurm"
      label: "Smart Queue Scheduling"
    - value: "15+ Codes"
      label: "DFT, MD, ML & Multiphysics"

steps:
  - num: "01"
    title: "Remote Connection"
    desc: "Connect securely to the main login server via SSH (e.g., PuTTY or terminal) using your assigned cluster account."
  - num: "02"
    title: "Shared NFS Storage"
    desc: "Transfer input files and structures via WinSCP or SCP to the centralized /home space mounted over NFS."
  - num: "03"
    title: "Slurm Job Queue"
    desc: "Submit batch scripts through the Slurm workload manager, which schedules parallel jobs across available compute nodes."
  - num: "04"
    title: "Analysis & Retrieval"
    desc: "Monitor run progress and read output trajectories, spectra, or charge densities directly from the shared directory."

nodes:
  - name: "Node 1"
    cpu: "2 × Intel Xeon E5-2680 v4"
    ram: "128 GB"
  - name: "Node 2"
    cpu: "2 × Intel Xeon E5-2680 v4"
    ram: "128 GB"
  - name: "Node 3"
    cpu: "Intel Core i7-8700K"
    ram: "32 GB"

features:
  - "Stable and secure multi-user access with dedicated system administration."
  - "Optimal hardware utilization through fair-share Slurm queueing and scheduling."
  - "Technical support and scientific consultation on software choice, parallel settings, and job optimization."

poster: "/uploads/hpc-poster.jpg"

software:
  - tag: "First-Principles & Quantum"
    title: "Electronic Structure & Excited States"
    items:
      - "Quantum ESPRESSO"
      - "thermo_pw"
      - "YAMBO"
      - "ABINIT"
      - "exciting"
  - tag: "Atomistic & Machine Learning"
    title: "Molecular Dynamics & ML Potentials"
    items:
      - "LAMMPS"
      - "GROMACS"
      - "MLIP"
      - "BIOVIA Materials Studio"
  - tag: "Continuum & Scientific Computing"
    title: "Multiphysics, FEA & Toolchains"
    items:
      - "COMSOL Multiphysics"
      - "Ansys"
      - "Abaqus"
      - "MATLAB"
      - "Python"
      - "Intel oneAPI"

themes:
  - tag: "Quantum Materials"
    title: "Hybrid Perovskites & Defect Physics"
    desc: "Spin-orbit DFT-1/2 band-gap parametrization, mixed-cation stability, and surface adsorption mechanisms in semiconductors and gas-sensing nanowires."
  - tag: "Atomistic Dynamics"
    title: "Nucleation, Fluids & Interfaces"
    desc: "Large-scale molecular dynamics of polycrystalline salt nucleation, biphasic CO₂ capture solvents, and lamellar alloy interfaces."
  - tag: "Device Modelling"
    title: "Tandem Photovoltaics & Thermal Transport"
    desc: "Coupled optical transfer-matrix, SCAPS-1D, and thermal generation modelling of perovskite/CZTSSe and perovskite/silicon tandem cells."

publications:
  - title: "Evaporation-induced polycrystalline sodium and potassium chloride salt nucleation: molecular dynamics simulation study"
    authors: "S. Sarikhanikhorrami, A. Alamdari, M. Khorram, M. Kanani"
    venue: "Journal of Molecular Liquids"
    year: "2025"
    doi: "https://doi.org/10.1016/j.molliq.2025.128167"
  - title: "Heat generation in perovskite/CZTSSe tandem solar cells"
    authors: "M. Bahrami, M. M. Najafali, J. Maleki, F. Khalaji, M. Kanani, M. Moaddeli, N. E. Gorji"
    venue: "Sustainable Materials and Technologies"
    year: "2025"
    doi: "https://doi.org/10.1016/j.susmat.2025.e01308"
  - title: "Au-decorated ZnO nanowires for the detection of NO₂ gas: A DFT study"
    authors: "M. Bonyani, S. M. Zebarjad, M. Kanani, M. Moaddeli, H. W. Kim, S. S. Kim"
    venue: "Applied Surface Science"
    year: "2024"
    doi: "https://doi.org/10.1016/j.apsusc.2024.159773"
  - title: "Electronic and Structural Properties of Mixed-Cation Hybrid Perovskites Studied By Efficient Spin-Orbit Included DFT-1/2 Approach"
    authors: "M. Moaddeli, M. Kanani, A. Grünebohm"
    venue: "Physical Chemistry Chemical Physics"
    year: "2023"
    doi: "https://doi.org/10.1039/d3cp02472e"

contacts:
  - role: "Center Director"
    name: "Dr. Mansour Kanani"
    profile: "/members/kanani/"
    email: "mkanani@shirazu.ac.ir"
  - role: "Technical Manager"
    name: "Dr. Mohammad Moaddeli"
    profile: "/members/moaddeli/"
    email: "m.moaddeli@shirazu.ac.ir"

access_policy: "Researchers, students, and faculty members from Shiraz University can apply for computing accounts on the MHPC cluster by contacting the director or the technical manager."
cta_title: "Request MHPC Computing Access"
cta_desc: "Include your department, advisor name, required simulation codes (e.g., Quantum ESPRESSO, LAMMPS, COMSOL), and estimated computing needs."
cta_email: "mailto:m.moaddeli@shirazu.ac.ir?cc=mkanani@shirazu.ac.ir&subject=MHPC%20Cluster%20Access%20Request"
"""

COURSES_YAML = """hero:
  pill: "Teaching · Department of Materials Science & Engineering"
  title: "University Courses & Lecture Notes"
  lead: "Graduate and undergraduate courses taught by Dr. Mansour Kanani at Shiraz University, covering quantum mechanics of solids, atomistic simulation, semiconductor physics, and engineering mathematics."

groups:
  - kicker: "Doctoral & Master's Level"
    title: "PhD & MSc Courses"
    columns: 2
    courses:
      - badge: "PhD & MSc"
        title: "Atomistic Simulation and Computational Materials Science"
        desc: "Foundations and hands-on workflows of density functional theory (DFT), classical molecular dynamics, interatomic potentials, and multiscale modeling of defects, interfaces, and functional materials."
        materials_note: "Syllabus & Lecture Notes · Available per semester"
        syllabus_url: ""
        slides_url: ""
      - badge: "PhD & MSc"
        title: "Advanced Engineering Mathematics"
        desc: "Mathematical methods for materials physics and engineering, including partial differential equations, boundary-value problems, tensor analysis, and numerical solution techniques."
        materials_note: "Syllabus & Lecture Notes · Available per semester"
        syllabus_url: ""
        slides_url: ""

  - kicker: "Master's Level"
    title: "MSc Courses"
    columns: 3
    courses:
      - badge: "MSc"
        title: "Quantum Mechanics in Materials Science"
        desc: "Wave mechanics, operator formalism, electronic structure of atoms and periodic crystals, and quantum principles underlying modern functional materials."
        materials_note: "Syllabus & Slides · Available per semester"
        syllabus_url: ""
        slides_url: ""
      - badge: "MSc"
        title: "Semiconductor Physics and Applications"
        desc: "Energy band theory, carrier transport, p–n junctions, optical absorption, recombination mechanisms, and device physics of solar cells and optoelectronic sensors."
        materials_note: "Syllabus & Slides · Available per semester"
        syllabus_url: ""
        slides_url: ""
      - badge: "MSc"
        title: "Advanced Solid State Physics"
        desc: "Crystal symmetry, lattice dynamics and phonons, reciprocal space, electronic band structures, dielectric and optical properties of solids."
        materials_note: "Syllabus & Slides · Available per semester"
        syllabus_url: ""
        slides_url: ""

  - kicker: "Undergraduate Level"
    title: "BSc Courses"
    columns: 2
    courses:
      - badge: "BSc"
        title: "Physical Properties of Materials"
        desc: "Structure–property relationships governing electrical, optical, thermal, and magnetic behavior of metals, semiconductors, ceramics, and polymers."
        materials_note: "Syllabus & Assignments · Available per semester"
        syllabus_url: ""
        slides_url: ""
      - badge: "BSc"
        title: "Engineering Mathematics"
        desc: "Ordinary differential equations, Laplace and Fourier transforms, vector calculus, and applied mathematical tools for engineering analysis."
        materials_note: "Syllabus & Assignments · Available per semester"
        syllabus_url: ""
        slides_url: ""

note_title: "Course Materials & Laboratory Workshops"
note_desc: "Detailed syllabi, slides, and assignments are distributed to enrolled students at the start of each term. Practical training workshops are also listed under our Solar Cells Laboratory page."
"""

SETTINGS_YAML = """event_categories:
  - "Conference"
  - "Publication"
  - "Workshop"
  - "MHPC"
  - "Solar Cells Lab"
  - "Photovoltaics"
  - "Scientific AI"
  - "Tandem Solar Cells"

assets:
  resume_pdf: "/uploads/resume.pdf"
  group_photo: "/uploads/group-photo.jpg"
  hpc_poster: "/uploads/hpc-poster.jpg"

contact:
  hero_pill: "Get in Touch · Shiraz University"
  hero_title: "Contact the AMDD Research Group"
  hero_lead: "Reach out regarding research collaborations, PhD/MSc/BSc thesis supervision, laboratory measurements, or access to the Materials High-Performance Computing Center (MHPC)."
  primary:
    kicker: "Group Leader & Primary Contact"
    name: "Dr. Mansour Kanani"
    role: "Assistant Professor of Materials Physics & Advanced Simulations · Director, Solar Cells Laboratory & MHPC Center"
    address: "Department of Materials Science and Engineering, School of Engineering, Shiraz University, Shiraz, Iran"
    email: "mkanani@shirazu.ac.ir"
    phone: ""
    scholar: "https://scholar.google.com/citations?user=tatVx3MAAAAJ"
    orcid: "https://orcid.org/0000-0001-8764-3655"
    university_page: "https://cme.shirazu.ac.ir/en/~kanani"
    profile: "/members/kanani/"
  facility:
    kicker: "Facilities & Technical Coordination"
    title: "Lab & MHPC Cluster Access"
    desc: "For Slurm cluster accounts, software consultation, thin-film deposition, or optoelectronic characterization requests at Shiraz University, you may also coordinate directly with our facility manager."
    manager_role: "Technical & Executive Manager"
    manager_name: "Dr. Mohammad Moaddeli"
    manager_email: "m.moaddeli@shirazu.ac.ir"
    manager_profile: "/members/moaddeli/"
  quick_cards:
    - title: "Prospective Students"
      desc: "Interested in a PhD, MSc, or BSc thesis in computational materials science, solar cells, or scientific AI? Include your CV and transcript when emailing."
      link_label: "Browse Open Positions"
      link_url: "/research/#open-positions"
    - title: "Solar Cells Laboratory"
      desc: "Thin-film PVD, magnetron sputtering, photoluminescence, Hall-effect, and sun simulator measurements for university researchers."
      link_label: "Explore Solar Cells Lab"
      link_url: "/lab/"
    - title: "MHPC Computing Cluster"
      desc: "Slurm-managed HPC resources running Quantum ESPRESSO, LAMMPS, YAMBO, GROMACS, MLIP, and COMSOL."
      link_label: "Explore MHPC Center"
      link_url: "/hpc/"
"""

PILLARS_BLOCK = """pillars:
  - id: "computational"
    number: "01 · COMPUTATIONAL"
    label: "Computational"
    title: "Computational Materials Science"
    short_desc: "Electronic structure, defects, interfaces and atomistic dynamics of semiconductors and functional alloys."
    full_desc: "First-principles electronic structure (DFT, DFT+U, spin-orbit DFT-1/2), point defects, grain boundaries, stacking faults in alloys (such as lamellar TiAl), and molecular dynamics of functional liquids and energy materials."
    image: "/uploads/research-computational.jpg?v=2"
    chips:
      - "Quantum ESPRESSO"
      - "DFT-1/2 & DFT+U"
      - "LAMMPS & GROMACS"
      - "Interfaces & Defects"
    link: "/hpc/"
    link_label: "Explore MHPC Cluster"

  - id: "fabrication"
    number: "02 · EXPERIMENTAL"
    label: "Fabrication & Lab"
    title: "Fabrication & Characterization"
    short_desc: "Synthesis and experimental analysis of thin films, gas sensors and energy-storage electrode materials."
    full_desc: "Thin-film deposition and device synthesis in our Solar Cells Laboratory, combined with optical and electrical characterization for photovoltaics, nanostructured gas sensors (ZnO, WS₂), and battery cathodes."
    image: "/uploads/research-fabrication.jpg?v=2"
    chips:
      - "PVD & Sputtering"
      - "Photoluminescence (PL)"
      - "Sun Simulator"
      - "Hall-Effect"
    link: "/lab/"
    link_label: "Explore Solar Cells Lab"

  - id: "data-driven"
    number: "03 · SCIENTIFIC AI"
    label: "Data-Driven & AI"
    title: "Data-Driven & AI-Driven Methods"
    short_desc: "Machine-learned interatomic potentials and high-throughput screening workflows complementing physics-based models."
    full_desc: "Machine-learned interatomic potentials (MLIP), curated optoelectronic databases, and automated high-throughput screening workflows that complement physics-based simulations and accelerate discovery."
    image: "/uploads/research-data.jpg?v=2"
    chips:
      - "Machine-Learning Potentials"
      - "Materials Databases"
      - "High-Throughput Screening"
      - "ML / DL Workflows"
    link: "#projects"
    link_label: "View AI Projects"

  - id: "photovoltaics"
    number: "04 · PHOTOVOLTAICS"
    label: "Photovoltaics"
    title: "Photovoltaics & Optoelectronics"
    short_desc: "Perovskite and tandem solar cells, from band-gap engineering and thermal management to full device simulation."
    full_desc: "End-to-end research on hybrid halide perovskites and perovskite–silicon / CZTSSe tandem solar cells, spanning band-gap engineering, optical transfer-matrix analysis, thermal management, and SCAPS-1D simulation."
    image: "/uploads/research-pv.jpg?v=2"
    chips:
      - "Perovskite Solar Cells"
      - "Tandem Architectures"
      - "SCAPS-1D & TMM"
      - "Heat Generation"
    link: "/publications/"
    link_label: "Related Publications"

"""

MEMBER_CATEGORIES_BLOCK = """categories:
  - id: "leader"
    label: "Group Leader"
    short: "Group Leader"
    desc: "Principal Investigator & Director of AMDD"
    color: "#14213D"
  - id: "postdoc"
    label: "Postdoctoral Researchers & Facility Managers"
    short: "Postdocs & Managers"
    desc: "Postdoctoral fellows and technical/executive leads of MHPC & Solar Cells Lab"
    color: "#0F766E"
  - id: "student"
    label: "PhD, MSc & BSc Students"
    short: "Students (PhD / MSc / BSc)"
    desc: "Graduate and undergraduate researchers working across simulation, AI, and experiments"
    color: "#1D4E89"
  - id: "alumni"
    label: "Former Members & Alumni"
    short: "Alumni"
    desc: "Graduated researchers and past contributors of the group"
    color: "#64748B"

"""


def write_if_new(filename: str, content: str):
    path = DATA_DIR / filename
    path.write_text(content, encoding="utf-8")
    print(f"Created/Updated: {path}")


def prepend_if_missing(filename: str, key: str, block: str):
    path = DATA_DIR / filename
    if not path.exists():
        print(f"WARNING: {path} not found!")
        return
    txt = path.read_text(encoding="utf-8")
    if f"\n{key}:" in f"\n{txt}":
        print(f"Already has '{key}:' -> {path}")
        return
    path.write_text(block + txt, encoding="utf-8")
    print(f"Added '{key}:' to {path}")


def main():
    write_if_new("lab.yaml", LAB_YAML)
    write_if_new("hpc.yaml", HPC_YAML)
    write_if_new("courses.yaml", COURSES_YAML)
    write_if_new("settings.yaml", SETTINGS_YAML)
    prepend_if_missing("research.yaml", "pillars", PILLARS_BLOCK)
    prepend_if_missing("members.yaml", "categories", MEMBER_CATEGORIES_BLOCK)
    print("\nPhase 1A complete! All YAML data files are ready.")


if __name__ == "__main__":
    main()