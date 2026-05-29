import pool from "../config/db.js";

export const getDashboardStats = async (req, res) => {
  try {
    const totalPosts = await pool.query("SELECT COUNT(*) FROM posts");
    const totalUsers = await pool.query("SELECT COUNT(*) FROM users");
    const totalComments = await pool.query("SELECT COUNT(*) FROM comments");

    res.json({
      posts: parseInt(totalPosts.rows[0].count, 10) || 0,
      users: parseInt(totalUsers.rows[0].count, 10) || 0,
      comments: parseInt(totalComments.rows[0].count, 10) || 0,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};