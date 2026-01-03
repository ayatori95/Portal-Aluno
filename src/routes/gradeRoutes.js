const express = require('express');
const router = express.Router();
const gradeController = require('../controllers/gradeController');
const { authenticateToken, authorizeRole } = require('../middlewares/authMiddleware');

// Lançar nota (Apenas Professor)
router.post('/', authenticateToken, authorizeRole('TEACHER'), gradeController.createGrade);

// Consultar notas por ID de aluno
router.get('/student/:id', authenticateToken, gradeController.getStudentGrades);

// Minhas notas
router.get('/my-grades', authenticateToken, gradeController.getMyGrades);

module.exports = router;
