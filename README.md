# AI-Powered Personal Portfolio

An interactive personal portfolio powered by AI, built to showcase my projects, technical skills, and experience through a conversational interface.

Visitors can interact with an AI assistant to learn about my profile and analyze how well my skills and projects match a given job description.

## Live Demo

**Portfolio:** https://chakshu-portfolio-steel.vercel.app/

**Backend API:** https://chakshu-portfolio.onrender.com/

## Features

- **Interactive Portfolio:** Dark retro-inspired interface with a pixel-art aesthetic.
- **AI Portfolio Chat:** Ask questions about my skills, projects, and technical background.
- **Job Description Matching:** Compare a job description against my profile and receive a match analysis.
- **Resume / JD Upload:** Upload PDF, DOCX, or TXT files for job matching.
- **AI-Powered Analysis:** Uses Groq LLM to extract requirements and evaluate profile relevance.

## Tech Stack

**Frontend**
- Next.js
- React
- TypeScript
- Tailwind CSS

**Backend**
- Python
- FastAPI
- Pydantic
- Groq API

**Document Processing**
- PyMuPDF
- python-docx

**Deployment**
- Vercel (Frontend)
- Render (Backend)

## Project Structure

```text
ai-portfolio/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── profile.py
│   │   ├── chat.py
│   │   ├── job_match.py
│   │   └── file_parser.py
│   ├── data/
│   │   └── profile.json
│   ├── requirements.txt
│   └── .env
│
└── frontend/
    ├── src/
    │   └── app/
    │       ├── page.tsx
    │       ├── chat/
    │       └── job-fit/
    └── .env.local
```

## Running Locally

### 1. Clone the repository

```bash
git clone https://github.com/Chakshu31106/PERSONAL-AI-PORTFOLIO-.git
cd PERSONAL-AI-PORTFOLIO-
```
### 2. Backend Setup

```bash
cd backend
python3.11 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key
```

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend runs at `http://127.0.0.1:8000`.
API documentation is available at `http://127.0.0.1:8000/docs`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | API key used by the backend |
| `NEXT_PUBLIC_API_URL` | Backend API base URL used by the frontend |

## Author

**Chakshu**

B.Tech Computer Science and Engineering  
IIT Roorkee

- GitHub: [Chakshu31106](https://github.com/Chakshu31106)

---
