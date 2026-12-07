// Single source of truth for the website AND the CV.
// Edit content here; both / and /cv update automatically.
// `hidden: true` = draft, not rendered.  `cv: true` = also printed on the CV.

export const profile = {
  name: 'Đỗ Chí Hải',
  nameAscii: 'Do Chi Hai',
  handle: 'TheNameisSea',
  headline: 'Computer Science student · AI / ML engineer',
  tagline:
    'I build machine-learning systems end to end: deepfake-voice detection, LLM document search, vision models for robot arms, gene-expression classifiers and neural surrogates for simulation. Co-first author of a paper under review at ICLR 2027.',
  status: 'Open to AI / ML internships · Hanoi or remote',
  location: 'Hanoi, Vietnam',
  email: 'chihaido06@gmail.com',
  emailSchool: '24hai.dc@vinuni.edu.vn',
  phone: '(+84) 862 003 384', // shown on the CV only
  english: 'IELTS 8.0',
  links: {
    website: 'https://chihai.vercel.app',
    github: 'https://github.com/TheNameisSea',
    linkedin: 'https://www.linkedin.com/in/do-chi-hai/',
  },
  about: [
    'I am a third-year Computer Science student at VinUniversity and a research assistant on campus. I like taking a model from data to something people can use. That has meant detecting cloned voices in live video calls, getting LLMs to answer only from the documents they were given, and finding where vision models break when a robot’s camera moves.',
    'My research covers deep learning for scientific data (indoor airflow, two-phase boiling, battery heat), ML for medical data, and interpretability for large language models, where I adapt sparse autoencoders and probes to the question we are asking of the model.',
    'Outside ML I do cybersecurity: CTFs, Kali Linux, and tools like nmap, Wireshark, Burp Suite and Metasploit.',
  ],
  interests: [
    'LLMs, retrieval & interpretability',
    'Speech & deepfake detection',
    'Computer vision',
    'ML for healthcare',
    'Scientific ML',
    'Cybersecurity',
  ],
};

export type Experience = {
  role: string;
  org: string;
  unit?: string;
  start: string;
  end: string;
  location?: string;
  summary: string;
  bullets: string[];
  cvBullets?: string[]; // shorter list for the one-page CV (defaults to bullets)
  tags: string[];
  links?: { label: string; href: string }[];
  hidden?: boolean;
};

export const experience: Experience[] = [
  {
    role: 'Research Assistant',
    org: 'VinUniversity',
    unit: 'Center for Environmental Intelligence (CEI)',
    start: '2025',
    end: 'Present',
    location: 'Hanoi',
    summary: 'Deep-learning surrogates that predict 3D indoor airflow in place of slow CFD simulation.',
    bullets: [
      'Co-first author of LGO, a plug-in local geometry branch for neural operators that predict 3D indoor airflow (velocity and temperature) from a room’s geometry and boundary conditions. Under review at ICLR 2027.',
      'Adding LGO improved accuracy for every host model we tested (Geom-DeepONet, a cross-attention operator and a graph-kernel operator), with the largest gains on unseen room layouts.',
      'LGO is zero-initialised, so each hybrid starts identical to its host and only learns what the host is missing.',
      'Built the CFD data-generation pipeline and released the indoor airflow dataset publicly.',
    ],
    cvBullets: [
      'Co-first author of LGO, a plug-in local geometry branch for neural operators that predict 3D indoor airflow from room geometry and boundary conditions (under review, ICLR 2027).',
      'LGO improved every host model tested (Geom-DeepONet, cross-attention, graph-kernel), most on unseen room layouts.',
      'Built the CFD data-generation pipeline and released the dataset publicly.',
    ],
    tags: ['PyTorch', 'Neural operators', 'Point clouds', 'Data pipelines'],
    links: [
      { label: 'Code', href: 'https://github.com/TheNameisSea/lgo-indoor-airflow' },
      { label: 'Dataset', href: 'https://doi.org/10.5281/zenodo.22955315' },
    ],
  },
  {
    role: 'Research Assistant',
    org: 'VinUniversity',
    unit: 'Center for Materials Innovation & Technology (CMIT)',
    start: '2026',
    end: 'Present',
    location: 'Hanoi',
    summary:
      'AI/ML virtual sensing for battery thermal monitoring: reconstructing a battery’s full temperature field from a few physical sensors.',
    bullets: [
      'Develop a virtual-sensing framework that reconstructs a battery’s spatial temperature field from simulation data and sparse physical sensor measurements.',
      'Process battery thermal simulation datasets and build the training and testing pipelines.',
      'Train and compare baseline models (MLP, ResMLP, DeepONet) for temperature-field reconstruction and hotspot prediction.',
      'Implement a lightweight sensor-anchored residual correction that adjusts predictions using the available physical measurements.',
      'Evaluate temperature error, hotspot accuracy, inference speed, and robustness to unseen operating conditions and sensor noise. Write technical reports, figures and manuscript sections.',
    ],
    cvBullets: [
      'Reconstruct battery temperature fields and hotspots from simulation data and sparse sensors.',
      'Built data pipelines; compared MLP, ResMLP, DeepONet; added sensor-anchored residual correction.',
    ],
    tags: ['PyTorch', 'DeepONet', 'Sensor fusion'],
  },
];

export const publications = [
  {
    title:
      'LGO: A Local Geometry Branch for Augmenting Neural Operators in 3D Indoor Airflow Prediction',
    venue: 'Under review at ICLR 2027',
    note: 'Co-first author (equal contribution)',
    authors: '', // full author list once the anonymity period ends
    links: [
      { label: 'Code', href: 'https://github.com/TheNameisSea/lgo-indoor-airflow' },
      { label: 'Dataset', href: 'https://doi.org/10.5281/zenodo.22955315' },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  kind: string;
  tagline: string;
  mine?: string; // what I personally did (team projects)
  bullets: string[];
  cvBullets?: string[];
  tags: string[];
  links?: { label: string; href: string }[];
  privateRepo?: boolean;
  featured?: boolean;
  wide?: boolean;
  cv?: boolean;
  team?: boolean;
  glyph: string;
  hidden?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'lgo',
    title: 'LGO: Local Geometry Branch',
    kind: 'Research · ICLR 2027 submission',
    tagline:
      'An add-on branch that gives neural operators local geometric context, used to predict airflow anywhere in a 3D room.',
    mine: 'Co-first author. I also built the CFD dataset pipeline.',
    bullets: [
      'Works straight from a boundary point cloud and its boundary conditions. It needs no signed-distance field, volume mesh or hand-picked vent positions.',
      'Each query point attends to nearby boundary points grouped by type (supply, return, wall, leak), seen as offsets in metres.',
      'Plugs into four host models: Geom-DeepONet, GINOT, GINO and Transolver. It is zero-initialised, so each hybrid starts identical to its host.',
      'Improves every host model we tested, most of all on room layouts it has never seen.',
    ],
    tags: ['PyTorch', 'Neural operators', 'Cross-attention', 'Point clouds'],
    links: [
      { label: 'Code', href: 'https://github.com/TheNameisSea/lgo-indoor-airflow' },
      { label: 'Dataset', href: 'https://doi.org/10.5281/zenodo.22955315' },
    ],
    featured: true,
    wide: true,
    glyph: 'wind',
  },
  {
    slug: 'trustcall',
    title: 'TrustCall',
    kind: 'Deepfake detection · in progress',
    tagline:
      'A Windows app that detects deepfake scam video calls in real time while you are on Zalo, Messenger, Zoom or Meet.',
    mine: 'I built the fake-voice detector: an AASIST anti-spoofing model adapted to Vietnamese speech, trained with cloned-voice data I prepared.',
    bullets: [
      'A small window floats over the call and turns green, yellow or red every 3 seconds, with a one-line explanation in Vietnamese.',
      'Combines three signals: fake voice (AASIST), fake face (EfficientNet), and scam-like content in the conversation (TF-IDF scorer, F1 ≈ 0.96).',
      'Captures speaker audio and the call window directly on the PC, and runs on a laptop CPU.',
    ],
    cvBullets: [
      'Real-time Windows app that flags deepfake scam video calls using voice, face and scam-content detectors.',
      'Built the fake-voice detector: AASIST anti-spoofing adapted to Vietnamese, with a cloned-voice dataset I prepared.',
    ],
    tags: ['PyTorch', 'AASIST', 'Speech anti-spoofing', 'FastAPI', 'PySide6'],
    privateRepo: true,
    featured: true,
    cv: true,
    team: true,
    glyph: 'shield',
  },
  {
    slug: 'governote',
    title: 'GoverNote',
    kind: 'Hackathon · VAIC',
    tagline:
      'A Vietnamese paperless-meeting assistant: documents in, grounded Q&A during the meeting, editable minutes out.',
    mine: 'I built the text extraction and the retrieval models.',
    bullets: [
      'Splits PDF and DOCX files into chunks by page, article and clause, so every answer can cite and highlight its exact source.',
      'Answers questions in Vietnamese using only the documents, and refuses when they don’t contain the answer.',
      'Also does live transcription, rolling summaries and official-format minutes.',
    ],
    cvBullets: [
      'LLM meeting assistant for Vietnamese government documents: grounded Q&A that cites its exact source.',
      'Built the text extraction (page-, article- and clause-aware PDF/DOCX chunking) and the retrieval models.',
    ],
    tags: ['LLM', 'RAG', 'Retrieval', 'Document parsing', 'FastAPI'],
    links: [{ label: 'Code', href: 'https://github.com/AnhDuc174/Hang-Dang-Thuc_VAIC' }],
    featured: true,
    cv: true,
    team: true,
    glyph: 'doc',
  },
  {
    slug: 'reachbreak',
    title: 'ReachBreak',
    kind: 'Course project · COMP3020 ML',
    tagline:
      'Where does vision-based robot reaching break? Diagnosing how learned arm control fails away from its training data.',
    mine: 'I own the perception stage, which covers the vision models and adapting them to new camera views. I am also the report editor.',
    bullets: [
      'A simulated Franka Panda arm (MuJoCo) has to touch a target it sees in a camera image. We split the task into perception and kinematics to find which stage fails and how.',
      'Perception models: CNN, CoordConv and heatmap-based coordinate regression (DSNT).',
      'Recovery at a new camera view by adapting the network with free labels from the arm’s own motion.',
    ],
    cvBullets: [
      'Studies how learned robot-arm reaching fails outside its training data (MuJoCo Franka Panda simulation).',
      'Own the perception stage: CNN, CoordConv and DSNT models, and adapting them to new camera views.',
    ],
    tags: ['PyTorch', 'Computer vision', 'MuJoCo', 'Robotics', 'SLURM'],
    privateRepo: true,
    featured: true,
    cv: true,
    team: true,
    glyph: 'arm',
  },
  {
    slug: 'oncopredict',
    title: 'OncoPredict AI',
    kind: 'Research prototype · Medical ML',
    tagline:
      'A two-stage pipeline: classify 11 cancer types from gene expression, then predict breast-cancer survival.',
    mine: 'I built the microarray prediction stage, the 11-class cancer classifier.',
    bullets: [
      'Stage 1 classifies tumours from 12,533 gene-expression features using PCA and a classifier.',
      'Stage 2 predicts survival with CoxPH and DeepSurv on stability-selected biomarkers.',
      'Served through FastAPI and Streamlit, with a RAG assistant that cites KEGG and PubMed evidence.',
    ],
    cvBullets: [
      'Classifies cancer type from gene expression, then predicts breast-cancer survival (CoxPH, DeepSurv).',
      'Built the microarray stage: an 11-class cancer classifier on 12,533 gene-expression features (PCA + classifier).',
    ],
    tags: ['scikit-learn', 'Microarray', 'Survival analysis', 'FastAPI', 'MLflow'],
    links: [
      { label: 'Code', href: 'https://github.com/AnhDuc174/Dual-Stage-AI-Cancer-Prognosis' },
    ],
    featured: true,
    cv: true,
    team: true,
    glyph: 'dna',
  },
  {
    slug: 'molecular-descriptor',
    title: 'Molecular Descriptor',
    kind: 'Side project',
    tagline: 'Streamlit app that computes molecular descriptors from SMILES and renders the molecule in 3D.',
    bullets: [],
    tags: ['RDKit', 'Streamlit', 'py3Dmol'],
    links: [
      { label: 'Code', href: 'https://github.com/TheNameisSea/Molecular_Descriptor' },
      {
        label: 'Live',
        href: 'https://thenameissea-molecular-descriptor-molecule-descriptor-ry7cgt.streamlit.app/',
      },
    ],
    glyph: 'atom',
  },
  {
    slug: 'cancer-search',
    title: 'Cancer Search',
    kind: 'Side project',
    tagline: 'Classifies cancer types from CuMiDa microarray data, with a Streamlit front end.',
    bullets: [],
    tags: ['scikit-learn', 'Streamlit'],
    links: [{ label: 'Code', href: 'https://github.com/TheNameisSea/Cancer_Search' }],
    glyph: 'dna',
  },
  {
    slug: 'rice-doctor',
    title: 'RiceDoctor',
    kind: 'Side project',
    tagline: 'Image classifier for paddy (rice) leaf diseases.',
    bullets: [],
    tags: ['CNN', 'Computer vision'],
    links: [{ label: 'Code', href: 'https://github.com/TheNameisSea/RiceDoctor' }],
    glyph: 'leaf',
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C++', 'C', 'CUDA C++', 'SQL', 'Bash'] },
  {
    group: 'ML frameworks',
    items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Hugging Face Transformers', 'NumPy', 'Pandas'],
  },
  {
    group: 'ML areas',
    items: [
      'LLMs & RAG',
      'Interpretability (SAEs, probing)',
      'Speech anti-spoofing',
      'Computer vision',
      'Neural operators (FNO, DeepONet)',
    ],
  },
  { group: 'GPU & compute', items: ['CUDA', 'Triton', 'CuPy', 'SLURM GPU clusters'] },
  {
    group: 'MLOps & tools',
    items: ['Linux', 'Git', 'Docker', 'Weights & Biases', 'MLflow', 'FastAPI', 'Streamlit', 'Matplotlib'],
  },
  {
    group: 'Security',
    items: ['Kali Linux', 'nmap', 'Wireshark', 'Metasploit', 'Burp Suite', 'CTFs'],
  },
];

export const education = [
  {
    school: 'VinUniversity',
    unit: 'College of Engineering & Computer Science',
    degree: 'B.Sc. in Computer Science',
    start: '2024',
    end: '2028 (expected)',
    details: [] as string[],
  },
];
