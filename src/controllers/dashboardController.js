const db = require('../config/database');

async function summary(req, res, next) {
  try {
    const totals = await db.query(
      `SELECT COUNT(*)::int AS total_products,
       COALESCE(SUM(quantity), 0)::int AS total_quantity,
       COUNT(*) FILTER (WHERE quantity <= minimum_stock)::int AS low_stock
       FROM products`
    );
    const latest = await db.query(
      `SELECT m.*, p.name AS product_name
       FROM movements m JOIN products p ON p.id=m.product_id
       ORDER BY m.created_at DESC, m.id DESC LIMIT 5`
    );
    res.json({ ...totals.rows[0], latest_movements: latest.rows });
  } catch (err) { next(err); }
}

module.exports = { summary };