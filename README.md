# SmartLearn — AI Academic Support & Placement Readiness Platform

SmartLearn unifies **SmartLearn (AI-Based Academic Support Platform)** as the primary study workspace with the **Placement Readiness & Coding Prep** suite in one full-stack MERN + Google Gemini application.

## Core Modules

### SmartLearn AI Study Studio (Main Focus)
- **PDF Document Hub**: Upload academic PDFs, extract and chunk text (`pdf-parse`), and view documents inline.
- **AI Document Chat**: Ask questions grounded in your uploaded PDF context via Google Gemini (`gemini-3.5-flash-lite`).
- **AI Summaries & Concept Explainer**: Generate structured summaries and clear explanations for difficult topics.
- **AI Flashcards**: Auto-generate revision flashcards with review tracking and starred favorites.
- **AI Quiz Generator**: Generate MCQ quizzes from any document with instant scoring and explanations.

### Integrated Placement & Technical Prep
- **Readiness Analyzer**: Evaluate CGPA, DSA solved count, projects, internships, and certifications.
- **Proctored Technical Test**: 5-subject full-screen CS MCQ test (OS, CN, DBMS, OOP, DSA) with timer and gap analysis.
- **Subject Roadmaps**: Interactive CS core roadmaps with MongoDB-persisted topic progress.
- **Coding Arena**: Monaco code editor + Judge0 execution against test cases.
- **Company-Specific Prep**: Targeted interview question banks with admin management.

## Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS v4, Framer Motion, Monaco Editor, Lucide Icons
- **Backend**: Node.js, Express 5, Mongoose, Multer, `pdf-parse`, JWT, bcrypt
- **Database**: MongoDB Atlas (`Placement-Readiness` cluster)
- **AI**: Google Gemini (`@google/genai`, `gemini-3.5-flash-lite`)

## Running Locally
### Backend (`backend/`)
```bash
npm install
npm start
```
### Frontend (`frontend/`)
```bash
npm install
npm run dev
```
