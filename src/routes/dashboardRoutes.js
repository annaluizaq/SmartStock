const router = require('express').Router();
const controller = require('../controllers/dashboardController');

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: Indicadores gerais do estoque
 */

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Retorna os indicadores e últimas movimentações
 *     tags: [Dashboard]
 *     responses:
 *       200: { description: Resumo do estoque }
 */
router.get('/', controller.summary);

module.exports = router;