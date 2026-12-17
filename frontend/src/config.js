// Base URL of the backend API.
// Set REACT_APP_API_URL in Vercel (e.g. https://your-backend.up.railway.app).
// Falls back to the local backend for development.
export const API_URL = (process.env.REACT_APP_API_URL || "http://localhost:4000").replace(/\/+$/, "");
