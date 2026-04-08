# 🎤 EchoRoom — AI Debate Partner

EchoRoom is a real-time AI debate platform where you argue any topic and the AI always takes the opposing side. Built with Python, FastAPI, React, and Google Gemini.

![Status](https://img.shields.io/badge/Status-Active-brightgreen)
![Python](https://img.shields.io/badge/Python-3.14-blue)
![React](https://img.shields.io/badge/React-Vite-61DAFB)
![LangChain](https://img.shields.io/badge/LangChain-Memory-orange)

---

## ✨ Features

- 🤖 **AI Opponent** — Gemini-powered AI always argues the opposing viewpoint
- 🧠 **Contextual Memory** — LangChain memory maintains debate history across turns
- 📊 **Live Scoring** — LLM-based scoring evaluates logic, evidence, persuasiveness & clarity
- ⚡ **Real-time Rebuttals** — Instant AI responses with a sleek dark UI
- 🗃️ **Database Storage** — SQLite stores all debate sessions and turns

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite |
| Backend | Python, FastAPI |
| AI Model | Google Gemini API |
| Memory | LangChain |
| Database | SQLite, SQLAlchemy |

---

## 📁 Project Structure
```
EchoRoom/
├── backend/
│   ├── main.py        # FastAPI routes
│   ├── debate.py      # AI rebuttal logic
│   ├── scoring.py     # Argument scoring
│   ├── memory.py      # LangChain memory
│   ├── models.py      # Database models
│   └── database.py    # SQLite setup
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── components/
│           ├── DebateRoom.jsx
│           ├── MessageBubble.jsx
│           └── ScorePanel.jsx
└── .env               # API keys (not uploaded)
```
---

## 🚀 Getting Started

### Prerequisites
- Python 3.x
- Node.js
- Google Gemini API Key → [Get one here](https://aistudio.google.com/app/apikey)

### 1. Clone the repository
```bash
git clone https://github.com/AdrielJoseph25/EchoRoom.git
cd EchoRoom
```

### 2. Set up the backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install fastapi uvicorn langchain langchain-google-genai google-genai sqlalchemy python-dotenv pydantic websockets
```

### 3. Add your API key
Create a `.env` file in the root `EchoRoom` folder:
GEMINI_API_KEY=your_api_key_here
### 4. Set up the frontend
```bash
cd ../frontend
npm install
```

---

## ▶️ Running the App

Open **two terminal tabs** and run both at the same time.

**Terminal 1 — Backend**
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload
```

**Terminal 2 — Frontend**
```bash
cd frontend
npm run dev
```

Then open your browser at `http://localhost:5173`

---

## 🎮 How to Use

1. Enter a debate topic — e.g. *"Social media does more harm than good"*
2. Click **Start Debate ⚔️**
3. Type your opening argument and press **Enter**
4. The AI will immediately argue the opposite side
5. Your arguments are scored live on 4 criteria
6. Click **End Debate** when finished

---

## 📊 Scoring Criteria

| Criteria | Description |
|----------|-------------|
| Logic | How structured and reasoned the argument is |
| Evidence | Use of facts, examples, and data |
| Persuasiveness | How convincing the argument is |
| Clarity | How clear and understandable |

---

## 🔮 Future Improvements

- [ ] User authentication and profiles
- [ ] Debate history and replay
- [ ] Multiplayer debates
- [ ] Voice input support
- [ ] Export debate transcript as PDF

---

## 👩‍💻 Author

Built by **Vratika Sahota**

---

## 📄 License

MIT License — feel free to use and modify!
