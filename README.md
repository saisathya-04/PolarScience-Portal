# POLARSCIENCE — "Explore. Learn. Protect."
### India's Polar Science Knowledge & Media Dissemination Portal

[![Smart India Hackathon 2026](https://img.shields.io/badge/SIH-2026-blue?style=for-the-badge)](https://sih.gov.in)
[![Problem Statement](https://img.shields.io/badge/PS_ID-26063-orange?style=for-the-badge)](https://sih.gov.in)
[![Ministry of Earth Sciences](https://img.shields.io/badge/Ministry-MoES-teal?style=for-the-badge)](https://moes.gov.in)
[![NCPOR](https://img.shields.io/badge/NCPOR-Polar_Research-navy?style=for-the-badge)](https://ncpor.res.in)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3.5-brightgreen?style=for-the-badge&logo=springboot)](https://spring.io)
[![React](https://img.shields.io/badge/React-19_Vite-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)

---

## 📌 Problem Statement Overview

* **Problem Statement ID:** `26063`
* **Title:** *Integrated Polar Science Outreach, Knowledge Repository and Media Dissemination Portal*
* **Organization:** Ministry of Earth Sciences (MoES)
* **Department:** National Centre for Polar and Ocean Research (NCPOR)
* **Category:** Software
* **Theme:** Smart Education
* **Official Requirement:**
  > *"Develop a comprehensive outreach portal that archives expedition reports, scientific datasets, publications, photographs, videos and institutional activities while generating content for websites and social media."*

---

## ❄️ Portal Name & Brand Identity

* **Name:** **POLARSCIENCE**
* **Tagline:** *"Explore. Learn. Protect."*
* **Secondary Description:** *India's Polar Science Knowledge & Media Portal*
* **Design Aesthetic:** High-performance polar theme engineered with icy deep-blue oceanic palettes (`navy-950`, `polar-900`, `polar-600`, `glacier`, `aurora-teal`), glassmorphism cards, responsive navigation, and accessible typography.

---

## 🚀 Key Features Built

### 1. Integrated Knowledge Repository
* **Multi-type Digital Archive:**
  * 🧊 Expedition Reports (Indian Antarctic & Arctic expeditions)
  * 📊 Scientific Datasets (Glaciology, ice cores, meteorological measurements)
  * 📚 Peer-reviewed Publications & Research Papers
  * 🏛️ MoES/NCPOR Institutional Activities & Milestones
* **Advanced Multi-dimensional Filtering:**
  * **Polar Regions:** Antarctica, Arctic, Southern Ocean, Himalaya Cryosphere ("The Third Pole")
  * **Research Disciplines:** Glaciology, Climate Change, Oceanography, Polar Biology, Atmospheric Sciences, Geology, Astronomy, Polar Technology
  * **Sorting:** Most Relevant, Newest, Most Popular, Most Downloaded, Title A–Z
  * **Search:** High-speed full-text keyword indexing across titles, abstracts, authors, and keywords
* **Detailed Scientific View:**
  * Full abstract, publication metadata, citation generator (APA & BibTeX copy), direct PDF download, and Apache PDFBox extracted text viewer.

### 2. AI Content Dissemination Studio (Core Innovation)
The AI Content Studio solves the scientific communication gap by converting complex polar research papers into 5 outreach-ready formats:
1. **Executive Summaries:** Key findings, scientific methodologies, results, and bulleted highlights.
2. **Student Simplifications:** Customizable by audience (*Middle School*, *High School*, *Undergraduate*) and narrative tone (*Enthusiastic*, *Analytical*, *Storytelling*).
3. **Formatted Scientific Articles:** Long-form outreach blogs with subheadings, analogies, and callout sections.
4. **Interactive Quiz Generator:** Automatically constructs multiple-choice and True/False assessments with explanatory answer keys from any paper or uploaded document.
5. **Multi-Platform Social Media Posts:**
   * **Twitter / X:** Multi-tweet thread with hashtags and character count limits.
   * **LinkedIn:** Structured professional article highlighting policy implications.
   * **Facebook:** Engaging community post with discussion questions.
   * **Instagram Visual Card:** Generates a visual card with title, key fact, and station watermark, featuring **one-click HTML5 Canvas PNG export** ready for publishing!
* **Dual AI Architecture:**
  * **Gemini AI Service:** Direct REST integration with Google Gemini models.
  * **Intelligent Algorithmic AI Service (Default):** Zero-latency, highly contextual polar domain engine that runs offline without requiring API keys or incurring costs during hackathon evaluation.

### 3. High-Definition Polar Media Gallery
* Curated archive of high-resolution polar photography and video logs from Maitri, Bharati, Himadri, and expeditions.
* Filtering by media type: Photos, Videos (with duration and resolution badges like 4K/1080p), and Audio recordings.
* Interactive Lightbox modal with full-screen zoom, video player overlay, download triggers, and detailed metadata.

### 4. Smart Education & Interactive Quizzes
* **Curated Learning Modules:** Polar science pathways categorized into **Beginner**, **Intermediate**, and **Advanced**.
* Detailed reading views complete with *"Did You Know?"* callouts, key takeaways, and estimated read times.
* **Interactive Timed Quizzes:**
  * Real-time progress bar, option selection, instant scoring, pass/fail thresholds (60%), detailed answer explanations, and score tracking saved to the user's profile.

### 5. Role-Based Access Control (RBAC) & Governance
* **Portal Administrator (`ROLE_ADMIN`):**
  * Real-time analytics dashboard (Research by region, discipline distribution, community breakdown).
  * Peer review moderation queue: One-click "Approve" (publishes to repository) or "Reject" (with logged feedback reason).
  * Master repository management & deletion controls.
  * User governance: Promote or update roles (`ROLE_ADMIN`, `ROLE_RESEARCHER`, `ROLE_TEACHER`, `ROLE_STUDENT`, `ROLE_PUBLIC_USER`).
* **Senior Cryosphere Scientist (`ROLE_RESEARCHER`):**
  * Researcher portal with drag-and-drop file upload.
  * **Apache PDFBox Integration:** Automatically extracts full document text upon PDF upload and pre-populates metadata.
  * Track approval statuses (*Approved*, *Pending Approval*, *Draft*, *Rejected*).
  * Direct shortcut from any research paper into the AI Content Studio.
* **Teacher & Student Portals:**
  * Bookmark favorite research papers and datasets with one click.
  * Personal quiz attempt history and performance analytics.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Backend** | Spring Boot 3.3.5, Java 17/24, Spring Data JPA, Spring Security (Stateless JWT), JJWT 0.12.6 |
| **Databases** | H2 In-Memory (`jdbc:h2:mem:polarsciencedb;DB_CLOSE_DELAY=-1`) for instant zero-friction evaluation; MySQL 8.0 production profile |
| **Document Processing** | Apache PDFBox 3.0.3 (text extraction from uploaded research PDFs) |
| **AI Integration** | Google Gemini REST API + Mock Algorithmic Polar AI Fallback Engine |
| **Frontend** | React 19, Vite 8.3, Tailwind CSS 3.4.17, React Router 7, Axios, Lucide React icons, HTML5 Canvas |

---

## 👥 Demo Personas & Credentials

The portal includes a **One-Click Quick Login** bar on the `/login` screen so evaluators can test any role instantly without typing credentials:

| Persona | Role | Username | Password | Key Privileges |
|---|---|---|---|---|
| **Portal Administrator** | `ROLE_ADMIN` | `admin` | `Admin@123` | Content approval queue, role management, analytics dashboard |
| **Senior Scientist** | `ROLE_RESEARCHER` | `drsharma` | `Researcher@123` | Upload research/datasets, PDF text extraction, track submissions |
| **Polar Educator** | `ROLE_TEACHER` | `teacher` | `Teacher@123` | Smart education modules, curriculum tools, quiz launchers |
| **Polar Scholar** | `ROLE_STUDENT` | `student` | `Student@123` | Quizzes, bookmarks, simplified AI notes, study pathways |

---

## ⚡ Quick Start Guide

### Prerequisites
* **Java:** JDK 17 or higher
* **Node.js:** Node v18+ and npm
* **Maven:** Maven 3.8+ (or use included `mvnw`)

---

### Step 1: Start Backend Server

```bash
# Navigate to backend directory
cd backend

# Run the Spring Boot application (Uses in-memory H2 DB with rich seed data)
mvn spring-boot:run
```

* Backend will start on: **`http://localhost:8080`**
* H2 Console (optional): **`http://localhost:8080/h2-console`**
  * JDBC URL: `jdbc:h2:mem:polarsciencedb`
  * Username: `sa`
  * Password: *(leave blank)*

---

### Step 2: Start Frontend Application

In a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (already installed)
npm install

# Start Vite development server
npm run dev
```

* Frontend will be accessible on: **`http://localhost:5173`**
* Requests to `/api` and `/uploads` are automatically proxied to `http://localhost:8080`.

---

## 🧪 Testing Backend & Frontend Builds

### Backend Automated Test Suite
The backend contains comprehensive unit and integration tests covering JWT auth, RBAC, repository search, pagination, bookmarks, AI generation, and quiz submissions:

```bash
cd backend
mvn test
```
*(All 12 test suites pass with 100% success).*

### Production Frontend Build
```bash
cd frontend
npm run build
```
*(Compiles cleanly into `dist/` with zero errors).*

---

## 🌐 Complete REST API Reference

### 🔐 Authentication (`/api/auth`)
* `POST /api/auth/register` — Register new user (`ROLE_RESEARCHER`, `ROLE_TEACHER`, `ROLE_STUDENT`, `ROLE_PUBLIC_USER`)
* `POST /api/auth/login` — Authenticate and receive JWT Bearer token
* `GET /api/auth/me` — Get current logged-in user profile

### 📂 Research & Datasets (`/api/research`)
* `GET /api/research` — Filter research (params: `q`, `region`, `contentType`, `researchArea`, `year`, `sort`, `page`, `size`)
* `GET /api/research/{id}` — Get research details
* `GET /api/research/{id}/related` — Get related research items
* `POST /api/research/{id}/download` — Increment download counter
* `GET /api/research/featured` — Get featured research items
* `GET /api/research/latest` — Get newest research items
* `POST /api/research` — Create new research (Researcher / Admin)
* `POST /api/research/upload` — Upload PDF/document with Apache PDFBox text extraction
* `PUT /api/research/{id}` — Update research
* `DELETE /api/research/{id}` — Delete research

### 🔍 Unified Search (`/api/search`)
* `GET /api/search?q={query}` — Unified search returning research, media, and learning resources

### 🤖 AI Dissemination Studio (`/api/ai`)
* `POST /api/ai/summary` — Generate executive summary
* `POST /api/ai/simplify` — Generate student simplification
* `POST /api/ai/article` — Generate outreach article
* `POST /api/ai/quiz` — Generate interactive quiz with MCQs
* `POST /api/ai/social` — Generate multi-platform social media posts (X, LinkedIn, Facebook, Instagram)

### 📸 Media Gallery (`/api/media`)
* `GET /api/media` — Filter media assets (params: `q`, `type`, `region`, `year`, `page`, `size`)
* `GET /api/media/{id}` — Get media asset details
* `GET /api/media/featured` — Get featured photographs & videos
* `POST /api/media/{id}/download` — Increment download counter

### 🎓 Smart Education & Quizzes (`/api/learning` & `/api/quiz`)
* `GET /api/learning` — Get learning modules (params: `q`, `category`, `difficulty`, `page`, `size`)
* `GET /api/learning/{id}` — Get single learning module
* `GET /api/learning/categories` — List available learning categories
* `GET /api/quiz` — List all polar quizzes
* `GET /api/quiz/{id}` — Get quiz questions
* `POST /api/quiz/{id}/submit` — Submit quiz answers, returns score, percentage, and explanations
* `GET /api/quiz/attempts` — Get user's quiz attempt history

### 👤 User & Researcher Portals (`/api/user` & `/api/researcher`)
* `GET /api/user/bookmarks` — List user's bookmarked research items
* `POST /api/user/bookmarks/{id}/toggle` — Toggle bookmark on/off
* `GET /api/user/bookmarks/{id}/check` — Check if content is bookmarked
* `GET /api/researcher/my-research` — List research authored by current scientist

### 🛡️ Administration & Moderation (`/api/admin`)
* `GET /api/admin/dashboard` — Master metrics and regional/discipline distributions
* `GET /api/admin/approvals` — Pending research submissions queue
* `POST /api/admin/content/{id}/approve` — Approve research and publish
* `POST /api/admin/content/{id}/reject` — Reject research with feedback reason
* `GET /api/admin/content` — Inventory of all repository content
* `GET /api/admin/users` — List all registered users
* `PUT /api/admin/users/{id}/role` — Update user role

---

## 🇮🇳 Indian Polar Stations Featured

* **Dakshin Gangotri:** India's first permanent Antarctic base (established 1983)
* **Maitri:** India's second Antarctic station, Schirmacher Oasis (operational since 1989)
* **Bharati:** India's state-of-the-art third Antarctic station, Larsemann Hills (commissioned 2012)
* **Himadri:** India's permanent Arctic research base, Ny-Ålesund, Svalbard, Norway (commissioned 2008)
* **IndARC:** India's first multi-sensor moored underwater observatory in the Arctic Ocean (Kongsfjorden)
* **Himansh:** High-altitude glaciological research station in Chandra Basin, Western Himalayas

---

## 🏆 SIH 2026 Problem Statement 26063 Compliance Checklist

- [x] **Archiving Expedition Reports:** Implemented with PDF download, full metadata, and PDFBox text indexing.
- [x] **Archiving Scientific Datasets:** Implemented with tabular metadata, parameters, coordinates, and download tracking.
- [x] **Archiving Publications & Papers:** Implemented with APA/BibTeX citation generator and research discipline categorization.
- [x] **Archiving Photographs & Videos:** High-resolution polar gallery with resolution/duration indicators and lightbox modal.
- [x] **Archiving Institutional Activities:** MoES/NCPOR milestone tracking and official branding.
- [x] **Website & Outreach Content Generation:** AI Content Studio generating student simplifications and formatted articles.
- [x] **Social Media Content Generation:** Multi-platform generator (X threads, LinkedIn posts, Facebook, and Instagram downloadable visual cards).
- [x] **Smart Education Theme:** Beginner, Intermediate, and Advanced learning modules with interactive quizzes and scoring.
- [x] **Zero Friction Evaluation:** In-memory H2 database seeded with rich real-world data and one-click persona logins.

---

### Developed for Smart India Hackathon 2026
**Ministry of Earth Sciences (MoES) & National Centre for Polar and Ocean Research (NCPOR)**
*Team PolarScience — Explore. Learn. Protect.*
