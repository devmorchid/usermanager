const { pool } = require("../config/db");

const createUser = async (username, email, password) => {
  const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
  await pool.query(sql, [username, email, password]);
};

const findUserByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

const getAllUsers = async () => {
  const [rows] = await pool.query("SELECT id, username, email, created_at FROM users");
  return rows;
};

const deleteUserById = async (id) => {
  await pool.query("DELETE FROM users WHERE id = ?", [id]);
};

module.exports = { createUser, findUserByEmail, getAllUsers, deleteUserById };
