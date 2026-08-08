import axios from "axios";

const API_BASE_URL = "http://localhost:8083/api/ai"; 

export const getQuestion = async (topic, level, userId) => {
  try {
    const payload = {
      topic : topic,
      level : level,
       userId: Number(userId)

    }
    const response = await axios.post(`${API_BASE_URL}/generate`, payload);
    return response.data;
  } catch (error) {
    console.error("Error fetching question:", error);
    throw error;
  }
};

export const analyzeAnswer = async (questionId, userId, question, answer) => {
  try {
    const payload = {
      questionId: Number(questionId),
      userId: Number(userId),
      question: question,
      answer: answer
    };

    const response = await axios.post(`${API_BASE_URL}/analyze`, payload, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    console.error("analyzeAnswer error:", error.response?.data || error);
    throw error;
  }
};
