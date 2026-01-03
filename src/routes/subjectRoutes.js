const express = require('express');
const router = express.Router();
const subjectController = require('../controllers/subjectController');
const { authenticateToken } = require('../middlewares/authMiddleware');

router.get('/', authenticateToken, subjectController.listSubjects);

module.exports = router;
