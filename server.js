
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

const app = express();
app.use(express.json());

/**
 * @swagger
 * /api/v1/auth/send-otp:
 *   post:
 *     summary: Send OTP
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *     responses:
 *       200:
 *         description: OTP sent
 */
app.post('/api/v1/auth/send-otp', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/auth/verify-otp:
 *   post:
 *     summary: Verify OTP
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               phone:
 *                 type: string
 *               otp:
 *                 type: string
 *                 example: "1234"
 *     responses:
 *       200:
 *         description: OTP verified
 */
app.post('/api/v1/auth/verify-otp', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/auth/complete-profile:
 *   post:
 *     summary: Complete Profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile completed
 */
app.post('/api/v1/auth/complete-profile', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/properties:
 *   post:
 *     summary: Add Property
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *   get:
 *     summary: Get Properties
 */
app.post('/api/v1/owner/properties', (req, res) => res.json({ success: true }));
app.get('/api/v1/owner/properties', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/properties/{propertyId}/units:
 *   post:
 *     summary: Add Unit
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               unitNumber:
 *                 type: string
 */
app.post('/api/v1/owner/properties/:propertyId/units', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/properties/{propertyId}/units/{unitId}/agreement:
 *   post:
 *     summary: Add Agreement
 *     parameters:
 *       - in: path
 *         name: propertyId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: unitId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               rent:
 *                 type: number
 *               startDate:
 *                 type: string
 */
app.post('/api/v1/owner/properties/:propertyId/units/:unitId/agreement', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/rents:
 *   get:
 *     summary: Get Rents
 */
app.get('/api/v1/owner/rents', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/rents/manual-payment:
 *   post:
 *     summary: Manual Rent Payment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               unitId:
 *                 type: string
 *               amount:
 *                 type: number
 */
app.post('/api/v1/owner/rents/manual-payment', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/rents/{unitId}/send-reminder:
 *   post:
 *     summary: Send Reminder
 *     parameters:
 *       - in: path
 *         name: unitId
 *         required: true
 *         schema:
 *           type: string
 */
app.post('/api/v1/owner/rents/:unitId/send-reminder', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/dashboard:
 *   get:
 *     summary: Dashboard
 */
app.get('/api/v1/owner/dashboard', (req, res) => res.json({ success: true }));

/**
 * @swagger
 * /api/v1/owner/dashboard/collection-summary:
 *   get:
 *     summary: Collection Summary
 */
app.get('/api/v1/owner/dashboard/collection-summary', (req, res) => res.json({ success: true }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.listen(3000, () => console.log('Server running on port 3000'));
