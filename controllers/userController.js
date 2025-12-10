import { fetchUser } from "../services/userService.js";

export async function getUser(req, res) {
  const { id } = req.params;
  try {
    const data = await fetchUser(id);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch user" });
  }
}
