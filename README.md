# Interview AI

An AI-powered interview preparation platform that analyzes your resume, self-description, and a target job description to generate a personalized interview strategy. Built with React, Node.js, MongoDB, and Google Gemini.

## Features

- **User authentication** — Register, login, and logout with JWT stored in HTTP-only cookies
- **Interview report generation** — Upload a resume (PDF) and/or provide a self-description along with a job description to get a tailored prep plan
- **Match score** — See how well your profile aligns with the target role (0–100)
- **Technical & behavioral questions** — AI-generated questions with interviewer intent and model answers
- **Skill gap analysis** — Identifies missing skills with severity levels (`low`, `medium`, `high`)
- **Preparation roadmap** — Day-by-day study plan with focused tasks
- **Tailored resume PDF** — Generate and download a job-specific, ATS-friendly resume
- **Report history** — View and revisit past interview plans from the home page

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React 19, Vite, React Router 7, Axios, Sass |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB |
| AI | Google Gemini (`gemini-3-flash-preview`) via `@google/genai` |
| Auth | JWT, bcryptjs, cookie-based sessions |
| PDF | `pdf-parse` (resume parsing), Puppeteer (PDF generation) |
| Validation | Zod (structured AI responses) |

## Project Structure

```
interview-ai-yt/
├── Backend/
│   ├── server.js                 # Entry point (port 3000)
│   └── src/
│       ├── app.js                # Express app & route mounting
│       ├── config/
│       │   └── database.js       # MongoDB connection
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   └── interview.controller.js
│       ├── middlewares/
│       │   ├── auth.middleware.js
│       │   └── file.middleware.js  # Multer (resume upload, 3MB limit)
│       ├── models/
│       │   ├── user.model.js
│       │   ├── interviewReport.model.js
│       │   └── blacklist.model.js
│       ├── routes/
│       │   ├── auth.routes.js
│       │   └── interview.routes.js
│       └── services/
│           └── ai.service.js       # Gemini AI + Puppeteer PDF
└── Frontend/
    └── src/
        ├── app.routes.jsx
        ├── features/
        │   ├── auth/               # Login, Register, Protected routes
        │   └── interview/          # Home, Interview report pages
        └── ...
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) (local or Atlas)
- [Google AI API key](https://aistudio.google.com/apikey) for Gemini

## Environment Variables

Create a `.env` file in the `Backend/` directory:

```env
MONGO_URI=mongodb://localhost:27017/interview-ai
JWT_SECRET=your_jwt_secret_here
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
```

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `GOOGLE_GENAI_API_KEY` | API key for Google Gemini |

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd interview-ai-yt
```

### 2. Backend setup

```bash
cd Backend
npm install
```

Create the `.env` file with the variables above, then start the server:

```bash
npm run dev
```

The API runs at `http://localhost:3000`.

### 3. Frontend setup

In a separate terminal:

```bash
cd Frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

> The frontend is configured to call the backend at `http://localhost:3000` with credentials (cookies). Both servers must be running for full functionality.

## Usage

1. **Register** or **log in** at `/register` or `/login`
2. On the **home page**, paste the target **job description**
3. Upload your **resume** (PDF) and/or write a **self-description**
4. Click **Generate My Interview Strategy** (~30 seconds)
5. Review your report:
   - **Technical Questions** — expandable cards with intent and model answers
   - **Behavioral Questions** — same format for soft-skill prep
   - **Road Map** — day-by-day preparation plan
   - **Match Score** and **Skill Gaps** in the sidebar
6. Click **Download Resume** to get a tailored, ATS-friendly PDF for that role

## API Reference

All interview routes require authentication (JWT cookie).

### Auth (`/api/auth`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/register` | Public | Register with `username`, `email`, `password` |
| `POST` | `/login` | Public | Login with `email`, `password` |
| `GET` | `/logout` | Public | Logout and blacklist token |
| `GET` | `/get-me` | Private | Get current user details |

### Interview (`/api/interview`)

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `POST` | `/` | Private | Generate report (`multipart/form-data`: `resume`, `selfDescription`, `jobDescription`) |
| `GET` | `/` | Private | List all reports for the logged-in user |
| `GET` | `/report/:interviewId` | Private | Get a single report by ID |
| `POST` | `/resume/pdf/:interviewReportId` | Private | Download tailored resume PDF |

## How It Works

1. **Resume parsing** — Uploaded PDFs are parsed with `pdf-parse` to extract text
2. **AI report** — Gemini receives the resume, self-description, and job description, then returns structured JSON (validated with Zod schemas):
   - Match score
   - Technical and behavioral Q&A
   - Skill gaps with severity
   - Day-wise preparation plan
   - Job title
3. **Storage** — Reports are saved in MongoDB linked to the authenticated user
4. **Resume PDF** — Gemini generates HTML tailored to the job; Puppeteer converts it to a downloadable PDF

## Scripts

### Backend

```bash
npm run dev    # Start with nodemon
```

### Frontend

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # ESLint
```

## Notes

- Resume uploads are limited to **3 MB** (backend) — the UI mentions 5 MB; use PDF format for best results
- CORS is configured for `http://localhost:5173` with credentials enabled
- JWT tokens expire after **1 day**
- Logged-out tokens are added to a blacklist and cannot be reused

## License

ISC
