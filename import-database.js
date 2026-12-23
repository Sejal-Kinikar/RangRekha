require('dotenv').config({ path: '.env.import' });

const fs = require('fs');
const mysql = require('mysql2/promise');

async function importDatabase() {
  let connection;

  try {
    console.log('Connecting to Enzonic...');

    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      ssl: { rejectUnauthorized: true },
      multipleStatements: true
    });

    console.log('Connected successfully!');

    const [tables] = await connection.query('SHOW TABLES');

    if (tables.length > 0) {
      console.log('Import stopped: database is not empty.');
      return;
    }

    console.log('Database is empty. Starting import...');

    const sql = fs.readFileSync('rangrekha.sql', 'utf8');

    await connection.query(sql);

    console.log('Import completed successfully!');

    const [result] = await connection.query('SHOW TABLES');
    console.log('Tables created:');

    result.forEach(table => {
      console.log(Object.values(table)[0]);
    });

  } catch (error) {
    console.error('Import error:', error.message);
  } finally {
    if (connection) await connection.end();
  }
}

importDatabase();