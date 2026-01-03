const db = require('./db');
const { hashPassword } = require('../utils/hash');

const seed = async () => {
    console.log('--- Iniciando Seed ---');

    // Hash passwords
    const teacherPassword = await hashPassword('professor123');
    const studentPassword = await hashPassword('aluno123');

    db.serialize(() => {
        // Clear existing users (optional, be careful in prod)
        // db.run("DELETE FROM users"); 

        // Insert Teacher
        db.run(`INSERT OR IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
            ['Professor Silva', 'professor@escola.com', teacherPassword, 'TEACHER'],
            function (err) {
                if (err) console.error('Erro ao inserir professor:', err);
                else console.log('Professor inserido/verificado.');
            }
        );

        // Insert Student
        db.run(`INSERT OR IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
            ['Aluno Carlos', 'aluno@escola.com', studentPassword, 'STUDENT'],
            function (err) {
                if (err) console.error('Erro ao inserir aluno:', err);
                else console.log('Aluno inserido/verificado.');
            }
        );
    });

    // Close connection after a delay to ensure ops finish (serialize doesn't always block node process exit)
    setTimeout(() => {
        console.log('Seed concluído.');
        // db.close(); // db.js exports a singleton usually, be careful closing it if imported elsewhere, but here it's fine script.
    }, 1000);
};

seed();
