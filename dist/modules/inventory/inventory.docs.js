"use strict";
/**
 * @swagger
 * tags:
 *   - name: Inventory
 */
/**
 * @swagger
 * /api/inventory/list:
 *   get:
 *     tags: [Inventory]
 *     summary: Get inventory list
 *     description: Retrieve a paginated list of product inventories
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: Successfully retrieved inventory list
 */
/**
 * @swagger
 * /api/inventory/report:
 *   get:
 *     tags: [Inventory]
 *     summary: Inventory stock report
 *     description: Retrieve inventory stock movement report (IN, OUT, ADJUST)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           example: 10
 *         description: Number of items per page
 *       - in: query
 *         name: product_id
 *         schema:
 *           type: integer
 *           example: 1
 *         description: Filter by product ID
 *       - in: query
 *         name: action
 *         schema:
 *           type: string
 *           enum: [IN, OUT, ADJUST]
 *         description: Filter by stock action
 *       - in: query
 *         name: start_date
 *         schema:
 *           type: string
 *           format: date
 *           example: 2026-02-01
 *         description: Start date filter
 *       - in: query
 *         name: end_date
 *         schema:
 *           type: string
 *           format: date
 *           example: 2026-02-07
 *         description: End date filter
 *     responses:
 *       200:
 *         description: Successfully retrieved inventory report
 */
/**
 * @swagger
 * /api/inventory:
 *   patch:
 *     tags: [Inventory]
 *     summary: Update product inventory
 *     description: Update product stock using row-level locking and audit logging
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [product_id, action, quantity]
 *             properties:
 *               product_id:
 *                 type: integer
 *                 example: 1
 *               action:
 *                 type: string
 *                 enum: [IN, OUT, ADJUST]
 *                 example: IN
 *               quantity:
 *                 type: integer
 *                 example: 10
 *               note:
 *                 type: string
 *                 example: Restock from supplier
 *     responses:
 *       200:
 *         description: Inventory successfully updated
 */
