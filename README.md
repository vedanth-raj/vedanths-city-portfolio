# Vedanth’s City: Driving Through My Tech Superpowers on AWS

[![AWS Amplify Hosting](https://img.shields.io/badge/AWS-Amplify_Hosting-FF9900?style=flat&logo=amazon-aws&logoColor=white)](https://vedanthraj.dev)
[![Amazon S3](https://img.shields.io/badge/Amazon-S3_Mirror-569A31?style=flat&logo=amazon-s3&logoColor=white)](http://vedanth-raj-portfolio.s3-website-us-east-1.amazonaws.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)

An interactive, dual-mode developer portfolio deployed on **AWS Amplify Hosting**, submitted for the **AWS Student Builder Challenge: Build Your Tech Superpower**.

* **Live Portfolio:** [https://vedanthraj.dev](https://vedanthraj.dev)
* **Game Mode (Creative Feature):** [https://vedanthraj.dev/city.html](https://vedanthraj.dev/city.html)
* **Amazon S3 Static Mirror:** [http://vedanth-raj-portfolio.s3-website-us-east-1.amazonaws.com](http://vedanth-raj-portfolio.s3-website-us-east-1.amazonaws.com)

![Vedanth's City: the welcome arch](docs/screenshots/07-city-welcome-arch.jpg)

---

## 🌟 What Makes This Portfolio Unique

### 1. The Collaborative Agentic Swarm Build Animation & Vee Co-pilot
* **Live DOM Construction:** When the portfolio loads, five multiplayer cursors representing specialized engineering roles—**API** (Cyan), **UI** (Purple), **DB** (Amber), **WS** (Pink), and **Ops** (White)—swarm the viewport, visibly dragging bounding boxes and typing content character-by-character.
* **Metamorphosis into Vee:** When construction finishes, the cursors converge and assemble into **Vee**, an autonomous in-browser SVG robot co-pilot!
* **Zero-Hallucination NLP:** Vee answers recruiter and visitor questions directly. Running **100% locally in-browser** using an Optimal String Alignment (OSA) typo-tolerant algorithm against a deterministic knowledge graph (`js/knowledge.js`), Vee operates with zero latency, zero cloud cost, and 100% factual accuracy.

### 2. Vedanth's City (96-Second Cinematic Cyberpunk Drive)
* **Visible Hint:** A glowing neon badge (**"Enter another world · Game mode"**) on the left rail and a launcher chip in the hero (**"Drive through my portfolio in Vedanth's City →"**) give visitors clear access to the creative feature without cluttering the primary navigation.
* **The Experience:** A 12-shot cinematic journey through a cyberpunk metropolis where my education (NMIMS Hyderabad), skills, live projects, and achievements are physically rendered into the scene on neon billboards, plazas, and highway gantries.
* **Interactive Controls:** Auto-drive cruise control or manual driving (press `A`, hold Space/Touch to accelerate, release to brake), real-time speedometer, minimap, and slide-in district detail drawers.
* **Hardware-Adaptive Playback:** Double-buffered video engine serving **1080p AV1** on supported hardware, **1080p H.264** on standard desktop, and **720p H.264** on mobile devices.

### 3. Architecture Simulators on the Main Page
* **Follow One Request:** Interactive pipeline and waterfall simulator tracing real requests through my systems (e.g. AWS Bedrock Recipe Gen, Face Auth Attendance, and ANPR) with fault injection toggles (*"Throttle Bedrock"*, *"Drop frames"*).
* **Smart Hospital RBAC Switcher:** Dynamic role-based access control panel allowing visitors to switch between Admin, Doctor, Receptionist, and Patient to see permissions lock down live.
* **25-Project Searchable Catalog & Credential Viewer:** Deep-dive cards, verifiable certificate previews (AWS, GCP, Cisco, Infosys), and direct links to original PDFs.

---

## 👤 About Vedanth Raj

I am a B.Tech Computer Science & Engineering (Data Science) student at **SVKM's NMIMS, STME Hyderabad** (Class of 2027) and an **AWS Student Builder Campus Leader & Group Leader**.

* **Core Focus:** Serverless cloud architectures on AWS, real-time computer vision pipelines, and full-stack platforms.
* **Campus Leadership:** Lead a 6-week hands-on AWS training program on campus; Head of the university Robotics Club (Vinyasa), winning **1st Place at Drone Conquest 2026**; raised **₹1.5L+ in sponsorships** for KAUNYAK UG Fest.
* **Published Research:** Published experimental paper on cognitive performance in data science students on ResearchGate (Aug 2025).

---

## ⚡ Tech Superpowers (60+ Tools Across 5 Layers)

* **Cloud & Serverless:** AWS Lambda, Amazon Bedrock (Titan Text), Amazon Cognito, DynamoDB, AWS CloudFormation, Amazon S3, Amazon CloudFront, Amazon CloudWatch, Amazon API Gateway, AWS IAM.
* **AI & Computer Vision:** OpenCV, MTCNN, Dlib, ResNet-50, YOLOv10n, FAISS, Scikit-learn, PyMuPDF, Gemini 2.5, Tesseract OCR.
* **Backend Systems:** Python, Node.js, Flask, Django & DRF, REST APIs, JWT Auth, WebSockets (Socket.io).
* **Interface & Client:** React, Next.js, Tailwind CSS, Vite, Flutter, Three.js, Canvas 2D, HTML5 / CSS3 / ES Modules.
* **Data Engineering:** MongoDB, MySQL, PostgreSQL, DynamoDB, Firebase Firestore, SQLite, Pandas, NumPy, Power BI.

---

## ☁️ AWS Architecture & Deployment

The application is deployed across AWS services adhering to modern cloud hosting best practices:

| Service | Purpose | Implementation |
| :--- | :--- | :--- |
| **AWS Amplify Hosting** | Production Web Host | Global CDN, continuous HTTPS deployment, and custom SPA routing rewrites. |
| **Amazon S3** | High-Availability Mirror | Static website hosting bucket in `us-east-1` (`vedanth-raj-portfolio`) with public read policy ([`s3-policy.json`](s3-policy.json)). |
| **Amazon CloudFront** | Edge Distribution | Distribution configuration ([`cloudfront-config.json`](cloudfront-config.json)) with HTTPS redirection, Brotli/gzip compression, and global edge caching. |
| **AWS CLI** | Deployment Automation | Scripted deployment pipeline creating zip bundles from production Vite builds and triggering Amplify manual deployments. |

### Build & Deploy Commands

```bash
# 1. Install dependencies
npm ci

# 2. Build production assets
npm run build

# 3. Deploy to AWS Amplify Hosting via AWS CLI
zip -r dist.zip dist/
aws amplify create-deployment --app-id <app-id> --branch-name <branch>
# Upload zip to returned S3 presigned URL, then:
aws amplify start-deployment --app-id <app-id> --branch-name <branch> --job-id <job-id>

# 4. Sync S3 Static Website Mirror
aws s3 sync dist/ s3://vedanth-raj-portfolio --delete
```

---

## 📁 Repository Structure

```
├── index.html                   # Core portfolio entry point
├── city.html                    # Vedanth's City game mode entry point
├── main.js                      # Application bootstrapper
├── style.css                    # Main portfolio stylesheet
├── city.css                     # Vedanth's City HUD and cinema styles
├── robot.css                    # Vee robot animations & chat drawer
├── explore.css                  # 25-project catalog drawer styling
├── js/
│   ├── build.js                 # Agentic multiplayer cursor engine
│   ├── robot.js                 # Vee robot SVG physics, voice & chat UI
│   ├── chat-brain.js            # In-browser deterministic NLP engine
│   ├── knowledge.js             # Single source of truth (memory bank)
│   ├── data.js                  # Projects, request flows & RBAC models
│   ├── catalog.js               # 25-project catalog definitions
│   ├── creds-data.js            # Certificate and credential data
│   ├── creds.js                 # FLIP zoom modal previewer
│   ├── explorer.js              # Multi-tag project search filter
│   ├── background.js            # 300-frame scroll-scrubbed canvas
│   ├── portal.js                # City portal launcher & hint logic
│   ├── sections.js              # Interactive widgets & simulators
│   └── city/
│       └── main.js              # Double-buffered video cinema engine
├── server/
│   ├── chat.mjs                 # Optional Claude Opus 5.5 Lambda backend
│   ├── build-profile.mjs        # Knowledge-to-profile generator
│   └── profile.md               # System prompt knowledge grounding
├── public/
│   ├── city/                    # 12 cinema clips (AV1, HD, Mobile)
│   ├── creds/                   # Certificate preview images & PDFs
│   └── frames/                  # Scroll-scrubbed background frames
├── docs/
│   ├── WRITEUP.md               # Official AWS Builder Challenge submission
│   └── screenshots/             # 18 high-resolution verification screenshots
├── s3-policy.json               # S3 public read policy
├── cloudfront-config.json       # CloudFront distribution config
├── vite.config.js               # Multi-page Vite build config
└── LICENSE                      # MIT Open Source License
```

---

## 📸 Screenshots

| | |
|---|---|
| ![Portfolio hero](docs/screenshots/01-portfolio-hero.jpg) | ![Selected Projects](docs/screenshots/02-portfolio-projects.jpg) |
| ![Welcome Arch](docs/screenshots/07-city-welcome-arch.jpg) | ![Character Reveal](docs/screenshots/08-city-character.jpg) |
| ![Projects District](docs/screenshots/11-city-projects.jpg) | ![Achievements District](docs/screenshots/12-city-achievements.jpg) |
| ![AWS Amplify CLI](docs/screenshots/17-aws-amplify-cli.jpg) | ![Amazon S3 CLI](docs/screenshots/18-aws-s3-cli.jpg) |

*Full screenshot gallery available in [`docs/screenshots`](docs/screenshots).*

---

## 📄 License

This project is open-source under the [MIT License](LICENSE).
