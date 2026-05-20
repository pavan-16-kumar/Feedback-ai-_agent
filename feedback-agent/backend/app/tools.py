from langchain.tools import tool
from .database import SessionLocal
from .models import Feedback

@tool
def save_feedback(customer_message: str, sentiment: str, ai_response: str) -> str:
    """
    Saves the customer feedback, its sentiment, and the AI's response to the database.
    Use this tool whenever a customer provides feedback or a complaint.
    """
    db = SessionLocal()
    try:
        new_feedback = Feedback(
            customer_message=customer_message,
            sentiment=sentiment,
            ai_response=ai_response
        )
        db.add(new_feedback)
        db.commit()
        db.refresh(new_feedback)
        return f"Successfully saved feedback with ID {new_feedback.id}."
    except Exception as e:
        db.rollback()
        return f"Error saving feedback: {str(e)}"
    finally:
        db.close()

@tool
def analyze_sentiment(message: str) -> str:
    """
    Analyzes the sentiment of a customer message. 
    Returns 'Positive', 'Negative', or 'Neutral'.
    """
    # For simplicity, we can let the agent reason about sentiment directly, 
    # but since a tool is requested, we can use simple keyword matching or let the agent pass what it thinks.
    # In a real scenario, this might call another model or an NLP library.
    message_lower = message.lower()
    negative_words = ['bad', 'late', 'terrible', 'worst', 'poor', 'delayed', 'unhappy', 'issue', 'complaint']
    positive_words = ['good', 'great', 'excellent', 'amazing', 'love', 'happy', 'best', 'fast']
    
    if any(word in message_lower for word in negative_words):
        return "Negative"
    elif any(word in message_lower for word in positive_words):
        return "Positive"
    else:
        return "Neutral"

def get_all_tools():
    # Removed analyze_sentiment tool so the agent doesn't waste an extra LLM thought hop. 
    # The agent will infer sentiment directly to drastically improve response speed!
    return [save_feedback]
