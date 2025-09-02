// pages/api/getSchools.js
import { getPool } from "@/lib/db";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT id, name, address, city, state, contact, email_id, image FROM schools ORDER BY id DESC");
    res.status(200).json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
