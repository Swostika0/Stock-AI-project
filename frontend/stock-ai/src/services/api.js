
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
console.log("API URL:", import.meta.env.VITE_API_BASE_URL);

// Common function for communicating with Django
async function request(endpoint, options = {}) {
  const token = localStorage.getItem("access_token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      data?.detail ||
      data?.error ||
      JSON.stringify(data) ||
      "Something went wrong"
    );
  }

  return data;
}

// Authentication APIs
export async function registerUser(userData) {
  return request("/auth/register/", {
    method: "POST",
    body: JSON.stringify(userData),
  });
}

export async function loginUser(credentials) {
  const data = await request("/auth/login/", {
    method: "POST",
    body: JSON.stringify(credentials),
  });

  localStorage.setItem("access_token", data.access);
  localStorage.setItem("refresh_token", data.refresh);

  return data;
}

export function logoutUser() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}

export function getCurrentUser() {
  return request("/auth/me/");
}

// Stock APIs
export function getStocks() {
  return request("/stocks/");
}

export function getStockPrices(symbol, limit = 90) {
  return request(`/stocks/${symbol}/prices/?limit=${limit}`);
}

// Prediction APIs
export function predictStock(symbol, model = "linear", days = 5) {
  return request(`/predict/${symbol}/`, {
    method: "POST",
    body: JSON.stringify({ model, days }),
  });
}

export function compareModels(symbol, days = 5) {
  return request(`/predict/${symbol}/compare/?days=${days}`);
}

export function getSignals() {
  return request("/signals/");
}

// AI Agent APIs
export function getAIAgentStatus() {
  return request("/ai/");
}

// Gemini AI Chat API
export function sendAIMessage(message) {
  return request("/ai/chat/", {
    method: "POST",
    body: JSON.stringify({ message }),
  });
}