const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "tutoring_db", 
  password: "olefella1951", 
  port: 5432,
});

module.exports = pool;