import getPool from '../../_db.js';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With, Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ message: 'User ID is required' });
    }

    const pool = getPool();
    const result = await pool.query(`
      SELECT 
        o.order_id,
        o.order_time,
        o.pickup_slot,
        o.status,
        u.name as customer_name,
        p.amount as total_amount,
        p.method as payment_method,
        p.payment_status,
        json_agg(
          json_build_object(
            'item_id', mi.item_id,
            'name', mi.name,
            'price', mi.price,
            'quantity', oi.quantity
          )
        ) as items
      FROM orders o
      JOIN users u ON o.user_id = u.user_id
      LEFT JOIN ordered_items oi ON o.order_id = oi.order_id
      LEFT JOIN menu_items mi ON oi.item_id = mi.item_id
      LEFT JOIN payments p ON o.order_id = p.order_id
      WHERE o.user_id = $1
      GROUP BY o.order_id, o.order_time, o.pickup_slot, o.status, u.name, p.amount, p.method, p.payment_status
      ORDER BY o.order_time DESC
    `, [userId]);
    
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ message: 'Error fetching orders' });
  }
}
