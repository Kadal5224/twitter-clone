import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DB,
});
export default async function handler(req, res) {
    console.log("Incoming body:", req.body);

    const { username, password } = req.body

    try {
        const insertQuery = 'INSERT INTO test_users (username, password) VALUES ($1, $2) RETURNING id, username';
        const insertResult = await pool.query(insertQuery, [username, password]);
      
      const newUser = insertResult.rows[0];

      res.status(200).json({
        success: true,
        message: 'User created successfully',
        user: {
          id: newUser.id,
          username: newUser.username
        }
      });
    } catch (error) {
    console.error('❌ DB Insert Error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Database error',
      error: error.message,
    });
}

    
}