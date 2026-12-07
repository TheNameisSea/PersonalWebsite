# LinkedIn copy (paste-ready)

## Headline (max 220 chars)

CS @ VinUniversity | AI/ML Research Assistant | Co-first author, ICLR 2027 submission | LLMs & retrieval · speech deepfake detection · computer vision | Open to AI/ML internships

## About

I'm a third-year Computer Science student at VinUniversity and a research assistant on campus. I like taking a model from data all the way to something people can use.

Some things I've built:
• A fake-voice detector for TrustCall, an app that flags deepfake scam video calls in real time. It's an AASIST anti-spoofing model adapted to Vietnamese speech.
• Text extraction and retrieval for GoverNote, an LLM meeting assistant that answers only from the given documents and cites its sources.
• Perception models (CNN, CoordConv, DSNT) for a study of where vision-based robot-arm control breaks.
• An 11-class cancer classifier from gene-expression data.
• LGO, a plug-in branch for neural operators that predict 3D indoor airflow. I'm co-first author on the paper, which is under review at ICLR 2027.

I'm also interested in LLM interpretability (sparse autoencoders, probes) and do cybersecurity on the side: CTFs, Kali Linux, nmap, Wireshark, Burp Suite, Metasploit.

Tools: Python, C/C++, CUDA, PyTorch, Hugging Face, Docker, SLURM GPU clusters. English: IELTS 8.0.

Looking for AI/ML research or engineering internships, in Hanoi or remote.

---

## Experience: Research Assistant, Center for Environmental Intelligence (CEI) – VinUniversity

**Dates:** 2025 – Present · Hanoi, Vietnam

Deep-learning surrogates that predict 3D indoor airflow in place of slow CFD simulation.

• Co-first author of LGO, a plug-in local geometry branch for neural operators that predict 3D indoor airflow (velocity and temperature) from a room's geometry and boundary conditions. Under review at ICLR 2027.
• Adding LGO improved accuracy for every host model we tested (Geom-DeepONet, a cross-attention operator and a graph-kernel operator), with the largest gains on unseen room layouts.
• Built the CFD data-generation pipeline and released the indoor airflow dataset publicly.

**Skills:** PyTorch · Neural operators · Deep learning · Data pipelines · Computational fluid dynamics

---

## Experience: Research Assistant, VinUniversity, Center for Materials Innovation & Technology (CMIT)

**Dates:** 2026 – Present · Hanoi, Vietnam

AI/ML virtual sensing for battery thermal monitoring: reconstructing a battery's full temperature field from simulation data and a few physical sensors.

• Develop a virtual-sensing framework for spatial temperature reconstruction from simulation data and sparse physical sensor measurements.
• Process battery thermal simulation datasets and build the AI training and testing pipelines.
• Train and compare baseline models (MLP, ResMLP, DeepONet) for temperature-field reconstruction and hotspot prediction.
• Implement a lightweight sensor-anchored residual correction that adjusts model predictions using the available physical measurements.
• Evaluate temperature error, hotspot accuracy, inference speed, and robustness to unseen operating conditions and sensor noise.
• Write technical reports, model comparisons, figures and manuscript sections.

**Skills:** PyTorch · DeepONet · Sensor fusion · Machine learning

---

## Projects section (LinkedIn → Add section → Projects)

**TrustCall: real-time deepfake call detection**
A Windows app that flags deepfake scam video calls (Zalo, Messenger, Zoom, Meet) while the call is happening. A small window turns green, yellow or red every 3 seconds, with an explanation in Vietnamese. I built the fake-voice detector: an AASIST anti-spoofing model adapted to Vietnamese speech, trained with a cloned-voice dataset I prepared.

**GoverNote: Vietnamese paperless-meeting assistant (VAIC hackathon)**
An LLM assistant that turns government documents into grounded Q&A with exact-source citations, live transcription and meeting minutes. I built the text extraction (chunking by page, article and clause) and the retrieval models.

**ReachBreak: where does vision-based reaching break? (COMP3020 Machine Learning)**
A study of how learned robot-arm control fails outside its training data, using a simulated Franka Panda arm in MuJoCo. I own the perception stage (CNN, CoordConv, DSNT and adapting them to new camera views) and edit the report.

**OncoPredict AI: dual-stage cancer prognosis**
Classifies cancer type from gene expression, then predicts breast-cancer survival (CoxPH, DeepSurv). I built the microarray stage, an 11-class classifier on 12,533 gene-expression features.
