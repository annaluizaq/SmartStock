const db = require('../config/database');

async function list() {
  const { rows } = await db.query('SELECT * FROM products ORDER BY id DESC');
  return rows;
}

async function getById(id) {
  const { rows } = await db.query('SELECT * FROM products WHERE id = $1', [id]);
  return rows[0];
}

async function create(data) {
  const { name, category, description = '', quantity = 0, minimum_stock = 0, price = 0 } = data;
  const { rows } = await db.query(
    `INSERT INTO products (name, category, description, quantity, minimum_stock, price)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
    [name, category, description, quantity, minimum_stock, price]
  );
  return rows[0];
}

async function update(id, data) {
  const { name, category, description = '', quantity, minimum_stock, price } = data;
  const { rows } = await db.query(
    `UPDATE products SET name=$1, category=$2, description=$3,
     quantity=$4, minimum_stock=$5, price=$6 WHERE id=$7 RETURNING *`,
    [name, category, description, quantity, minimum_stock, price, id]
  );
  return rows[0];
}

async function remove(id) {
  const result = await db.query('DELETE FROM products WHERE id=$1', [id]);
  return result.rowCount > 0;
}

module.exports = { list, getById, create, update, remove };