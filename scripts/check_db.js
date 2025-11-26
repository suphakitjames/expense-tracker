import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '..', '.env') });

async function checkDatabase() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'expense_tracker'
    });

    console.log('✓ Connected to database successfully!');
    console.log(`Database: ${process.env.DB_NAME || 'expense_tracker'}`);
    console.log('');

    // Check users table
    const [users] = await connection.execute('SELECT id, username FROM users');
    console.log(`Users table: ${users.length} user(s) found`);
    if (users.length > 0) {
      console.log('Existing users:');
      users.forEach((user) => {
        console.log(`  - ID: ${user.id}, Username: ${user.username}`);
      });
    }
    console.log('');

    // Check transactions table
    const [transactions] = await connection.execute('SELECT COUNT(*) as count FROM transactions');
    console.log(`Transactions table: ${transactions[0].count} transaction(s) found`);

  } catch (error) {
    console.error('✗ Error connecting to database:');
    console.error('  Message:', error.message);
    if (error.code) {
      console.error('  Code:', error.code);
    }
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

checkDatabase();
