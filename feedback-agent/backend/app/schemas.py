from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = "default_user_session"

class ChatResponse(BaseModel):
    reply: str

class ChatMessageResponse(BaseModel):
    sender: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True

class FeedbackBase(BaseModel):
    customer_message: str
    sentiment: Optional[str] = None
    ai_response: Optional[str] = None

class FeedbackCreate(FeedbackBase):
    pass

class FeedbackResponse(FeedbackBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

