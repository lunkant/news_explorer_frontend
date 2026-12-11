// src/utils/api.js
import { BASE_URL } from "./constants.js";
import { checkResponse } from "./auth.js";
import { getToken } from "./token.js";

// Builds the headers every protected request needs (reads the token saved at login)
function getAuthHeaders() {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

// GET /articles: this user's saved articles
export function getSavedArticles() {
  return fetch(`${BASE_URL}/articles`, {
    headers: getAuthHeaders(),
  }).then(checkResponse);
}

// POST /articles: save one article. Send only the 7 fields the backend validator expects.
export function savedArticle({
  keyword,
  title,
  text,
  date,
  source,
  link,
  image,
}) {
  return fetch(`${BASE_URL}/articles`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify({ keyword, title, text, date, source, link, image }),
  }).then(checkResponse);
}

// DELETE /articles/:id: delete one saved article
export function removeSavedArticle(id) {
  return fetch(`${BASE_URL}/articles/${id}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  }).then(checkResponse);
}
