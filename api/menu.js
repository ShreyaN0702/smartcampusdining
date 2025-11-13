import getPool from './_db.js';

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With, Content-Type, Accept, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const pool = getPool();

  try {
    if (req.method === 'GET') {
      const result = await pool.query(`
        SELECT mi.*, o.name as outlet_name 
        FROM menu_items mi 
        JOIN outlets o ON mi.outlet_id = o.outlet_id 
        ORDER BY o.name, mi.category, mi.name
      `);
      return res.status(200).json(result.rows);
    }

    if (req.method === 'POST') {
      const { name, price, dietary_classification, category, calories, protein, sugar, outlet_id } = req.body;
      
      const result = await pool.query(
        `INSERT INTO menu_items (name, price, dietary_classification, category, calories, protein, sugar, outlet_id) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
        [name, price, dietary_classification, category, calories, protein, sugar, outlet_id]
      );
      
      return res.status(201).json({
        message: 'Menu item added successfully',
        item: result.rows[0]
      });
    }

    return res.status(405).json({ message: 'Method not allowed' });
  } catch (error) {
    console.error('Menu error:', error);
    res.status(500).json({ message: 'Error processing menu request' });
  }
}
