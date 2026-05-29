import pool from "../config/db.js";

export const createPost = async (req, res) => {
  const { title, content, author, type } = req.body;

  // Handle optional image file upload
  const image = req.file ? req.file.filename : null;

  // Generate unique URL-friendly slug
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "") + "-" + Date.now();

  // Set default type to 'Puisi' if not provided
  const postType = type || "Puisi";
  const authorName = author || "Anonim";

  try {
    await pool.query(
      `
      INSERT INTO posts
      (title, content, image, author_name, slug, type)
      VALUES ($1, $2, $3, $4, $5, $6)
      `,
      [title, content, image, authorName, slug, postType]
    );

    res.json({
      message: "Postingan berhasil dibuat",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getPosts = async (req, res) => {
  try {
    const posts = await pool.query(
      "SELECT * FROM posts ORDER BY created_at DESC"
    );

    res.json(posts.rows);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

export const getPostById = async (req, res) => {
  try {
    const post = await pool.query(
      "SELECT * FROM posts WHERE id=$1",
      [req.params.id]
    );

    if (post.rows.length === 0) {
      return res.status(404).json({
        message: "Postingan tidak ditemukan",
      });
    }

    res.json(post.rows[0]);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};