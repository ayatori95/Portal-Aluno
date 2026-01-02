const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    console.log('--- Iniciando Testes ---');

    // Insert Teacher
    db.run(`INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
        ['Professor Silva', 'silva@escola.com', 'hash123', 'TEACHER'],
        function (err) {
            if (err) console.error('Erro ao inserir professor:', err.message);
            else console.log(`Professor inserido com ID: ${this.lastID}`);
        });

    // Insert Student
    db.run(`INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
        ['Aluno João', 'joao@escola.com', 'hash456', 'STUDENT'],
        function (err) {
            if (err) {
                console.error('Erro ao inserir aluno:', err.message);
                return;
            }
            console.log(`Aluno inserido com ID: ${this.lastID}`);
            const studentId = this.lastID;

            // Insert Subject
            db.run(`INSERT INTO subjects (name) VALUES (?)`, ['Matemática'], function (err) {
                if (err) {
                    console.error('Erro ao inserir matéria:', err.message);
                    return;
                }
                console.log(`Matéria inserida com ID: ${this.lastID}`);
                const subjectId = this.lastID;

                // Insert Grade
                db.run(`INSERT INTO grades (student_id, subject_id, value) VALUES (?, ?, ?)`,
                    [studentId, subjectId, 8.5],
                    function (err) {
                        if (err) console.error('Erro ao inserir nota:', err.message);
                        else {
                            console.log(`Nota inserida com ID: ${this.lastID}`);

                            // Verify Grade
                            db.get(`SELECT u.name as student, s.name as subject, g.value 
                        FROM grades g 
                        JOIN users u ON g.student_id = u.id 
                        JOIN subjects s ON g.subject_id = s.id 
                        WHERE g.id = ?`, [this.lastID], (err, row) => {
                                if (err) console.error('Erro ao consultar nota:', err.message);
                                else {
                                    console.log('--- Resultado da Consulta ---');
                                    console.log(`Aluno: ${row.student}`);
                                    console.log(`Matéria: ${row.subject}`);
                                    console.log(`Nota: ${row.value}`);

                                    if (row.value === 8.5) console.log('✅ TESTE APROVADO');
                                    else console.log('❌ TESTE FALHOU');

                                    db.close(() => {
                                        console.log('Conexão fechada.');
                                    });
                                }
                            });
                        }
                    });
            });
        });
});
