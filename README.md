# 🎮 GameRec AI - AI-Powered Game Recommendation System

GameRec AI is an AI-powered game recommendation web application developed as a mini project for the **Artificial Intelligence subject** in Computer Engineering.

The application recommends games based on user preferences such as gaming platform, internet connectivity, player mode, and preferred genres. It combines preference-based filtering with AI-powered ranking and explanations to help users discover games that match their interests.

## 📌 Table of Contents

- Overview
- Features
- Technology Stack
- How It Works
- Project Structure
- Installation and Setup
- Environment Variables
- API Endpoints
- Screenshots
- Future Enhancements
- Learning Outcomes
- Author

## 🚀 Overview

Choosing a game can be difficult when there are thousands of options available across different platforms and genres.

GameRec AI addresses this problem by allowing users to select their gaming preferences and receive personalized recommendations. The backend filters a local game catalog, uses Google's Gemini API to rank suitable matches and generate explanations, and returns the results to the frontend.

The application features a modern, dark-themed interface designed around a gaming-inspired visual style.

## ✨ Features

### 🎯 Personalized Game Recommendations

Users can select their preferences before requesting recommendations.

- **Gaming platform:** PC, Mobile, or Console
- **Connectivity:** Online, Offline, or Both
- **Player mode:** Single-player, Multiplayer, or Co-op
- **Game genres:** Action, Adventure, RPG, Racing, Sports, Strategy, Horror, Simulation, Puzzle, Shooter, Battle Royale, Open World, Survival, Indie, Platformer, and Sandbox

### 🤖 AI-Powered Ranking and Explanations

- Uses the Google Gemini API to rank suitable games.
- Generates explanations describing why a recommended game matches the user's preferences.
- Provides an AI-estimated match score for each recommendation.

### 🎨 User Interface

- Modern dark gaming-inspired design.
- Responsive recommendation cards.
- Genre and platform tags.
- Loading indicators and error messages.
- Clear preferences and edit preferences options.

### ⚙️ Backend Integration

- Python-based FastAPI backend.
- React frontend communicates with the backend through HTTP API requests.
- Local game catalog used for game information.
- Environment variables used to configure the Gemini API integration.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type-safe frontend development |
| Vite | Frontend development server and build tool |
| Tailwind CSS | Styling and responsive layouts |
| Python | Backend development |
| FastAPI | Creating REST API endpoints |
| Google Gemini API | AI-based ranking and explanations |
| Git | Version control |
| GitHub | Source code hosting |

## 🔄 How It Works

1. **Select preferences:** The user chooses a platform, connectivity preference, player mode, and game genres.
2. **Validate input:** The frontend checks that the required preferences have been selected.
3. **Filter games:** The backend filters the local game catalog using the selected preferences.
4. **Process with AI:** The Gemini API ranks suitable candidates and generates explanations.
5. **Return recommendations:** The backend sends the results to the frontend.
6. **Display results:** GameRec AI displays recommendation cards with descriptions, tags, match estimates, and AI-generated explanations.

## 🏗️ Project Structure

```text
game-rec-ai/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── catalog.py
│   │   ├── data/
│   │   │   └── games.json
│   │   ├── llm.py
│   │   ├── main.py
│   │   └── models.py
│   ├── tests/
│   │   └── test_core.py
│   ├── .env.example
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.ts
├── .gitignore
└── README.md
```

## 💻 Installation and Setup

### Prerequisites

Install the following before running the project:

- Python 3.10 or a compatible version supported by the backend dependencies
- Node.js and npm
- Git
- A Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/areebrahman447-stack/game-rec-ai.git
cd game-rec-ai
```

### 2. Set Up the Backend

Open a terminal in the project root and run:

```bash
cd backend
python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the `backend` directory. Configure the environment variables as described below.

Start the backend server:

```bash
uvicorn app.main:app --reload
```

The backend should be available at:

`http://127.0.0.1:8000`

FastAPI's interactive API documentation is normally available at:

`http://127.0.0.1:8000/docs`

### 3. Configure the Frontend

Open a second terminal in the project root:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory containing:

```env
VITE_API_BASE_URL=http://localhost:8000
```

Start the frontend development server:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Keep both development servers running while using the application.

## 🔑 Environment Variables

### Backend

Create `backend/.env` with the following configuration:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Replace `your_gemini_api_key` with your own API key. Use the model name supported by your current Gemini API account and backend configuration.

### Frontend

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:8000
```

This variable tells the frontend where to send API requests.

**Security note:** Never commit real API keys or secret credentials to GitHub. Keep `.env` files out of version control and configure production secrets through your hosting provider.

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Checks backend health and AI configuration status |
| POST | `/api/recommendations` | Requests game recommendations based on user preferences |

The recommendation endpoint accepts preference data, including platforms, connectivity, player modes, and genres. Its response contains recommendation details and AI-generated explanations.

## 📸 Screenshots

Add screenshots of the application here to demonstrate the interface and recommendation results.

Suggested screenshots:

1. Home page and preference selection.
2. Game recommendation results.
3. Recommendation explanations and match estimates.

## 🔮 Future Enhancements

- Integrate a dedicated game database or game information API.
- Display richer game artwork and official game links.
- Add user accounts and saved recommendations.
- Introduce advanced filtering, sorting, and recommendation controls.
- Improve error handling and API response validation.
- Deploy the frontend and backend for public access.

## 📚 Learning Outcomes

This project provides practical experience with:

- Applying Artificial Intelligence concepts to a recommendation problem.
- Integrating a large language model API into a web application.
- Building REST APIs using FastAPI.
- Connecting a React frontend to a Python backend.
- Managing application configuration using environment variables.
- Organizing and maintaining a project using Git and GitHub.

## 👨‍💻 Author

**Areeb Ur Rahman**

Computer Engineering Student

GitHub: [@areebrahman447-stack](https://github.com/areebrahman447-stack)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.

**GameRec AI — Find Your Next Favorite Game.** 🎮
