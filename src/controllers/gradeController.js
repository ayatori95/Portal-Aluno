const db = require('../database/db');

// Criar nota (Professor apenas)
const createGrade = (req, res) => {
    const { student_id, subject_id, value } = req.body;

    if (!student_id || !subject_id || value === undefined) {
        return res.status(400).json({ message: 'Dados incompletos' });
    }

    const stmt = db.prepare('INSERT INTO grades (student_id, subject_id, value) VALUES (?, ?, ?)');
    stmt.run([student_id, subject_id, value], function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: this.lastID, message: 'Nota lançada com sucesso' });
    });
    stmt.finalize();
};

// Listar notas de um aluno (Professor ou o próprio aluno)
const getStudentGrades = (req, res) => {
    const studentId = parseInt(req.params.id);

    // Verificação de permissão: Se não for professor, ID deve ser o do próprio usuário
    if (req.user.role !== 'TEACHER' && req.user.id !== studentId) {
        return res.status(403).json({ message: 'Acesso negado' });
    }

    const query = `
        SELECT g.id, s.name as subject, g.value, g.created_at 
        FROM grades g
        JOIN subjects s ON g.subject_id = s.id
        WHERE g.student_id = ?
    `;

    db.all(query, [studentId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

// Atalho para minhas notas
const getMyGrades = (req, res) => {
    req.params.id = req.user.id; // Redireciona lógica usando ID do token
    getStudentGrades(req, res);
};

module.exports = { createGrade, getStudentGrades, getMyGrades };
