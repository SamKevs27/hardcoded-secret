const API_KEY = "sk_live_123456789_SECRET_FOR_TESTING";

import fetch from "node-fetch";

export async function fetchUser(id) {
  const url = `https://dummyjson.com/users/${id}?auth=${API_KEY}`;
  const r = await fetch(url);
  return r.json();
}