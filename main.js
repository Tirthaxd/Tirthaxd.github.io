// 0. Centralized Base64 Asset Registry (Each image referenced once)
const ASSET_MAP = {
  silvaco_workshop: "silvaco_workshop.webp",
  mrc_gs_poster: "mrc_gs_poster.webp",
  ieee_treasurer_poster: "ieee_treasurer_poster.webp", 
  ielts_trf: "ielts_trf.webp",
  semiconductor_org: "semiconductor_org.webp",
  robolution_lor: "robolution_lor.webp",
  ulkasemi_training: "ulkasemi_training.webp",
  ulkasemi_ambassador: "ulkasemi_ambassador.webp", 
  ecce_2025: "ecce_2025.webp",
  iccit_2025: "iccit_2025.webp",
  qpain_2026: "qpain_2026.webp", 
  portrait: "portrait.webp",
  eds_chair: "eds_chair.webp",
  lor_mist: "lor_mist.webp",
  bsc_cert: "bsc_cert.webp",
  deans_list: "deans_list.webp",
  deans_list_2: "deans_list_2.webp",
  du_photonics: "du_photonics.webp",
  ieee_bds_ca: "ieee_bds_ca.webp",
  iceeict: "iceeict.webp",
  nsl_training: "nsl_training.webp",
  fig1: "fig1.webp",
  fig2: "fig2.webp",
  fig7: "fig7.webp",
  fig9: "fig9.webp",
  fig12: "fig12.webp",
  cv1: "cv1.webp",
  cv2: "cv2.webp",
  cv3: "cv3.webp"
};

const LIGHTBOX_ITEMS = {
  silvaco_workshop: {
    asset: "silvaco_workshop",
    title: "Certificate of Participation — Hands-On Device Simulation Using Silvaco TCAD: A Beginner's Workshop",
    meta: "Organized by IEEE EDS MIST Student Branch Chapter • 21st August 2025"
  },
  mrc_gs_poster: {
    asset: "mrc_gs_poster",
    title: "MIST Robotics Club Presidential Panel 2025 — General Secretary (Spring)",
    meta: "Official Executive Panel Announcement Poster • MIST Robotics Club"
  },
  ieee_treasurer_poster: {
    asset: "ieee_treasurer_poster",
    title: "IEEE MIST Student Branch ExComm 2025 — Treasurer",
    meta: "Official Executive Committee Announcement Poster • IEEE MIST Student Branch"
  },
  portrait: {
    asset: "portrait",
    title: "Anindya Chanda Tirtha — Personal Portrait",
    meta: "B.Sc. in Electrical and Electronic Engineering (EEE), Military Institute of Science and Technology (MIST)"
  },
  ielts_trf: {
    asset: "ielts_trf",
    title: "Official IELTS Academic Test Report Form — Overall Band 7.5 (CEFR Level C1)",
    meta: "Listening: 8.5 • Reading: 8.5 • Speaking: 6.5 • Writing: 6.0 • Test Date: 07 Nov 2026 (TRF No: 26BD512836TIRA050A)"
  },
  eds_chair: {
    asset: "eds_chair",
    title: "Anindya Chanda Tirtha — Founding Member & Chapter Chair, IEEE EDS MIST SBC (2025–2026)",
    meta: "Official Executive Committee 2025 Announcement Poster"
  },
  lor_mist: {
    asset: "lor_mist",
    title: "Official Letter of Recommendation — Brig Gen K M Mustafizur Rahman, psc, Head of EECE, MIST",
    meta: "Issued April 08, 2026 • Endorsing tenure as Treasurer of IEEE MIST SB and Chair of IEEE MIST EDS"
  },
  bsc_cert: {
    asset: "bsc_cert",
    title: "Provisional Certificate for Bachelor of Science in Electrical and Electronic Engineering",
    meta: "Bangladesh University of Professionals / MIST • CGPA: 3.78 out of 4.00 • Result Published: 25 June 2026"
  },
  deans_list: {
    asset: "deans_list",
    title: "MIST Dean's List Certificate (1st Award) — Earned CGPA 3.83 / 4.00",
    meta: "Issued October 06, 2025 by Brig Gen Mohammad Shahjahan Majib, Dean, Faculty of ECE"
  },
  deans_list_2: {
    asset: "deans_list_2",
    title: "MIST Dean's List 2025 Certificate (2nd Award) — Earned CGPA 3.78 / 4.00",
    meta: "Dated 02 Nov 2026 • Ref. MIST/Aca/161/2025 • Signed by Brig Gen Md Zahid Hossain, Dean, Faculty of ECE"
  },
  nsl_training: {
    asset: "nsl_training",
    title: "Certificate of Participation — Industrial Attachment Program at Neural Semiconductor Limited",
    meta: "Completed May 12 to May 16, 2025 • Issued May 16, 2025"
  },
  du_photonics: {
    asset: "du_photonics",
    title: "1st Place Winner — Poster Designing Contest: Glowing With Ideas: Unleash the Power of Photonics",
    meta: "IEEE Photonics Society SBC DU, IEEE EDS SBC DU & OPTICA Student Chapter University of Dhaka"
  },
  ieee_bds_ca: {
    asset: "ieee_bds_ca",
    title: "Certificate of Appreciation — Ambassador for IEEE Bangladesh Section Conferences 2025",
    meta: "Signed by Prof. Dr. Celia Shahnaz & Prof. Dr. Mohammed Imamul Hassan Bhuiyan"
  },
  iceeict: {
    asset: "iceeict",
    title: "Certificate of Appreciation — Outstanding Volunteer, 6th International Conference ICEEICT 2024",
    meta: "Department of EECE, MIST & Technical Co-Sponsor IEEE Bangladesh Section"
  },
  ecce_2025: {
    asset: "ecce_2025",
    title: "Certificate of Contribution — 4th ECCE 2025 (Depth-PVT, Paper ID: 972)",
    meta: "13–15 February 2025 • CUET, Chattogram, Bangladesh • Co-sponsored by IEEE Bangladesh Section"
  },
  iccit_2025: {
    asset: "iccit_2025",
    title: "Certificate of Presentation — 28th IEEE ICCIT 2025 (LECTOR-Based CS-VCO in 90 nm CMOS)",
    meta: "19–21 December 2025 • Cox's Bazar, Bangladesh • Organized by IEEE Bangladesh Section"
  },
  qpain_2026: {
    asset: "qpain_2026",
    title: "Certificate of Presentation — 2026 IEEE 2nd QPAIN (From Schematics to Netlists, Paper ID: 6692)",
    meta: "16–18 April 2026 • CUET, Chattogram, Bangladesh • IEEE Photonics Society Bangladesh Chapter"
  },
  semiconductor_org: {
    asset: "semiconductor_org",
    title: "Certificate of Appreciation — Organizer, Empowering the Next Generation of Semiconductor Leaders",
    meta: "IEEE MIST Student Branch & Affinity Groups/Chapters • 4th September 2025"
  },
  robolution_lor: {
    asset: "robolution_lor",
    title: "Letter of Recommendation — ROBOLUTION 2025 Organizer (2,000+ Participants, 12 Segments)",
    meta: "Signed by Brig Gen K M Mustafizur Rahman, psc, Head of Dept of EECE, MIST • Nov 2025"
  },
  ulkasemi_training: {
    asset: "ulkasemi_training",
    title: "Certificate of Appreciation — 5-Day Industrial Training Program at Ulkasemi Pvt. Limited",
    meta: "Analog/Digital Design, Verification, Standard Cell, Custom Layout & IC Physical Design • 23 May 2025"
  },
  ulkasemi_ambassador: {
    asset: "ulkasemi_ambassador",
    title: "Ulkasemi Campus Ambassador Onboarding 2025 — Official Feature",
    meta: "Selected Campus Ambassador representing MIST at Ulkasemi Pvt. Limited"
  }
};

function openLightboxByKey(key) {
  const item = LIGHTBOX_ITEMS[key];
  if (!item) return;
  openLightbox(ASSET_MAP[item.asset], item.title, item.meta);
}

// 1. Paper Figures Inventory
const PAPER_FIGURES = [
  {
    src: ASSET_MAP.fig1,
    title: "Fig. 1 — Sequential Design Progression & D-Shaped PCF–SPR Sensor Geometry",
    caption: "Fig. 1. Sequential design approach and final sensor geometry: (a–c) Progression from uniform 23-hole lattice to reduced top-center air hole (d₁ = 0.45 μm, d₂ = 0.9 μm, Λ = 2.8 μm). (d–e) Confinement-loss (CL) spectra improvement across RI 1.35–1.41. (f) Cross-sectional schematic with t_Au = 45 nm external gold layer."
  },
  {
    src: ASSET_MAP.fig2,
    title: "Fig. 2 — Modal Phase-Matching & Dispersion Relation at RI = 1.38",
    caption: "Fig. 2. Wavelength-dependent dispersion relation for the y-polarized core-guided mode, SPP mode, and confinement loss spectrum at analyte RI = 1.38, confirming sharp phase-matching intersection at λ ≈ 720 nm."
  },
  {
    src: ASSET_MAP.fig7,
    title: "Fig. 7 — Optimized Confinement Loss (CL) & Amplitude Sensitivity (AS) Spectra",
    caption: "Fig. 7. (a) Confinement loss spectra and (b) Amplitude sensitivity spectra of the optimized biosensor across sample RI 1.35–1.41 under y-polarized excitation, reaching peak WS = 63,000 nm/RIU, AS = 989.28 RIU⁻¹, and FOM = 1422.12 RIU⁻¹."
  },
  {
    src: ASSET_MAP.fig9,
    title: "Fig. 9 — Normal vs. Cancerous Cell Spectral Shifts Across 6 Human Cell Types",
    caption: "Fig. 9. Confinement loss spectra comparing normal (dashed) and cancerous (solid) states for Breast (MDA-MB-231, 90 nm shift), Adrenal (PC12, 80 nm shift), Skin (Basal, 70 nm shift), Cervical (HeLa, 110 nm shift), Breast (MCF-7, 100 nm shift), and Blood (Jurkat, 70 nm shift)."
  },
  {
    src: ASSET_MAP.fig12,
    title: "Fig. 12 — Practical Stack-and-Draw, Wheel-Polishing & Au Sputtering Fabrication Route",
    caption: "Fig. 12. Practical fabrication sequence: capillary drawing at two hole scales (d₁ = 0.5d₂), preform stacking, cane drawing, wheel side-polishing to h = 3.205 μm, and thin-film Au deposition (45 nm)."
  }
];
let activePaperFigIdx = 0;

// 2. Research Datasets
const RESEARCH_DATASETS = {
  ri: {
    title: "Table 1: Sensor Performance Across Analyte RI (1.35–1.41)",
    labels: ["RI 1.35", "RI 1.36", "RI 1.37", "RI 1.38", "RI 1.39", "RI 1.40", "RI 1.41"],
    ws: [2000, 3000, 4000, 5000, 7000, 63000, null],
    resLambda: [630, 650, 680, 720, 770, 840, 1470],
    headers: ["RI", "CL (dB/cm)", "λ_res (nm)", "WS (nm/RIU)", "AS (RIU⁻¹)", "SR (RIU)", "FOM (RIU⁻¹)"],
    rows: [
      ["1.35", "9.7213", "630.0", "2,000", "250.30", "5.00 × 10⁻⁵", "36.04"],
      ["1.36", "12.555", "650.0", "3,000", "335.38", "3.33 × 10⁻⁵", "85.71"],
      ["1.37", "17.029", "680.0", "4,000", "512.72", "2.50 × 10⁻⁵", "116.96"],
      ["1.38", "22.361", "720.0", "5,000", "689.37", "2.00 × 10⁻⁵", "136.24"],
      ["1.39", "31.877", "770.0", "7,000", "989.28", "1.43 × 10⁻⁵", "169.49"],
      ["1.40", "54.988", "840.0", "63,000", "840.02", "1.59 × 10⁻⁶", "1422.12"],
      ["1.41", "130.04", "1470.0", "—", "—", "—", "—"]
    ]
  },
  cancer: {
    title: "Table 3: Cancer Cell Discrimination (WS in nm/RIU & Spectral Shift in nm)",
    labels: ["Skin (Basal)", "Blood (Jurkat)", "Cervical (HeLa)", "Adrenal (PC12)", "Breast (MDA-MB-231)", "Breast (MCF-7)"],
    ws: [3500.00, 5000.00, 4583.33, 5714.29, 6428.57, 7142.86],
    shifts: [70, 70, 110, 80, 90, 100],
    headers: ["Cell Type", "RI (Normal)", "RI (Cancer)", "Δλ Shift", "WS (nm/RIU)", "SR (RIU)", "AS (RIU⁻¹)"],
    rows: [
      ["Skin (Basal)", "1.360", "1.380", "70 nm", "3,500.00", "2.86 × 10⁻⁵", "647.56"],
      ["Blood (Jurkat)", "1.376", "1.390", "70 nm", "5,000.00", "2.00 × 10⁻⁵", "768.67"],
      ["Cervical (HeLa)", "1.368", "1.392", "110 nm", "4,583.33", "2.18 × 10⁻⁵", "873.24"],
      ["Adrenal (PC12)", "1.381", "1.395", "80 nm", "5,714.29", "1.75 × 10⁻⁵", "859.76"],
      ["Breast (MDA-MB-231)", "1.385", "1.399", "90 nm", "6,428.57", "1.56 × 10⁻⁵", "1030.01"],
      ["Breast (MCF-7)", "1.387", "1.401", "100 nm", "7,142.86", "1.40 × 10⁻⁵", "1153.30"]
    ]
  },
  malaria: {
    title: "Table 5: Malaria Disease Detection Across Intraerythrocytic RBC Phases",
    labels: ["Schizont Phase", "Trophozoite Phase", "Ring Phase", "Normal RBC"],
    ws: [5862.07, 5263.16, 8571.43, null],
    resLambda: [690, 730, 800, 860],
    headers: ["RBC State", "Effective RI", "λ_res (nm)", "Δλ vs Normal", "WS (nm/RIU)", "AS (RIU⁻¹)", "SR (RIU)"],
    rows: [
      ["Schizont Phase", "1.373", "690 nm", "170 nm", "5,862.07", "167.46", "1.936 × 10⁻⁵"],
      ["Trophozoite Phase", "1.383", "730 nm", "130 nm", "5,263.16", "527.53", "1.001 × 10⁻⁵"],
      ["Ring Phase", "1.395", "800 nm", "60 nm", "8,571.43", "1116.10", "2.257 × 10⁻⁶"],
      ["Normal Healthy RBC", "1.402", "860 nm", "Reference", "—", "—", "—"]
    ]
  }
};

// 3. BibTeX Store
const BIBTEX_STORE = {
  tirtha2026pcf: `@article{tirtha2026design,
  title={Design and numerical analysis of a high-sensitivity gold-coated D-shaped PCF-based SPR sensor for biomedical sensing applications},
  author={Tirtha, Anindya Chanda and Ratul, Md Raisul Islam and Rahman, K. M. Mustafizur},
  journal={Results in Optics},
  volume={24},
  pages={101095},
  year={2026},
  publisher={Elsevier},
  doi={10.1016/j.rio.2026.101095}
}`,
  ratul2025vco: `@inproceedings{ratul2025low,
  title={Low-Power LECTOR-Based Current-Starved VCO in 90 nm CMOS for Wireless IoT Networks},
  author={Ratul, Md. Raisul Islam and Tirtha, Anindya Chanda and Amin, Md Tawfiq},
  booktitle={Proc. of the 28th IEEE International Conference on Computer and Information Technology (ICCIT)},
  address={Cox's Bazar, Bangladesh},
  year={2025},
  month={Dec},
  organization={IEEE}
}`,
  haque2026netlist: `@inproceedings{haque2026schematics,
  title={From Schematics to Netlists: Deep Learning Based Electrical Circuit Analysis},
  author={Haque, Md. Mahidul and Islam, Md. Mozahidul and Zaman, F. and Tirtha, Anindya Chanda and Ratul, Md R. L.},
  booktitle={Proc. of the IEEE International Conference on Quantum, Pattern Analysis and Intelligent Networking (QPAIN)},
  address={CUET, Bangladesh},
  year={2026},
  month={Apr},
  organization={IEEE}
}`,
  ovi2025depthpvt: `@inproceedings{ovi2025depthpvt,
  title={Depth-PVT: Pyramid Vision Transformer with Channel Attention for Depth Estimation},
  author={Ovi, T. B. and Bashree, N. and Tanzim, R. and Tirtha, Anindya Chanda and Nyeem, H. and Wahed, Md A.},
  booktitle={Proc. of the 8th IEEE International Conference on Electrical, Computer and Telecommunication Engineering (ECCE)},
  address={CUET, Chattogram, Bangladesh},
  year={2025},
  month={Feb},
  organization={IEEE}
}`
};

// 4. Projects Data
const PROJECTS_DATA = [
  {
    id: "proj-clb-90nm",
    category: "vlsi",
    categoryLabel: "A. VLSI & Semiconductor Engineering",
    title: "Full-Custom 3:1 Configurable Logic Block (CLB) in 90 nm CMOS",
    timeframe: "2024 – 2025",
    badge: "DRC & LVS Verified",
    overview: "Full-custom transistor-level schematic design, physical layout, and parametric timing/power characterization of a 3:1 FPGA Configurable Logic Block in 90 nm CMOS technology.",
    problem: "Configurable logic blocks form the core switching and look-up fabric of modern FPGAs, requiring tight silicon area, minimal propagation delay, and clean physical layout free of design-rule or schematic mismatches.",
    contribution: "Independently designed and laid out the complete 3:1 CLB hierarchy integrating 3-input Look-Up Tables (LUTs), 2:1 and 4:1 multiplexers, 6T SRAM configuration cells, and D Flip-Flops in Cadence Virtuoso.",
    methodology: "Executed transistor sizing, multi-finger custom cell layout in Virtuoso Layout XL, Spectre transient and DC parametric sweeps, and full physical sign-off passing strict Design Rule Check (DRC) and Layout Versus Schematic (LVS).",
    tools: ["Cadence Virtuoso", "Layout XL", "Spectre", "DRC & LVS", "90 nm CMOS"],
    results: "Passed 100% DRC and LVS verification; parametrically characterized propagation delay, maximum operating frequency, silicon footprint, static/dynamic power dissipation, and Figure of Merit (FoM).",
    evidenceNote: "GitHub Repository + Academic CV",
    linkUrl: "https://github.com/Tirthaxd/Design-Layout-and-Performance-Analysis-of-a-Configurable-Logic-Block-CLB-Using-90nm-Technology",
    linkText: "View CLB 90nm Project on GitHub ↗"
  },
  {
    id: "proj-vco-90nm",
    category: "vlsi",
    categoryLabel: "A. VLSI & Semiconductor Engineering",
    title: "Low-Power LECTOR-Based Current-Starved VCO in 90 nm CMOS",
    timeframe: "2024 – 2025",
    badge: "IEEE ICCIT 2025",
    overview: "Custom IC layout and transistor-level optimization of a current-starved ring Voltage-Controlled Oscillator (VCO) incorporating Leakage Control Transistors (LECTOR) for wireless IoT transceivers.",
    problem: "Conventional current-starved VCOs suffer from high subthreshold leakage currents in deep-submicron CMOS nodes, degrading battery life in duty-cycled wireless IoT sensor nodes.",
    contribution: "Co-designed the LECTOR-integrated ring oscillator topology, executed full-custom 90 nm CMOS physical layout and DRC/LVS verification, and evaluated phase noise and tuning range.",
    methodology: "Inserted self-controlled series PMOS/NMOS leakage control transistors between the pull-up and pull-down networks of each delay stage, increasing path resistance in standby states without sacrificing GHz oscillation swing.",
    tools: ["Cadence Virtuoso", "Spectre RF", "90 nm CMOS", "DRC / LVS"],
    results: "Achieved ~90% reduction in static power dissipation, total power consumption of just 95.47 µW, a wide 3.87–5.53 GHz tuning range, and a Figure-of-Merit of −145.5 dBc/Hz.",
    evidenceNote: "Published in IEEE ICCIT 2025",
    linkUrl: "https://github.com/IzayaRais/LECTOR-Based-CS-VCO-90nm-CMOS/blob/main/README.md",
    linkText: "View VCO Project & Paper Summary ↗"
  },
  {
    id: "proj-mux-benchmark",
    category: "vlsi",
    categoryLabel: "A. VLSI & Semiconductor Engineering",
    title: "Comparative Performance Benchmarking of 4:1 Multiplexers for ALU Subsystems",
    timeframe: "2024",
    badge: "9 Logic Families",
    overview: "Comprehensive circuit-level benchmarking of 9 distinct digital logic families implementing 4:1 multiplexer architectures for Arithmetic Logic Unit (ALU) data paths in 90 nm CMOS.",
    problem: "Selecting the optimal multiplexer topology for high-speed ALU data paths requires trading off full-swing voltage restoration, transistor count, delay, and Power-Delay Product (PDP).",
    contribution: "Simulated and compared 9 logic styles including Standard CMOS, Pass Transistor Logic (PTL), Transmission Gate Logic (TGL), and Gate Diffusion Input (GDI) across varying supply voltages and loads.",
    methodology: "Constructed matched schematic testbenches in 90 nm CMOS, measuring average power dissipation, worst-case propagation delay, and PDP across operating corners.",
    tools: ["Cadence Virtuoso", "Spectre", "90 nm CMOS"],
    results: "Quantified exact power, delay, and PDP trade-offs across all 9 logic families, establishing optimal topology selection guidelines for low-power vs. high-speed ALU stages.",
    evidenceNote: "Verified in Academic CV (Page 2)",
    linkUrl: "",
    linkText: ""
  },
  {
    id: "proj-verilog-fsm",
    category: "vlsi",
    categoryLabel: "A. VLSI & Semiconductor Engineering (RTL)",
    title: "Synchronous Sequence Detector & FSM Synthesis in Verilog HDL",
    timeframe: "2025",
    badge: "RTL & Gate-Level",
    overview: "Register-Transfer Level (RTL) modeling, synthesis, and waveform verification of synchronous Mealy and Moore Finite State Machine (FSM) sequence detectors.",
    problem: "Reliable digital communication and control subsystems require deterministic pattern recognition with zero false triggers across clock edge transitions and resets.",
    contribution: "Authored synthesizable Verilog HDL modules for both Mealy and Moore state machines alongside self-checking behavioral and gate-level testbenches.",
    methodology: "Simulated state transitions, setup/hold timing behavior, and bit-stream edge cases using Icarus Verilog, ModelSim, and GTKWave waveform inspection.",
    tools: ["Verilog HDL", "Icarus Verilog", "GTKWave", "ModelSim"],
    results: "Verified cycle-accurate sequence detection across Mealy and Moore architectures with complete testbench coverage.",
    evidenceNote: "Verified in Academic CV (Page 2)",
    linkUrl: "https://github.com/Tirthaxd",
    linkText: "GitHub Profile (@Tirthaxd) ↗"
  },
  {
    id: "proj-pcf-spr",
    category: "photonics",
    categoryLabel: "B. Photonics & Optical Engineering",
    title: "Gold-Coated D-Shaped PCF Surface Plasmon Resonance (SPR) Biosensor",
    timeframe: "2025 – 2026",
    badge: "Elsevier Results in Optics",
    overview: "Full-vector Finite Element Method (FEM) design and parametric optimization of an external-sensing D-shaped Photonic Crystal Fiber SPR biosensor for cancer cell and malaria detection.",
    problem: "Existing PCF-SPR biosensors frequently require internal microfluidic analyte infiltration into sub-micron air holes or complex multi-layer coatings that complicate practical fabrication.",
    contribution: "First author: conceived the 23-hole lattice modification (d₁ = 0.5d₂), executed all COMSOL Wave Optics parametric sweeps (Λ, d₁, d₂, t_Au, h), derived the polynomial calibration fit, and evaluated 6 cancer cell lines and 3 malaria phases.",
    methodology: "Resolved Maxwell's equations via vector FEM in COMSOL Multiphysics 6.0 (47,760 triangular elements) using Sellmeier silica dispersion and Drude–Lorentz gold permittivity.",
    tools: ["COMSOL Multiphysics 6.0", "Wave Optics FEM", "MATLAB", "LaTeX"],
    results: "Achieved 63,000 nm/RIU peak WS, 14,000 nm/RIU average WS (RI 1.35–1.41), 989.28 RIU⁻¹ AS, 1.59×10⁻⁶ RIU resolution, and 1422.12 RIU⁻¹ FOM, with ±5% fabrication tolerance.",
    evidenceNote: "Elsevier Results in Optics (Vol. 24, 101095)",
    linkUrl: "https://doi.org/10.1016/j.rio.2026.101095",
    linkText: "Read Elsevier Journal Paper ↗"
  },
  {
    id: "proj-power-etap",
    category: "power",
    categoryLabel: "C. Power & Electrical Engineering",
    title: "Simulation and Load Flow Study of a 5-Bus Power System Using ETAP and MATLAB",
    timeframe: "Undergraduate EEE",
    badge: "ETAP & MATLAB",
    overview: "Steady-state power network simulation, single-line diagram (SLD) modeling, and load-flow analysis of a 5-bus electrical power system using ETAP and MATLAB.",
    problem: "Multi-bus transmission and distribution networks require accurate load-flow convergence to verify bus voltage magnitudes, phase angles, real/reactive power losses, and branch loading.",
    contribution: "Constructed the 5-bus power network in ETAP and cross-verified load-flow calculations in MATLAB.",
    methodology: "Modeled generator, slack, load, and transmission line parameters in ETAP and MATLAB to evaluate bus voltage profiles and system losses.",
    tools: ["ETAP", "MATLAB", "Power Flow Analysis"],
    results: "Completed full 5-bus load-flow simulation and published project files on GitHub.",
    evidenceNote: "GitHub Repository",
    linkUrl: "https://github.com/Tirthaxd/Simulation-and-Load-Flow-Study-of-a-5-bus-power-system-using-ETAP-and-MATLAB",
    linkText: "View 5-Bus ETAP/MATLAB Repo on GitHub ↗"
  },
  {
    id: "proj-dsp-fft",
    category: "embedded",
    categoryLabel: "D. Embedded Systems, Signal Processing & Applied AI",
    title: "Voice Command Detection System Using FFT & Cross-Correlation in MATLAB",
    timeframe: "2024",
    badge: "MATLAB DSP",
    overview: "Digital signal processing pipeline for acoustic speech command recognition using Fast Fourier Transform (FFT) spectral signatures and time-lag cross-correlation.",
    problem: "Resource-constrained embedded and industrial control interfaces require lightweight, interpretable voice command classification without heavy cloud inference.",
    contribution: "Developed the complete MATLAB signal acquisition, pre-emphasis filtering, windowing, FFT spectral decomposition, and normalized cross-correlation matching pipeline.",
    methodology: "Extracted frequency-domain energy envelopes and cross-correlation peak coefficients to classify distinct spoken command templates under ambient noise.",
    tools: ["MATLAB", "FFT Spectral Analysis", "Cross-Correlation"],
    results: "Demonstrated reliable acoustic feature extraction and pattern classification across recorded command datasets.",
    evidenceNote: "GitHub Repository + Academic CV",
    linkUrl: "https://github.com/Tirthaxd/Voice-Command-Detection-System-Using-FFT-and-Cross-Correlation-in-MATLAB",
    linkText: "View Voice Command Repo on GitHub ↗"
  },
  {
    id: "proj-embedded-netlist",
    category: "embedded",
    categoryLabel: "D. Embedded Systems, Signal Processing & Applied AI",
    title: "Deep-Learning Schematic-to-Netlist Automation & Microcontroller Interfacing",
    timeframe: "2025 – 2026",
    badge: "IEEE QPAIN 2026 & Robotics",
    overview: "Combines deep-learning circuit schematic digitization (YOLOv8/v9, published in IEEE QPAIN 2026) with hands-on Arduino microcontroller interfacing, Proteus/OrCAD simulation, and LFR robotics hardware.",
    problem: "Bridging schematic capture, simulation, and physical microcontroller prototyping requires both automated netlist generation and reliable sensor-actuator interfacing.",
    contribution: "Co-authored the YOLOv8/YOLOv9 schematic-to-netlist pipeline (IEEE QPAIN 2026) and directed Arduino/microcontroller interfacing and PCB/SMT training modules as General Secretary of MIST Robotics Club.",
    methodology: "Trained object-detection models to recognize passive/active circuit symbols and node topology; designed and tested microcontroller sensor circuits in Proteus, PSpice, and hardware.",
    tools: ["Python", "YOLOv8 / YOLOv9", "Arduino", "Proteus", "OrCAD"],
    results: "Published in IEEE QPAIN 2026 (0.961 precision on current sources, 0.970 mAP on diodes) and mentored 200+ robotics participants.",
    evidenceNote: "Published in IEEE QPAIN 2026",
    linkUrl: "https://www.researchgate.net/publication/403952116_From_Schematics_to_Netlists_Deep_Learning_Based_Electrical_Circuit_Analysis",
    linkText: "View IEEE QPAIN 2026 Publication ↗"
  },
  {
    id: "proj-qw-led",
    category: "photonics",
    categoryLabel: "B. Photonics & Semiconductor TCAD",
    title: "Quantum Well LED Device Simulation Using Silvaco ATLAS",
    timeframe: "Undergraduate Research",
    badge: "Silvaco ATLAS TCAD",
    overview: "Numerical semiconductor device simulation and electro-optical characterization of a Quantum Well Light-Emitting Diode (QW-LED) using Silvaco ATLAS.",
    problem: "Optimizing carrier confinement, radiative recombination, and internal quantum efficiency in heterostructure LEDs requires accurate drift-diffusion and quantum-well TCAD modeling.",
    contribution: "Co-authored the Silvaco ATLAS simulation study analyzing energy band diagrams, radiative recombination rates, and I–V / optical output characteristics.",
    methodology: "Defined multi-layer semiconductor heterostructures in Silvaco ATLAS DeckBuild and evaluated carrier transport and photon emission profiles.",
    tools: ["Silvaco ATLAS", "TCAD", "Optoelectronics"],
    results: "Documented complete QW-LED simulation report and DeckBuild results on GitHub.",
    evidenceNote: "GitHub Repository",
    linkUrl: "https://github.com/Tirthaxd/QW_LED_RAISUL_TIRTHA",
    linkText: "View QW-LED Repo on GitHub ↗"
  },
  {
    id: "proj-smartnest",
    category: "embedded",
    categoryLabel: "D. Embedded Systems, Signal Processing & Applied AI",
    title: "SmartNest: Temperature, Light, and Motion Automation",
    timeframe: "Embedded Systems",
    badge: "IoT & Automation",
    overview: "Multi-sensor embedded automation system integrating temperature, ambient light, and motion sensing for smart environmental control.",
    problem: "Manual lighting and climate control systems waste energy when rooms are unoccupied or ambient daylight is sufficient.",
    contribution: "Designed and implemented the sensor-fusion control logic and hardware automation workflow.",
    methodology: "Combined temperature, LDR/light, and PIR motion sensor inputs with microcontroller threshold logic to automate actuator responses.",
    tools: ["Embedded C / Arduino", "Sensors", "Automation"],
    results: "Published complete SmartNest project files on GitHub.",
    evidenceNote: "GitHub Repository",
    linkUrl: "https://github.com/Tirthaxd/SmartNest-Temperature-Light-and-Motion-Automation",
    linkText: "View SmartNest Repo on GitHub ↗"
  },
  {
    id: "proj-noise-suppression",
    category: "embedded",
    categoryLabel: "D. Embedded Systems, Signal Processing & Applied AI",
    title: "Noise Suppression in Speech Recordings Using Auto-Correlation in MATLAB",
    timeframe: "DSP Project",
    badge: "MATLAB Audio DSP",
    overview: "Auto-correlation-based speech enhancement pipeline designed to suppress broadband white noise in real-life cafeteria and construction-site recordings.",
    problem: "Real-world speech recordings captured in noisy public or industrial environments suffer severe SNR degradation.",
    contribution: "Implemented an auto-correlation filtering algorithm in MATLAB to separate periodic voiced speech components from uncorrelated white noise.",
    methodology: "Applied time-domain auto-correlation analysis and spectral visualization to benchmark clean vs. noisy audio recovery.",
    tools: ["MATLAB", "Auto-Correlation", "Speech DSP"],
    results: "Successfully isolated clean speech from cafeteria and construction-site noise; code and audio evaluations hosted on GitHub.",
    evidenceNote: "GitHub Repository",
    linkUrl: "https://github.com/Tirthaxd/Noise-Suppression-in-Speech-Recordings-Using-Auto-Correlation-in-MATLAB-",
    linkText: "View Noise Suppression Repo on GitHub ↗"
  },
  {
    id: "proj-tdm-audio",
    category: "embedded",
    categoryLabel: "D. Embedded Systems, Signal Processing & Applied AI",
    title: "Time-Division Multiplexing (TDM) & Bangla Word Audio Analysis in MATLAB",
    timeframe: "DSP & Communications",
    badge: "MATLAB Comms & DSP",
    overview: "Two-part MATLAB signal processing suite covering Time-Division Multiplexing (TDM) of real-life signals and Fourier/correlation discrimination of spoken Bangla words ('chaar' vs. 'tiin').",
    problem: "Demonstrating practical multi-channel signal multiplexing and phonetic word classification using interpretable time-frequency features.",
    contribution: "Built MATLAB TDM multiplexing/demultiplexing pipelines and Fourier spectral + cross-correlation classifiers for distinctive Bangla spoken digits.",
    methodology: "Sampled and interleaved real-life audio channels via TDM; computed FFT spectra and correlation signatures to distinguish 'chaar' and 'tiin'.",
    tools: ["MATLAB", "TDM", "Fourier Analysis", "Cross-Correlation"],
    results: "Published both MATLAB implementations and signal evaluations on GitHub.",
    evidenceNote: "GitHub Repositories",
    linkUrl: "https://github.com/Tirthaxd/Time-Division-Multiplexing-with-Real-life-signals",
    linkText: "View TDM Signals Repo on GitHub ↗"
  }
];

// 5. Evidence-Backed Technical Skills Store
const SKILLS_DATA = [
  {
    category: "Semiconductor & VLSI Engineering",
    items: [
      { name: "Cadence Virtuoso (Schematic & Layout XL)", tier: "Research & Project Proven", proof: "90nm CMOS 3:1 CLB & LECTOR CS-VCO (IEEE ICCIT 2025)" },
      { name: "Spectre & Physical Verification (DRC / LVS)", tier: "Research & Project Proven", proof: "DRC/LVS clean 90nm CLB & VCO + Ulkasemi Training" },
      { name: "Standard Cell ASIC Flow (CTS, STA, Routing)", tier: "Industrial Training Exposure", proof: "Neural Semiconductor & Ulkasemi Attachment (May 2025)" },
      { name: "Microwind & Dsch2", tier: "Working Coursework Knowledge", proof: "CMOS layout & logic-level coursework verification" }
    ]
  },
  {
    category: "Photonics & Optical Engineering",
    items: [
      { name: "COMSOL Multiphysics 6.0 (Wave Optics & RF)", tier: "Research & Project Proven", proof: "1st-Author Elsevier Results in Optics PCF-SPR Paper" },
      { name: "Full-Vector Finite Element Method (FEM)", tier: "Research & Project Proven", proof: "47,760-element modal dispersion & PML analysis" },
      { name: "Plasmonic Biosensing (PCF-SPR)", tier: "Research & Project Proven", proof: "63,000 nm/RIU sensor for cancer & malaria detection" }
    ]
  },
  {
    category: "RTL, Power, Embedded & Computational",
    items: [
      { name: "Verilog HDL, ModelSim & Icarus Verilog / GTKWave", tier: "Research & Project Proven", proof: "Synchronous Mealy/Moore FSM Sequence Detector" },
      { name: "Python (NumPy, SciPy, YOLOv8/v9) & MATLAB", tier: "Research & Project Proven", proof: "IEEE QPAIN 2026, ECCE 2025 & FFT Voice DSP" },
      { name: "ETAP, PSpice, OrCAD & Proteus", tier: "Working Coursework Knowledge", proof: "Power system & circuit simulation (CV Page 3)" },
      { name: "SMT Assembly & PCB Quality Assurance", tier: "Industrial Training Exposure", proof: "Walton Hi-Tech Industries PLC Attachment (June 2025)" }
    ]
  }
];

// 6. Leadership Store
const LEADERSHIP_DATA = [
  {
    role: "Chapter Chair & Founding Member",
    org: "IEEE Electron Devices Society (EDS), MIST Student Branch Chapter",
    period: "Aug. 2025 – 2026",
    category: "Executive Leadership",
    badge: "Verified via Poster & HOD LOR",
    description: "Organized technical seminars, hands-on semiconductor and VLSI workshops, and lectures for undergraduate students and researchers.",
    impact: "Commended in official Letter of Recommendation by Brig Gen K M Mustafizur Rahman (Head of EECE, MIST).",
    certKey: "eds_chair"
  },
  {
    role: "General Secretary (Presidency Panel)",
    org: "MIST Robotics Club",
    period: "Jun. 2025 – 2026",
    category: "Executive Leadership",
    badge: "Verified via Presidential Panel Poster",
    description: "Directed club activities, coordinated training modules, and mentored students in microcontroller interfacing and circuit design.",
    impact: "Led institute-wide robotics training and national competition readiness.",
    certKey: "mrc_gs_poster"
  },
  {
    role: "Treasurer",
    org: "IEEE MIST Student Branch",
    period: "Jul. 2025 – 2026",
    category: "Executive Leadership",
    badge: "Verified via ExComm Poster & HOD LOR",
    description: "Managed event budgeting and financial auditing for departmental workshops, technical symposiums, and outreach events.",
    impact: "Endorsed by Head of EECE Department for strategic thinking and operational efficiency.",
    certKey: "ieee_treasurer_poster"
  },
  {
    role: "Segment Organizing Lead (LFR) & Core Organizer",
    org: "ROBOLUTION 2025 (National Robotics Festival, MIST)",
    period: "27–28 Nov. 2025",
    category: "Technical Organizations",
    badge: "Verified via HOD LOR (2,000+ Participants)",
    description: "Led LFR track design and evaluation for 53 national teams (200+ participants) and coordinated festival logistics and sponsor outreach across 12 segments (2,000+ participants).",
    impact: "Commended in official Letter of Recommendation by Brig Gen K M Mustafizur Rahman, Head of EECE, MIST.",
    certKey: "robolution_lor"
  },
  {
    role: "Conference Ambassador",
    org: "IEEE Bangladesh Section Conferences 2025",
    period: "2025",
    category: "Technical Organizations",
    badge: "Certified by IEEE BDS Chair",
    description: "Official Ambassador for IEEE Bangladesh Section Conferences 2025 (ICCIT, BECITHCON, PEEIACON, SPICSCON, RAAICON, WIECON-ECE).",
    impact: "Awarded Certificate of Appreciation by Prof. Dr. Celia Shahnaz & Prof. Dr. M. I. H. Bhuiyan.",
    certKey: "ieee_bds_ca"
  },
  {
    role: "Campus Ambassador",
    org: "ULKASEMI Pvt. Limited",
    period: "2025",
    category: "Technical Organizations",
    badge: "Featured on Official Ulkasemi Page",
    description: "Connected MIST EEE students with Ulkasemi's VLSI engineering programs, industrial training, and semiconductor career pathways.",
    impact: "Featured in Ulkasemi Campus Ambassador Onboarding 2025 official announcement.",
    certKey: "ulkasemi_ambassador"
  },
  {
    role: "Outstanding Volunteer",
    org: "6th International Conference ICEEICT 2024, MIST",
    period: "2024",
    category: "Volunteering & Outreach",
    badge: "Certified Outstanding Volunteer",
    description: "Supported international conference session management and technical operations at MIST.",
    impact: "Awarded Certificate of Appreciation by Patron & Conference Chair.",
    certKey: "iceeict"
  }
];

// =====================================================================
// PAGE SWITCHING & NAVIGATION (GOOGLE SITES MULTI-PAGE EXPERIENCE)
// =====================================================================
const PAGE_KEYS = ['about', 'cv', 'publications', 'certificates', 'contact'];
let currentSitePage = 'cv';
let allPagesMode = false;

function switchSitePage(pageKey) {
  currentSitePage = pageKey;
  try { history.replaceState(null, '', '#' + pageKey); } catch (e) {}
  allPagesMode = false;
  const modeBtn = document.getElementById('allPagesModeBtn');
  if (modeBtn) modeBtn.innerHTML = '<span>View: Tabbed</span>';

  PAGE_KEYS.forEach(k => {
    const view = document.getElementById('pageView_' + k);
    const topBtn = document.getElementById('topNav_' + k);
    const subPill = document.getElementById('subPill_' + k);

    if (view) {
      if (k === pageKey) {
        view.classList.remove('hidden');
      } else {
        view.classList.add('hidden');
      }
    }
    if (topBtn) {
      if (k === pageKey) {
        topBtn.classList.add('nav-tab-active');
      } else {
        topBtn.classList.remove('nav-tab-active');
      }
    }
    if (subPill) {
      if (k === pageKey) {
        subPill.className = "px-3 py-1 rounded-full bg-[#5BC0EB] text-charcoal-950 font-bold transition-colors";
      } else {
        subPill.className = "px-3 py-1 rounded-full bg-white/10 text-slate-300 hover:bg-white/20 transition-colors";
      }
    }
  });

  if (pageKey === 'publications') {
    setTimeout(() => renderResearchChart(currentDatasetKey), 60);
  }
}

function toggleAllPagesMode() {
  allPagesMode = !allPagesMode;
  const modeBtn = document.getElementById('allPagesModeBtn');
  if (allPagesMode) {
    PAGE_KEYS.forEach(k => {
      const view = document.getElementById('pageView_' + k);
      if (view) view.classList.remove('hidden');
    });
    if (modeBtn) modeBtn.innerHTML = '<span>View: All Pages</span>';
    setTimeout(() => renderResearchChart(currentDatasetKey), 60);
    showToast("Showing all 5 pages in continuous scroll mode");
  } else {
    switchSitePage(currentSitePage);
    showToast("Switched to tabbed page mode");
  }
}

// Site-Wide Search
function toggleSearchBar() {
  const bar = document.getElementById('siteSearchBar');
  bar.classList.toggle('hidden');
  if (!bar.classList.contains('hidden')) {
    document.getElementById('siteSearchInput').focus();
  }
}

function handleSiteSearch(query) {
  const resBox = document.getElementById('siteSearchResults');
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    resBox.classList.add('hidden');
    return;
  }
  const index = [
    { title: "Intern (Instrument–E+H), Hayati Soft Corporation (Goni Group)", page: "cv", snippet: "Nov 2026 – Present • ERP Management, Project Management, Endress+Hauser SFDC & Instrumentation Quotations" },
    { title: "B.Sc. in EEE, MIST (CGPA 3.78/4.00, Two-Time Dean's List Awardee)", page: "cv", snippet: "Educational Qualifications • Military Institute of Science and Technology" },
    { title: "First-Author Paper: Gold-Coated D-Shaped PCF-SPR Sensor (Elsevier Results in Optics)", page: "publications", snippet: "63,000 nm/RIU WS, 1422.12 FOM, Cancer & Malaria detection, COMSOL FEM" },
    { title: "IEEE ICCIT 2025: Low-Power LECTOR-Based Current-Starved VCO in 90 nm CMOS", page: "publications", snippet: "90% static power reduction, 95.47 µW, 3.87–5.53 GHz tuning range" },
    { title: "IEEE QPAIN 2026: From Schematics to Netlists (YOLOv8/YOLOv9)", page: "publications", snippet: "Deep learning electrical schematic digitization" },
    { title: "IEEE ECCE 2025: Depth-PVT Vision Transformer", page: "publications", snippet: "Channel attention monocular depth estimation" },
    { title: "Full-Custom 3:1 Configurable Logic Block (CLB) in 90 nm CMOS", page: "publications", snippet: "Cadence Virtuoso Layout XL, Spectre, DRC & LVS clean" },
    { title: "Industrial Training: Neural Semiconductor, Ulkasemi & Walton Hi-Tech", page: "cv", snippet: "IC Physical Design, DRC/LVS, CTS, STA, SMT PCB Assembly" },
    { title: "Leadership: Chair (IEEE EDS), General Secretary (MIST Robotics), Treasurer (IEEE MIST SB)", page: "cv", snippet: "Executive appointments & Robolution 2025 LFR Lead" },
    { title: "Certificates & HOD Letter of Recommendation", page: "certificates", snippet: "Dean's List (2 certificates), MRC General Secretary poster, DU Photonics 1st Place, IEEE BDS Ambassador, ICEEICT" }
  ];
  const matches = index.filter(item => item.title.toLowerCase().includes(q) || item.snippet.toLowerCase().includes(q));
  resBox.classList.remove('hidden');
  if (matches.length === 0) {
    resBox.innerHTML = `<div class="text-slate-400">No matching entries found for "${query}".</div>`;
  } else {
    resBox.innerHTML = matches.map(m => `
      <button onclick="switchSitePage('${m.page}'); toggleSearchBar();" class="block w-full text-left p-2 rounded hover:bg-white/10 transition-colors">
        <div class="font-semibold text-sky-300">${m.title}</div>
        <div class="text-[11px] text-slate-400">${m.snippet}</div>
      </button>
    `).join('');
  }
}

// Theme Toggle
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.classList.toggle('dark');
  try {
    localStorage.setItem('anindya_portfolio_theme', isDark ? 'dark' : 'light');
  } catch (e) {}
  if (researchChartInstance) {
    renderResearchChart(currentDatasetKey);
  }
}

function toggleMobileMenu() {
  document.getElementById('mobileMenuDrawer').classList.toggle('hidden');
}
function closeMobileMenu() {
  document.getElementById('mobileMenuDrawer').classList.add('hidden');
}

// Journal Status Toggle
function setJournalStatusMode(mode) {
  const badge = document.getElementById('journalStatusBadge');
  const timeline = document.getElementById('journalTimelineText');
  const btnPub = document.getElementById('statusBtnPublished');
  const btnRev = document.getElementById('statusBtnReview');

  if (mode === 'review') {
    badge.className = "px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300";
    badge.textContent = "⏳ Status: Under Review — Submitted May 2025";
    timeline.textContent = "Results in Optics (Elsevier) • Status: Under Review (Submitted May 2025)";
    btnRev.className = "px-2.5 py-1 rounded bg-amber-600 text-white font-medium";
    btnPub.className = "px-2.5 py-1 rounded text-slate-600 dark:text-slate-300";
    showToast("Journal status displayed as 'Under Review (Submitted May 2025)'");
  } else {
    badge.className = "px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300";
    badge.textContent = "✓ Published Open Access (Vol. 24, Art. 101095)";
    timeline.textContent = "Results in Optics (Elsevier, ScienceDirect) • Vol. 24, Art. 101095, 2026 • DOI: 10.1016/j.rio.2026.101095";
    btnPub.className = "px-2.5 py-1 rounded bg-charcoal-900 text-white dark:bg-blue-600 font-medium";
    btnRev.className = "px-2.5 py-1 rounded text-slate-600 dark:text-slate-300";
    showToast("Journal status displayed as Published (Vol. 24, Art. 101095)");
  }
}

// Paper Figure Switcher
function selectPaperFigure(idx) {
  activePaperFigIdx = idx;
  const fig = PAPER_FIGURES[idx];
  document.getElementById('activePaperFigImg').src = fig.src;
  document.getElementById('activePaperFigCaption').textContent = fig.caption;
  for (let i = 0; i < PAPER_FIGURES.length; i++) {
    const tab = document.getElementById('figTab' + i);
    if (i === idx) {
      tab.className = "px-2 py-0.5 rounded bg-charcoal-900 text-white dark:bg-blue-600";
    } else {
      tab.className = "px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700";
    }
  }
}
function openActivePaperFigureLightbox() {
  const fig = PAPER_FIGURES[activePaperFigIdx];
  openLightbox(fig.src, fig.title, fig.caption);
}

// Chart.js Interactive Research Visualization
let researchChartInstance = null;
let currentDatasetKey = 'ri';

function switchResearchDataset(key) {
  currentDatasetKey = key;
  const ds = RESEARCH_DATASETS[key];
  document.getElementById('researchChartTitle').textContent = ds.title;

  ['ri', 'cancer', 'malaria'].forEach(k => {
    const btn = document.getElementById('dsBtn_' + k);
    if (!btn) return;
    btn.className = k === key
      ? "px-3 py-1.5 rounded bg-charcoal-900 text-white dark:bg-blue-600 font-medium"
      : "px-3 py-1.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700";
  });

  const thead = document.getElementById('researchTableHead');
  const tbody = document.getElementById('researchTableBody');
  thead.innerHTML = `<tr>${ds.headers.map(h => `<th class="px-2.5 py-1.5 border-b border-slate-200 dark:border-slate-700">${h}</th>`).join('')}</tr>`;
  tbody.innerHTML = ds.rows.map(r => `<tr>${r.map((c, i) => `<td class="px-2.5 py-1.5 ${i === 0 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-300'}">${c}</td>`).join('')}</tr>`).join('');

  renderResearchChart(key);
}

function renderResearchChart(key) {
  const ctx = document.getElementById('researchChartCanvas');
  if (!ctx || typeof Chart === 'undefined') return;
  const ds = RESEARCH_DATASETS[key];
  const isDark = document.documentElement.classList.contains('dark');
  const textColor = isDark ? '#cbd5e1' : '#334155';
  const gridColor = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(148, 163, 184, 0.25)';

  if (researchChartInstance) {
    researchChartInstance.destroy();
  }

  const secondSeriesData = key === 'cancer' ? ds.shifts : ds.resLambda;
  const secondSeriesLabel = key === 'cancer' ? 'Resonance Shift Δλ (nm)' : 'Resonance Wavelength λ_res (nm)';

  researchChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ds.labels,
      datasets: [
        {
          type: 'bar',
          label: 'Wavelength Sensitivity WS (nm/RIU)',
          data: ds.ws,
          backgroundColor: isDark ? 'rgba(96, 165, 250, 0.75)' : 'rgba(29, 78, 216, 0.82)',
          borderRadius: 4,
          yAxisID: 'y'
        },
        {
          type: 'line',
          label: secondSeriesLabel,
          data: secondSeriesData,
          borderColor: '#8B1E1E',
          backgroundColor: '#8B1E1E',
          borderWidth: 2.5,
          pointRadius: 4,
          tension: 0.25,
          yAxisID: 'y1'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { labels: { color: textColor, font: { family: 'JetBrains Mono', size: 10 } } }
      },
      scales: {
        x: { ticks: { color: textColor, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: gridColor } },
        y: { type: 'linear', position: 'left', ticks: { color: textColor, font: { family: 'JetBrains Mono', size: 10 } }, grid: { color: gridColor } },
        y1: { type: 'linear', position: 'right', ticks: { color: '#8B1E1E', font: { family: 'JetBrains Mono', size: 10 } }, grid: { drawOnChartArea: false } }
      }
    }
  });
}

function updateCalibrationSim(val) {
  const na = parseFloat(val);
  if (isNaN(na)) return;
  document.getElementById('simRiValue').textContent = na.toFixed(3) + " RIU";
  const lambdaFit = 235052.61995 - 345607.14286 * na + 127380.95238 * (na * na);
  document.getElementById('simLambdaOut').textContent = lambdaFit.toFixed(1) + " nm";

  const bioRefs = [
    { ri: 1.360, name: "Normal Skin (Basal) [1.360]" },
    { ri: 1.368, name: "Normal Cervical (HeLa) [1.368]" },
    { ri: 1.373, name: "Malaria Schizont RBC [1.373]" },
    { ri: 1.376, name: "Normal Blood (Jurkat) [1.376]" },
    { ri: 1.380, name: "Cancerous Skin (Basal) [1.380]" },
    { ri: 1.383, name: "Malaria Trophozoite RBC [1.383]" },
    { ri: 1.385, name: "Normal Breast (MDA-MB-231) [1.385]" },
    { ri: 1.390, name: "Cancerous Blood (Jurkat) [1.390]" },
    { ri: 1.392, name: "Cancerous Cervical (HeLa) [1.392]" },
    { ri: 1.395, name: "Cancerous Adrenal (PC12) / Malaria Ring [1.395]" },
    { ri: 1.399, name: "Cancerous Breast (MDA-MB-231) [1.399]" },
    { ri: 1.401, name: "Cancerous Breast (MCF-7) [1.401]" },
    { ri: 1.402, name: "Healthy Normal RBC [1.402]" }
  ];
  let best = bioRefs[0];
  let minDiff = Math.abs(na - best.ri);
  for (const b of bioRefs) {
    const d = Math.abs(na - b.ri);
    if (d < minDiff) {
      minDiff = d;
      best = b;
    }
  }
  document.getElementById('simBioMatch').textContent = best.name;
}

// Projects Filtering
function filterProjects(cat) {
  ['all', 'vlsi', 'photonics', 'power', 'embedded'].forEach(c => {
    const btn = document.getElementById('projTab_' + c);
    if (!btn) return;
    btn.className = c === cat
      ? "px-3 py-1.5 rounded bg-charcoal-900 text-white dark:bg-blue-600"
      : "px-3 py-1.5 rounded bg-slate-100 dark:bg-slate-800";
  });

  const grid = document.getElementById('projectsGrid');
  const list = cat === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter(p => p.category === cat);
  grid.innerHTML = list.map(p => `
    <article class="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900 p-5 flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-xs font-mono role-blue font-semibold">${p.categoryLabel}</span>
          <span class="text-xs font-mono text-slate-500">${p.timeframe}</span>
        </div>
        <h3 class="text-base font-bold text-slate-900 dark:text-white">${p.title}</h3>
        <p class="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${p.overview}</p>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${p.tools.map(t => `<span class="px-2 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-mono">${t}</span>`).join('')}
        </div>
      </div>
      <div class="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono">
        <span class="text-slate-500">${p.badge}</span>
        <div class="flex items-center gap-3">
          ${p.linkUrl ? `<a href="${p.linkUrl}" target="_blank" rel="noopener noreferrer" class="text-[#8B1E1E] dark:text-red-400 hover:underline font-semibold">Repo / Paper ↗</a>` : ''}
          <button onclick="openProjectModal('${p.id}')" class="role-blue hover:underline font-semibold">Case Study →</button>
        </div>
      </div>
    </article>
  `).join('');
}

function openProjectModal(projId) {
  const p = PROJECTS_DATA.find(item => item.id === projId);
  if (!p) return;
  document.getElementById('modalProjCategory').textContent = p.categoryLabel;
  document.getElementById('modalProjTitle').textContent = p.title;
  document.getElementById('modalProjTime').textContent = `${p.timeframe} • ${p.badge}`;

  document.getElementById('modalProjBody').innerHTML = `
    <div class="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <div class="font-bold text-slate-900 dark:text-white text-xs uppercase font-mono">1. Project Overview</div>
      <p class="mt-1">${p.overview}</p>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div class="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <div class="font-bold text-slate-900 dark:text-white text-xs uppercase font-mono">2. Problem Statement</div>
        <p class="mt-1 text-xs">${p.problem}</p>
      </div>
      <div class="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
        <div class="font-bold text-slate-900 dark:text-white text-xs uppercase font-mono">3. My Specific Contribution</div>
        <p class="mt-1 text-xs">${p.contribution}</p>
      </div>
    </div>
    <div class="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <div class="font-bold text-slate-900 dark:text-white text-xs uppercase font-mono">4. Technical Methodology</div>
      <p class="mt-1 text-xs">${p.methodology}</p>
    </div>
    <div class="p-3.5 rounded-lg bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
      <div class="font-bold role-blue text-xs uppercase font-mono">5. Results &amp; Achievements</div>
      <p class="mt-1 text-xs">${p.results}</p>
    </div>
    ${p.linkUrl ? `<div><a href="${p.linkUrl}" target="_blank" rel="noopener noreferrer" class="inline-block px-4 py-2 rounded bg-blue-600 text-white text-xs font-mono font-semibold">${p.linkText}</a></div>` : ''}
  `;
  document.getElementById('projectModal').classList.remove('hidden');
}
function closeProjectModal() {
  document.getElementById('projectModal').classList.add('hidden');
}

// Skills Matrix
function filterSkills(tierFilter) {
  const container = document.getElementById('skillsMatrixContainer');
  container.innerHTML = SKILLS_DATA.map(group => {
    const items = tierFilter === 'all' ? group.items : group.items.filter(i => i.tier === tierFilter);
    if (!items.length) return '';
    return `
      <div class="p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900 space-y-2.5">
        <h3 class="text-xs font-bold uppercase font-mono text-[#8B1E1E] dark:text-red-400">${group.category}</h3>
        <ul class="space-y-2 text-xs">
          ${items.map(item => `
            <li class="border-l-2 border-blue-500 pl-2.5">
              <div class="font-semibold text-slate-900 dark:text-white">${item.name}</div>
              <div class="text-[11px] font-mono text-slate-500">${item.tier} • ${item.proof}</div>
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }).join('');
}

// Leadership Filter
function filterLeadership(cat) {
  const list = cat === 'all' ? LEADERSHIP_DATA : LEADERSHIP_DATA.filter(l => l.category === cat);
  const grid = document.getElementById('leadershipGrid');
  grid.innerHTML = list.map(item => `
    <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 flex flex-col justify-between space-y-3">
      <div>
        <div class="flex justify-between items-baseline gap-2">
          <h3 class="text-sm font-bold text-slate-900 dark:text-white">${item.role}</h3>
          <span class="text-xs font-mono role-blue">${item.period}</span>
        </div>
        <p class="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">${item.org}</p>
        <p class="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">${item.description}</p>
      </div>
      <div class="pt-2 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-[11px] font-mono">
        <span class="text-emerald-700 dark:text-emerald-400">✓ ${item.badge}</span>
        ${item.certKey ? `<button onclick="openLightboxByKey('${item.certKey}')" class="role-blue underline">View Evidence ↗</button>` : ''}
      </div>
    </div>
  `).join('');
}

// CV Page Switchers
const CV_PAGE_SRCS = {
  1: ASSET_MAP.cv1,
  2: ASSET_MAP.cv2,
  3: ASSET_MAP.cv3
};
function setInlineCvPage(pg) {
  document.getElementById('inlineCvPageImg').src = CV_PAGE_SRCS[pg];
  [1, 2, 3].forEach(n => {
    const b = document.getElementById('cvPgBtn' + n);
    b.className = n === pg
      ? "px-3 py-1 rounded bg-charcoal-900 text-white dark:bg-blue-600"
      : "px-3 py-1 rounded bg-slate-100 dark:bg-slate-800";
  });
}
function openDocumentCenter(tab) {
  document.getElementById('docCenterModal').classList.remove('hidden');
  setModalCvPage(1);
}
function closeDocumentCenter() {
  document.getElementById('docCenterModal').classList.add('hidden');
}
function setModalCvPage(pg) {
  document.getElementById('modalCvImg').src = CV_PAGE_SRCS[pg];
  [1, 2, 3].forEach(n => {
    const b = document.getElementById('modalCvBtn' + n);
    b.className = n === pg
      ? "px-2.5 py-1 rounded bg-charcoal-900 text-white dark:bg-blue-600"
      : "px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800";
  });
}

// Lightbox
function openLightbox(src, title, meta) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxTitle').textContent = title || 'Document Preview';
  document.getElementById('lightboxMeta').textContent = meta || '';
  document.getElementById('lightboxModal').classList.remove('hidden');
}
function closeLightbox() {
  document.getElementById('lightboxModal').classList.add('hidden');
}

// CMS Modal (Supports Job/Internship, Publication, and Project updates)
const CUSTOM_JOBS_DATA = [];
const CUSTOM_PUBS_DATA = [];

// Contact Form
let lastFormattedInquiry = "";
function handleContactSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const org = document.getElementById('senderOrg').value.trim() || "Not specified";
  const cat = document.getElementById('inquiryType').value;
  const msg = document.getElementById('senderMessage').value.trim();

  const subject = `[Portfolio Inquiry: ${cat}] from ${name}`;
  const body = `To: Anindya Chanda Tirtha (anindyatirtha5@gmail.com)\nFrom: ${name} (${email})\nOrganization: ${org}\nCategory: ${cat}\n----------------------------------------\n\n${msg}`;
  lastFormattedInquiry = body;

  document.getElementById('contactPreviewText').textContent = body;
  document.getElementById('contactMailtoLink').href = `mailto:anindyatirtha5@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('contactConfirmationBox').classList.remove('hidden');
  showToast("Inquiry formatted for anindyatirtha5@gmail.com");
}
function copyFormattedInquiry() {
  if (lastFormattedInquiry) copyText(lastFormattedInquiry, "Inquiry text copied");
}

function copyBibtex(key) {
  if (BIBTEX_STORE[key]) copyText(BIBTEX_STORE[key], "BibTeX citation copied!");
}

function copyText(text, toastMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(toastMsg)).catch(() => fallbackCopy(text, toastMsg));
  } else {
    fallbackCopy(text, toastMsg);
  }
}
function fallbackCopy(text, toastMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(toastMsg || "Copied");
  } catch (e) {}
  document.body.removeChild(ta);
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  document.getElementById('toastMessageText').textContent = msg;
  toast.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3200);
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
    closeLightbox();
    closeDocumentCenter();
  }
});

window.addEventListener('DOMContentLoaded', () => {
  try {
    const savedTheme = localStorage.getItem('anindya_portfolio_theme');
    if (savedTheme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}

  filterProjects('all');
  filterSkills('all');
  filterLeadership('all');
  switchResearchDataset('ri');
  updateCalibrationSim(1.385);
  // Open the page named in the URL hash (e.g. #publications), otherwise the CV page
  const fromHash = (location.hash || '').replace('#', '');
  switchSitePage(PAGE_KEYS.includes(fromHash) ? fromHash : 'cv');
});

window.addEventListener('hashchange', () => {
  const k = (location.hash || '').replace('#', '');
  if (PAGE_KEYS.includes(k) && k !== currentSitePage) switchSitePage(k);
});
