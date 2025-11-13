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

  const pool = getPool();
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const { user_id, pickup_slot, items } = req.body;

    // Insert order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, pickup_slot) VALUES ($1, $2) RETURNING order_id',
      [user_id, pickup_slot]
    );
    
    const orderId = orderResult.rows[0].order_id;

    // Insert ordered items
    for (const item of items) {
      await client.query(
        'INSERT INTO ordered_items (order_id, item_id, quantity) VALUES ($1, $2, $3)',
        [orderId, item.item_id, item.quantity]
      );
    }

    await client.query('COMMIT');
    
    res.status(201).json({
      message: 'Order placed successfully',
      order_id: orderId
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Error placing order' });
  } finally {
    client.release();
  }
}
