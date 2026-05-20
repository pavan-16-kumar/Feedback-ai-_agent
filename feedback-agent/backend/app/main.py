from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from .database import engine, Base, get_db
from .schemas import ChatRequest, ChatResponse, FeedbackResponse, ChatMessageResponse
from .models import Feedback, ChatMessage
from .agent import process_message

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Feedback Chatbot Agent")

# Enable CORS for the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    reply = process_message(request.message, session_id=request.session_id)
    return ChatResponse(reply=reply)

@app.get("/chat/history/{session_id}", response_model=list[ChatMessageResponse])
def get_chat_history(session_id: str, db: Session = Depends(get_db)):
    """Endpoint to fetch chat history for a session."""
    messages = db.query(ChatMessage)\
        .filter(ChatMessage.session_id == session_id)\
        .order_by(ChatMessage.created_at.asc())\
        .all()
    return messages


@app.get("/feedback", response_model=list[FeedbackResponse])
def get_feedback(db: Session = Depends(get_db)):
    """Endpoint to fetch all feedback from the database (for admin)."""
    feedback = db.query(Feedback).order_by(Feedback.created_at.desc()).all()
    return feedback

@app.get("/health")
def health_check():
    return {"status": "healthy"}
