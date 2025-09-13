# Meeting Minutes Agent

AI-powered Meeting Assistant with:
- Summarization of transcripts
- Decisions & Action Items extraction
- CRUD API with FastAPI
- React + Tailwind frontend
- JSON persistence

## 🚀 Tech Stack
- Backend: Python, FastAPI, Uvicorn, OpenAI API
- Frontend: React, TailwindCSS, Axios, Vite
- Storage: JSON

## 🔧 Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn app:app --reload
