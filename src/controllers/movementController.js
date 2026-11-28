const db = require('../config/database');

async function list(req, res, next) {
  try {
    const { rows } = await db.query(
      `SELECT m.*, p.name AS product_name
       FROM movements m JOIN products p ON p.id = m.product_id
       ORDER BY m.created_at DESC, m.id DESC`
    );
    res.json(rows);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  const { product_id, type, quantity, note = '' } = req.body;
  const amount = Number(quantity);
  if (!product_id || !['entrada', 'saida'].includes(type) || !Number.isInteger(amount) || amount <= 0) {
    return res.status(400).json({ error: 'Informe produto, tipo válido (entrada/saida) e quantidade inteira maior que zero.' });
  }

  const client = await db.connect();
  try {
    await client.query('BEGIN');
    const found = await client.query('SELECT * FROM products WHERE id=$1 FOR UPDATE', [product_id]);
    if (!found.rows[0]) {
      await client.query('ROLLBACK');
      return res.status(404).json({ error: 'Produto não encontrado.' });
    }

    const current = Number(found.rows[0].quantity);
    if (type === 'saida' && current < amount) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Estoque insuficiente para essa saída.' });
    }

    const newQuantity = type === 'entrada' ? current + amount : current - amount;
    await client.query('UPDATE products SET quantity=$1 WHERE id=$2', [newQuantity, product_id]);
    const inserted = await client.query(
      `INSERT INTO movements (product_id, type, quantity, note)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [product_id, type, amount, note]
    );
    await client.query('COMMIT');
    res.status(201).json({ ...inserted.rows[0], product_name: found.rows[0].name, stock_after: newQuantity });
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
}

module.exports = { list, create };