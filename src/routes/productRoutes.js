const router = require('express').Router();
const controller = require('../controllers/productController');

/**
 * @swagger
 * tags:
 *   name: Produtos
 *   description: Cadastro e consulta de produtos
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Lista todos os produtos
 *     tags: [Produtos]
 *     responses:
 *       200:
 *         description: Lista de produtos
 */
router.get('/', controller.list);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Busca um produto pelo ID
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Produto encontrado }
 *       404: { description: Produto não encontrado }
 */
router.get('/:id', controller.getById);

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Cadastra um produto
 *     tags: [Produtos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, category]
 *             properties:
 *               name: { type: string }
 *               category: { type: string }
 *               description: { type: string }
 *               quantity: { type: integer }
 *               minimum_stock: { type: integer }
 *               price: { type: number }
 *     responses:
 *       201: { description: Produto cadastrado }
 */
router.post('/', controller.create);

/**
 * @swagger
 * /api/products/{id}:
 *   put:
 *     summary: Atualiza um produto
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200: { description: Produto atualizado }
 */
router.put('/:id', controller.update);

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Exclui um produto
 *     tags: [Produtos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Produto excluído }
 */
router.delete('/:id', controller.remove);

module.exports = router;