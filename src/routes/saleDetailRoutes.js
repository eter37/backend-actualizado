const express = require('express');
const router = express.Router();
const { getAll, getById, create, update, remove } = require('../controllers/saleDetailController');

/**
 * @swagger
 * tags:
 *   name: SaleDetails
 *   description: Gestión de detalles de venta
 */

/**
 * @swagger
 * /api/saledetails:
 *   get:
 *     summary: Obtener todos los detalles de venta
 *     tags: [SaleDetails]
 *     responses:
 *       200:
 *         description: Lista de detalles
 */
router.get('/', getAll);

/**
 * @swagger
 * /api/saledetails/{id}:
 *   get:
 *     summary: Obtener detalle por ID
 *     tags: [SaleDetails]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle encontrado
 *       404:
 *         description: Detalle no encontrado
 */
router.get('/:id', getById);

/**
 * @swagger
 * /api/saledetails:
 *   post:
 *     summary: Crear un detalle de venta
 *     tags: [SaleDetails]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               saleId:
 *                 type: integer
 *               productId:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *               price:
 *                 type: number
 *     responses:
 *       201:
 *         description: Detalle creado
 */
router.post('/', create);

/**
 * @swagger
 * /api/saledetails/{id}:
 *   put:
 *     summary: Actualizar un detalle de venta
 *     tags: [SaleDetails]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *               price:
 *                 type: number
 *     responses:
 *       200:
 *         description: Detalle actualizado
 */
router.put('/:id', update);

/**
 * @swagger
 * /api/saledetails/{id}:
 *   delete:
 *     summary: Eliminar un detalle de venta
 *     tags: [SaleDetails]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Detalle eliminado
 */
router.delete('/:id', remove);

module.exports = router;