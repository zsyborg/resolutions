// db/connection.ts
import mysql from 'mysql2/promise';

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_DATABASE,
  password: process.env.DB_USERNAME,
  database: process.env.DB_PASSWORD,
  port: 3306,
};

const db = mysql.createConnection(dbConfig);

export default db;