import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '..', '.env') });

async function createTestUser() {
  let connection;
  
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'expense_tracker'
    });

    console.log('Connected to database...');

    // Hash password
    const password = 'test123456';
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert test user
    const [result] = await connection.execute(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      ['testuser123', hashedPassword]
    );

    console.log('Test user created successfully!');
    console.log('Username: testuser123');
    console.log('Password: test123456');
    console.log('User ID:', result.insertId);

  } catch (error) {
    console.error('Error creating test user:', error.message);
    console.error('Full error:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

createTestUser();
