const mysql = require("mysql2/promise");
const config = require("./env");

const pool = mysql.createPool({
  host: config.DB.HOST,
  port: config.DB.PORT,
  user: config.DB.USER,
  password: config.DB.PASSWORD,
  database: config.DB.NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl:
    config.NODE_ENV === "production"
      ? { rejectUnauthorized: true }
      : false,
});

module.exports = pool;