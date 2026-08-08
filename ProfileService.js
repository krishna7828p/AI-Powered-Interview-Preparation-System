import axios from "axios";

const API_BASE_URL = "http://localhost:8083/api/dashboard";

export const dashboard = async (
  userId,
  page = 0,
  size = 5,
  topic = "all"
) => {
  try {
    const response = await axios.get(API_BASE_URL, {
      params: {
        userId,
        page,
        size,
        topic   
      }
    });
    return response.data;
  } catch (error) {
    console.error("Dashboard API error", error);
    throw error;
  }
};
