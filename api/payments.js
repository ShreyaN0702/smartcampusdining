import getPool from './_db.js';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With, Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { order_id, user_id, amount, method } = req.body;

    const pool = getPool();
    const result = await pool.query(
      `INSERT INTO payments (order_id, user_id, amount, method, date, time, payment_status) 
       VALUES ($1, $2, $3, $4, CURRENT_DATE, CURRENT_TIME, 'Successful') RETURNING *`,
      [order_id, user_id, amount, method]
    );
    
    res.status(201).json({
      message: 'Payment processed successfully',
      payment: result.rows[0]
    });
  } catch (error) {
    console.error('Error processing payment:', error);
    res.status(500).json({ message: 'Error processing payment' });
  }
}
