import { createConnection } from "@/lib/db";

export async function getPublicReviews() {
  try {
    const db = await createConnection();
    const [rows] = await db.query(
      `SELECT id, reviewer_name, rating, review_text, review_date, created_at
       FROM reviews
       ORDER BY review_date DESC, id DESC`
    );

    return (Array.isArray(rows) ? rows : []).map((row) => ({
      id: row.id,
      author_name: row.reviewer_name ?? "",
      text: row.review_text ?? "",
      date: row.review_date
        ? new Date(row.review_date).toISOString()
        : row.created_at
        ? new Date(row.created_at).toISOString()
        : "",
      rating: Number(row.rating) || 0,
    }));
  } catch (err) {
    console.error("SSR getPublicReviews fallback:", err.message);
    return [];
  }
}

export async function getPublicFaqs() {
  try {
    const db = await createConnection();
    const [rows] = await db.query(
      `SELECT id, question, answer
       FROM faqs
       WHERE status = 1
       ORDER BY id DESC`
    );

    return (Array.isArray(rows) ? rows : []).map((row) => ({
      id: row.id,
      question: row.question ?? "",
      answer: row.answer ?? "",
    }));
  } catch (err) {
    console.error("SSR getPublicFaqs fallback:", err.message);
    return [];
  }
}
