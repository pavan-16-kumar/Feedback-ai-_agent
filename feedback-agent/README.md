# AI Feedback Chatbot Agent

This is a complete end-to-end AI Feedback Chatbot Agent. It allows users to submit feedback which is handled by an AI agent that analyzes sentiment, stores the feedback in a database, and replies back to the user.

## Tech Stack
* **Frontend**: React (Vite, TailwindCSS)
* **Backend**: FastAPI
* **Agent Framework**: LangChain
* **Database**: SQLite (Configured to easily swap to PostgreSQL)
* **LLM**: Google Gemini API

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` folder.
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Set your `GOOGLE_API_KEY` in `backend/.env`.
5. Start the backend server:
   ```bash
   uvicorn app.main:app --reload
   ```

### 2. Frontend Setup
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Architecture Flow
1. User types message in the React UI.
2. Frontend sends POST request to `/chat` endpoint on FastAPI.
3. FastAPI forwards the message to LangChain ReAct Agent.
4. Agent uses Google Gemini to analyze intent, extract sentiment, and invoke tools.
5. `save_feedback` tool stores the message and sentiment in the Database.
6. Agent finalizes its response and FastAPI returns it.
7. React UI displays the AI's reply.
