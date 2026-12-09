# Vedanth’s City: Driving Through My Tech Superpowers on AWS

**Live Portfolio:** https://vedanthraj.dev  
**Creative Feature (Game Mode):** https://vedanthraj.dev/city.html  
**Amazon S3 Mirror:** http://vedanth-raj-portfolio.s3-website-us-east-1.amazonaws.com  
**GitHub Repository:** https://github.com/vedanth-raj/vedanths-city-portfolio  

---

## 🚀 Overview

For the **AWS Student Builder Challenge: Build Your Tech Superpower**, I wanted to challenge the notion of what a personal developer portfolio can be. Rather than creating a static resume, I built and deployed an interactive, dual-mode web platform hosted on **AWS Amplify Hosting**:

1. **The Classic Portfolio (`index.html`):** A high-craft, living canvas that visibly constructs itself in front of visitors through an **agentic build animation**, followed by an autonomous in-browser robot co-pilot (**Vee**), live request-tracing simulators, a role-based access control (RBAC) panel, and a 25-project searchable catalog.
2. **The Creative Feature ("Vedanth's City", `city.html`):** A 96-second cinematic drive through a cyberpunk metropolis where my education, skills, projects, and achievements are physically rendered into the scene on neon billboards, highway gantries, and plazas.

---

## 👤 1. About Me (Personal Story)

I am **Vedanth Raj (P V V Raj)**, a B.Tech Computer Science and Engineering (Data Science) student at **SVKM's NMIMS, STME Hyderabad** (Class of 2027) and an **AWS Student Builder Campus Leader & Group Leader**.

My journey began with a curiosity about how intelligence can be embedded into physical and cloud systems. Over the past three years, that curiosity evolved into:
* **Cloud Architecture:** Designing and deploying serverless applications that scale automatically on AWS using Bedrock, Lambda, DynamoDB, and Cognito.
* **Computer Vision & AI:** Developing real-time inference pipelines (MTCNN, ResNet-50, YOLOv10n) for automated biometric verification and intelligent gate monitoring.
* **Hands-on Leadership:** Heading the university Robotics Club (Vinyasa), where my team won **1st Place in the Drone Conquest at KAUNYAK 2026**, leading sponsorship outreach that raised **₹1.5L+**, and designing a 6-week hands-on AWS training program that mentors university peers in cloud engineering.

---

## ⚡ 2. Tech Superpowers & Skills

My portfolio details **60+ tools** organized across five architectural layers:

* **Cloud & Serverless:** AWS Lambda, Amazon Bedrock (Titan Text), Amazon Cognito, DynamoDB, AWS CloudFormation, Amazon S3, Amazon CloudFront, Amazon CloudWatch, Amazon API Gateway, AWS IAM, GCP Load Balancing.
* **AI, Computer Vision & NLP:** OpenCV, MTCNN, Dlib, ResNet-50, YOLOv10n, FAISS vector search, Scikit-learn, PyMuPDF, Gemini 2.5, Tesseract OCR.
* **Backend Systems:** Python, Node.js, Flask, Django & Django REST Framework, RESTful APIs, JWT Authentication, WebSockets (Socket.io), PHPMailer.
* **Interface & Client:** React, Next.js, Tailwind CSS, Vite, Flutter, Three.js, Canvas 2D, HTML5 / CSS3 / ES Modules.
* **Data Engineering:** MongoDB, MySQL, PostgreSQL, DynamoDB, Firebase Firestore, SQLite, Pandas, NumPy, Power BI.

---

## 🛠️ 3. Projects & Systems That Run

The portfolio features 25 projects with deep-dive technical drawers, highlighted by five featured builds:

1. **AI Recipe Generator (Cloud · GenAI):** A production-grade serverless application on AWS. Cognito handles user authentication and JWT validation, API Gateway routes traffic to 5 independent Lambda functions, Amazon Bedrock (Titan Text) personalizes recipes based on user diet and time constraints, and DynamoDB persists history—all provisioned as Infrastructure as Code via CloudFormation.
2. **Face Auth Attendance (Computer Vision):** Real-time webcam biometric verification pipeline (MTCNN face detection &rarr; Dlib landmark alignment &rarr; ResNet-50 embeddings &rarr; tuned 0.4 threshold). Achieves **98.5% accuracy** on 500+ test images across 50 employees at **~50 ms inference per frame**.
3. **Smart Hospital (Full-Stack RBAC):** Healthcare management portal featuring four distinct dashboards (Admin, Doctor, Receptionist, Patient). Visitors can switch roles directly on the portfolio to see UI elements, action buttons, and appointment records dynamically lock down.
4. **AquaFlow (Indian Railways Freelance):** Swimming pool operations, member billing, and waitlist management platform actively deployed for Indian Railways.
5. **LitWise AI (Infosys Internship):** Literature review automation system built during my Infosys Springboard internship that downloads papers, parses IMRaD sections via PyMuPDF at >92% precision, and synthesizes multi-paper reviews with Gemini.

---

## 🎨 4. The Creative Features

The hackathon asked for a creative feature that is interactive, functional, discoverable via a visible hint, and unobtrusive to navigation. I built two complementary creative experiences:

### Creative Feature A: The Agentic Swarm Build Animation & Vee Co-pilot
* **The Concept:** When a visitor arrives at the portfolio, the site doesn’t just pop into view. Instead, an agentic team of five multiplayer cursors—representing **API** (Cyan), **UI** (Purple), **DB** (Amber), **WS** (Pink), and **Ops** (White)—swarms across the screen, actively measuring bounding boxes, typing text character-by-character, and assembling the DOM.
* **The Metamorphosis into Vee:** Once building completes or when the cursors go idle, they do not disappear. They converge, swirl, and dock into the coordinate anchors of **Vee**, a floating SVG robot co-pilot!
* **Autonomous In-Browser NLP:** Vee answers visitor and recruiter questions directly about my experience, skills, and projects. Vee runs **100% locally in-browser** using an Optimal String Alignment (OSA) typo-tolerant matching engine over a deterministic knowledge graph (`js/knowledge.js`). It requires zero backend servers, has zero latency, and never hallucinates.

### Creative Feature B: Vedanth’s City (Cinematic Cyberpunk Game Mode)
* **Visible Hint & Discovery:** Located on every page is a prominent, glowing floating neon badge: **"Enter another world · Game mode"**, accompanied by a hero launcher chip: **"Drive through my portfolio in Vedanth's City →"**. It works without disrupting the primary portfolio navigation.
* **The Experience (`city.html`):** A 96-second cinematic film in 12 continuous shots. My actual credentials and projects are physically baked into the environment:
  * **Shot 01–04 (Intro):** Aerial city reveal, driving beneath the illuminated **"Welcome to Vedanth's City"** arch, and a character reveal of me beside the car taking the wheel.
  * **Shot 05–11 (Six Districts):** **Education** (NMIMS campus signage), **Skills** (neon billboards of tools I've shipped), **Projects** (billboards for AI Recipe Generator, Face Auth, Smart Hospital), **Achievements** (Drone Conquest 1st place trophy plaza), **Experience** (AWS, Infosys, InnoByte, Gudsky towers), and **Certifications** (highway gantries of AWS and Google credentials).
  * **Shot 12 (Arrival):** Pulling into the garage with an interactive contact card.
* **Interactive Driving Controls:**
  * **Auto-Drive Mode:** On by default, smoothly chauffeuring the visitor through each district and pausing at key checkpoints.
  * **Manual Driving Mode:** Press **`A`** to take the wheel. **Hold Space / Touch / Mouse Click** to accelerate; release to engage realistic regenerative braking.
  * **Real-time HUD:** Includes an interactive SVG minimap, dynamic speedometer, district navigation rail, and slide-in cards with deep links to full project specs and certificate PDFs.

---

## ☁️ 5. Working AWS Implementation

The deployment adheres strictly to the AWS "Build a Website on the Cloud" path:

| AWS Service | Architectural Role | Configuration & Proof |
| :--- | :--- | :--- |
| **AWS Amplify Hosting** | **Production Edge Hosting** | Configured with global CDN distribution, HTTPS SSL termination, continuous deployment, and SPA routing rewrites. Deployed via the AWS CLI from local Vite production builds. *(Documented in `docs/screenshots/17-aws-amplify-cli.jpg`)* |
| **Amazon S3** | **High-Availability Website Mirror** | Static website hosting bucket in `us-east-1` (`vedanth-raj-portfolio`). Public read bucket policy defined in [`s3-policy.json`](s3-policy.json) and synced via `aws s3 sync`. *(Documented in `docs/screenshots/18-aws-s3-cli.jpg`)* |
| **Amazon CloudFront** | **Global Content Distribution** | Distribution configured via [`cloudfront-config.json`](cloudfront-config.json) for edge caching, Gzip/Brotli compression, and redirect-to-HTTPS policies. |
| **AWS CLI** | **Automated Deployment Pipeline** | Build & deployment sequence: `npm run build` &rarr; zip `dist/` &rarr; `aws amplify create-deployment` &rarr; upload &rarr; `aws amplify start-deployment`. |

---

## 💡 6. Key Learnings & Engineering Challenges

### Key Learnings
1. **Web Video Is a Delivery Problem:** Initial high-bitrate video caused severe frame jitter. I resolved this by preloading all 12 clips into memory buffers before driving begins, using two double-buffered `<video>` elements (`#va`, `#vb`) to eliminate mid-drive streaming hiccups.
2. **Simulating Vehicular Deceleration:** Simply decreasing video `playbackRate` towards 0× made the 24 fps footage stutter. Implementing an easing curve between 1.0× and 0.5×, followed by an immediate freeze on a keyframe, created an authentic braking sensation.
3. **Deterministic AI for Recruiters:** While LLM backends can hallucinate, building an in-browser deterministic intent engine with Optimal String Alignment ensured 100% factual accuracy for recruiter questions at zero operational cost.
4. **AWS Amplify Deployment Velocity:** Using AWS Amplify Hosting streamlined production rollouts, letting me deploy new builds to a global CDN within seconds through the AWS CLI.

### Challenges & How I Solved Them
1. **Face Likeness in AI Generative Video:** Early text-to-video generations produced generic character faces. I created reference stills in Google Flow / Nano Banana anchored on my personal photos, then rendered Veo 3.1 clips with fixed start and end keyframe anchors to maintain facial consistency.
2. **Text Legibility on Distant Signage:** While foreground signs rendered crisply, distant billboards in AI video could blur during high-speed pans. I solved this by synchronizing world-space overlay cards keyed to exact film timestamps that freeze cleanly when the vehicle stops.
3. **Adaptive Mobile Delivery:** The full AV1 desktop video package is ~82 MB. I utilized `navigator.mediaCapabilities` to dynamically serve 1080p AV1 to supported hardware, 1080p H.264 as a desktop fallback, and a lightweight 720p H.264 cut to mobile devices.

---

## 📸 7. Verification Screenshots Catalog

The following screenshots are included in [`docs/screenshots/`](docs/screenshots/) and uploaded to the Builder Center project:
* `01-portfolio-hero.jpg` — Hero section with visible hint chip and introduction
* `02-portfolio-projects.jpg` — Selected Work cards and interactive system toggle
* `03-portfolio-skills.jpg` — 60+ tool stack across 5 architectural layers
* `04-portfolio-credentials.jpg` — Verifiable credential cards and certificate previews
* `05-city-loader.jpg` — Pre-drive asset caching progress loader
* `06-city-title.jpg` — World-space title overlay in Downtown Vedanth's City
* `07-city-welcome-arch.jpg` — Welcome to Vedanth's City illuminated gateway
* `08-city-character.jpg` — Character likeness reveal beside the vehicle
* `09-city-education.jpg` — District 01: NMIMS Hyderabad campus signage
* `10-city-skills.jpg` — District 02: Neon billboard toolkit
* `11-city-projects.jpg` — District 03: Live project billboards
* `12-city-achievements.jpg` — District 04: Drone Conquest trophy plaza
* `13-city-experience.jpg` — District 05: Industry experience towers
* `14-city-certifications.jpg` — District 06: Highway certification gantries
* `15-city-district-card.jpg` — Slide-in interactive district details drawer
* `16-city-contact.jpg` — Final arrival garage with interactive contact modal
* `17-aws-amplify-cli.jpg` — AWS Amplify manual CLI deployment sequence
* `18-aws-s3-cli.jpg` — Amazon S3 static website sync and bucket policy verification
