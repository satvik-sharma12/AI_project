// services/db.js
import pkg from "pg";
const { Pool } = pkg;

const connectionString = "postgresql://neondb_owner:npg_hdu2EaJ0Lgni@ep-odd-forest-an6393g4-pooler.c-6.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

export const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }, // Neon requires SSL
});

// Save answer + score
export async function saveAnswer(user_id, question, answer, score) {
  const query = `
    INSERT INTO sessions (user_id, question, answer, score)
    VALUES ($1, $2, $3, $4)
    RETURNING *;
  `;
  const values = [user_id, question, answer, score];
  const res = await pool.query(query, values);
  return res.rows[0];
}

// Optional: fetch all scores for a user
export async function getUserScores(user_id) {
  const res = await pool.query(
    `SELECT * FROM sessions WHERE user_id=$1 ORDER BY created_at ASC`,
    [user_id]
  );
  return res.rows;
}