const service = require('../services/productService');

async function list(req, res, next) {
  try {
    const products = await service.list();
    res.json(products);
  } catch (err) { next(err); }
}

async function getById(req, res, next) {
  try {
    const product = await service.getById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Produto não encontrado.' });
    res.json(product);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const { name, category, quantity = 0, minimum_stock = 0, price = 0 } = req.body;
    if (!name || !category) return res.status(400).json({ error: 'Nome e categoria são obrigatórios.' });
    if ([quantity, minimum_stock, price].some(v => Number(v) < 0 || !Number.isFinite(Number(v)))) {
      return res.status(400).json({ error: 'Quantidade, estoque mínimo e preço devem ser válidos e não negativos.' });
    }
    const product = await service.create({ ...req.body, quantity: Number(quantity), minimum_stock: Number(minimum_stock), price: Number(price) });
    res.status(201).json(product);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const product = await service.update(req.params.id, req.body);
    if (!product) return res.status(404).json({ error: 'Produto não encontrado.' });
    res.json(product);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const removed = await service.remove(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Produto não encontrado.' });
    res.json({ message: 'Produto excluído com sucesso.' });
  } catch (err) {
    if (err.code === '23503') return res.status(409).json({ error: 'Não é possível excluir um produto que possui movimentações.' });
    next(err);
  }
}

module.exports = { list, getById, create, update, remove };