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
    const { outletName } = req.query;

    if (!outletName) {
      return res.status(400).json({ message: 'Outlet name is required' });
    }

    const pool = getPool();
    const result = await pool.query('SELECT * FROM outlet_revenue($1)', [outletName]);
    res.status(200).json(result.rows[0] || { outlet: outletName, total_revenue: 0 });
  } catch (error) {
    console.error('Error fetching revenue:', error);
    res.status(500).json({ message: 'Error fetching revenue data' });
  }
}
