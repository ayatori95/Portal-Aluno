const db = require('../database/db');

const listSubjects = (req, res) => {
    db.all('SELECT * FROM subjects', [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
};

module.exports = { listSubjects };
