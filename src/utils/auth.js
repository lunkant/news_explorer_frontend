// src/utils/auth.js
import { BASE_URL } from "./constants.js";

// Every response goes through this first:
// res.ok = true for status 200-299. Then turn the body into an object with res.json().
// Otherwise make the promise FAIL so the .catch() in App.jsx runs.
export function checkResponse(res) {
  return res.ok ? res.json() : Promise.reject(`Error: ${res.status}`); // Promise.reject = jump to .catch
}

// POST /signup: create a user
export function signUp({ email, password, name }) {
  return fetch(`${BASE_URL}/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" }, // tells Express "the body is JSON" so express.json() reads it
    body: JSON.stringify({ email, password, name }), // object → JSON text (fetch can only send text)
  }).then(checkResponse);
}

// POST /signin: returns { token }
export function signIn({ email, password }) {
  // TODO: same shape as signUp, but the URL ends in /signin and the body has only email and password
  return fetch(`${BASE_URL}/signin`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }).then(checkResponse);
}

// GET /users/me: proves the saved token is still valid (criteria: "validated by a request to the server")
export function getUser(token) {
  return fetch(`${BASE_URL}/users/me`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  }).then(checkResponse);
}
