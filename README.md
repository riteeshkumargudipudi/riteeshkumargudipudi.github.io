# 🚀 Gudipudi Riteesh Kumar — AI & Machine Learning Engineer Portfolio

A world-class, responsive, high-performance developer portfolio website designed for **Gudipudi Riteesh Kumar**, Computer Science & Engineering (Artificial Intelligence) undergraduate, AI Code & LLM Evaluation Specialist, and Deep Learning Researcher.

---

## 🌟 Key Features & Sections

- **Modern Theming (Light / Dark Mode):**
  - Uses CSS `color-scheme` and standard `prefers-color-scheme` media queries.
  - Interactive theme toggle with persistent user choice in `localStorage`.
  - Anti-FOUC inline script to ensure smooth loading without theme flickers.
- **Hero & Identity:**
  - Live status indicator: `Available for Contract & Full-Time AI/ML Opportunities`.
  - Interactive 3-tab terminal/code showcase card (`dcfg_net.py`, `rlhf_align.py`, `llama_vqa.py`) with copy snippet function.
  - Quick action buttons: `Explore Projects`, `Research Paper`, `PDF Resume`, `Hire Me`.
  - Direct links to GitHub (`github.com/riteeshkumargudipudi`), LinkedIn (`linkedin.com/in/riteesh-kumar-gudipudi`), Email (`riteeshgudipudi@gmail.com`), and Phone (`+91 8500647058`).
- **Key Metrics / Impact Bar:**
  - **80.46% (Up to 96.55%)** BCI Motor Imagery Mean Accuracy (ICDMD 2026).
  - **6.4 ms** Low-Latency GPU Inference Time.
  - **Frontier LLMs** Benchmarked & Aligned (RLHF).
  - **6+** Industry Certifications (Microsoft, Oracle, AWS, MongoDB).
  - **100% / 10.0 GPA** Class X Academic Distinction (600/600).
- **Work & Research Experience Timeline:**
  1. **DataAnnotation.tech** — *AI Code & LLM Evaluation Specialist* (Nov 2026 – Present | Remote Contractor)
     - Benchmarking frontier LLMs on algorithmic reasoning, code synthesis, and runtime optimization.
     - Conducting RLHF by evaluating and ranking multi-model responses across correctness, edge-cases, and efficiency.
     - Authoring alignment feedback and technical justifications for fine-tuning pipelines.
  2. **ICDMD 2026 Conference Research** — *Lead Architecture Designer & DL Researcher* (Oct 2026)
     - Co-authored peer-reviewed research presenting **DCFG-Net**, a 6-stage spatio-temporal graph pipeline for BCI motor imagery decoding.
     - Engineered PyTorch GNN decoding 4-class motor imagery across 22 EEG channels with dynamic attention.
- **Research Spotlight: DCFG-Net:**
  - Interactive architectural breakdown: EEG Ingestion → Preprocessing → Temporal Convolutions → Dynamic Scaled Dot-Product Attention → Spatial Graph Convolution → 4-Class Classification.
  - Dedicated interactive research modal with full mathematical and dataset context.
- **Featured Technical Projects with Filtering:**
  - Category filters: **All**, **AI & Multimodal**, **Deep Learning & GNN**, **Systems & Networking**.
  - Interactive deep-dive modals and direct repository links:
    1. **Visual Question Answering using LLaMA & ConceptNet** (Multimodal AI & Knowledge Graphs)
    2. **ChatterBox** (Real-Time Multithreaded TCP Socket Application with Kivy GUI)
    3. **Clinical Stroke Risk Prediction via Hybrid Ensemble Machine Learning** (SMOTE + Soft-Voting Stacking)
    4. **DCFG-Net Spatio-Temporal Graph Architecture for BCI** (6-stage GNN pipeline)
- **Interactive Skills Matrix with Live Search:**
  - Real-time search/filter input that highlights matching skill chips instantly.
  - Categories: Programming Languages, AI & Deep Learning, Data Engineering & Cloud, Databases & Storage, Tools & Systems.
- **Verified Certifications & Accreditations:**
  - Microsoft Certified: Azure Data Scientist Associate
  - Oracle Cloud: OCI 2025 Certified Generative AI Professional
  - AWS Academy: Generative AI Foundations
  - MongoDB University: Developer Learning Path (CRUD, Atlas)
  - Codebasics: Gen AI to Agentic AI with Business Projects
  - EAB: GenAI for Proposal Generation Job Simulation
- **Academic Background Timeline:**
  - Amrita Vishwa Vidyapeetham — B.Tech CSE (Artificial Intelligence), 2023–2027
  - SR Junior College — Class XII (952/1000, 95.2%)
  - Dr. KKR’s Gowtham School — Class X (600/600, 100% / 10.0 GPA)
- **Interactive Contact & Modal Windows:**
  - One-click "Copy Email" with instant toast notification.
  - Interactive message form generating mailto URI fallback.
  - Built-in printable / downloadable Resume Viewer Modal linking to `Gudipudi_Riteesh_Kumar_Resume.pdf`.

---

## 💻 How to View & Run Locally

### Option 1: Double-Click
Double-click `launch_portfolio.bat` in the project root, or open `portfolio/index.html` directly in any web browser.

### Option 2: Run with Python Local Server
```powershell
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### Option 3: Run with Node.js
```powershell
npx serve portfolio
```

---

## 🌐 Free Lifetime Hosting & Custom Domain (`riteeshkumar.com`)

### Deploy to GitHub Pages (Recommended)
1. In your GitHub account ([github.com/riteeshkumargudipudi](https://github.com/riteeshkumargudipudi)), create a public repository named:
   `riteeshkumargudipudi.github.io`
2. Push all files inside this `portfolio/` folder (including `CNAME`, `robots.txt`, and `sitemap.xml`) to the `main` branch.
3. In repository settings, go to **Settings > Pages**.
4. Under **Build and deployment > Branch**, select `main` and `/ (root)`, then click **Save**.
5. Under **Custom domain**, enter `riteeshkumar.com`, click **Save**, and enable **Enforce HTTPS** once DNS propagates.
6. Point DNS at your domain registrar (`DomainRegistry.com LLC`) or free Cloudflare DNS to GitHub Pages:
   - **A records** (`@`):
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **CNAME record** (`www`):
     - `riteeshkumargudipudi.github.io`

Your live portfolio will be online at:
`https://riteeshkumar.com/`

---

## 📄 File Structure

```
portfolio/
├── index.html                        # Semantic HTML5 with SEO/OG tags for riteeshkumar.com
├── style.css                         # Modern CSS tokens, light/dark theming, animations
├── script.js                         # Dynamic interactions, tabs, search, filtering & modals
├── CNAME                             # Custom domain file for GitHub Pages (riteeshkumar.com)
├── robots.txt                        # Search engine crawler instructions
├── sitemap.xml                       # Sitemap pointing to https://riteeshkumar.com/
├── riteesh_avatar.jpg                # Navigation & hero avatar image
├── riteesh_photo.jpg                 # About section portrait photo
├── Gudipudi_Riteesh_Kumar_Resume.pdf # Direct PDF download of your resume
├── README.md                         # Documentation and hosting guide
└── GITHUB_PROFILE_README.md          # Updated GitHub Profile README
```
