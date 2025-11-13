import getPool from '../_db.js';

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
    const pool = getPool();
    const result = await pool.query(`
      SELECT 
        o.name AS outlet,
        COALESCE(SUM(p.amount), 0) AS total_revenue,
        COUNT(DISTINCT CASE WHEN p.payment_status = 'Successful' THEN p.order_id END) AS successful_orders
      FROM outlets o
      LEFT JOIN menu_items mi ON o.outlet_id = mi.outlet_id
      LEFT JOIN ordered_items oi ON mi.item_id = oi.item_id
      LEFT JOIN orders ord ON oi.order_id = ord.order_id
      LEFT JOIN payments p ON ord.order_id = p.order_id AND p.payment_status = 'Successful'
      GROUP BY o.outlet_id, o.name
      ORDER BY total_revenue DESC
    `);
    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ message: 'Error fetching analytics data' });
  }
}
