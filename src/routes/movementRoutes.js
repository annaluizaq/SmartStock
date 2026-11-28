const router = require('express').Router();
const controller = require('../controllers/movementController');

/**
 * @swagger
 * tags:
 *   name: Movimentações
 *   description: Entradas e saídas do estoque
 */

/**
 * @swagger
 * /api/movements:
 *   get:
 *     summary: Lista o histórico de movimentações
 *     tags: [Movimentações]
 *     responses:
 *       200: { description: Histórico de movimentações }
 */
router.get('/', controller.list);

/**
 * @swagger
 * /api/movements:
 *   post:
 *     summary: Registra entrada ou saída e atualiza o estoque
 *     tags: [Movimentações]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [product_id, type, quantity]
 *             properties:
 *               product_id: { type: integer }
 *               type: { type: string, enum: [entrada, saida] }
 *               quantity: { type: integer }
 *               note: { type: string }
 *     responses:
 *       201: { description: Movimentação registrada }
 *       400: { description: Dados inválidos ou estoque insuficiente }
 */
router.post('/', controller.create);

module.exports = router;