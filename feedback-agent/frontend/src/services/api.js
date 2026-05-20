import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const sendMessage = async (message, sessionId) => {
  try {
    const response = await axios.post(`${API_URL}/chat`, { 
      message,
      session_id: sessionId
    });
    return response.data;
  } catch (error) {
    console.error("Error sending message to API:", error);
    throw error;
  }
};

export const getChatHistory = async (sessionId) => {
  try {
    const response = await axios.get(`${API_URL}/chat/history/${sessionId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching chat history:", error);
    throw error;
  }
};

