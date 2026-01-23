const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

const query = (sql) => {
    return new Promise((resolve, reject) => {
        db.all(sql, [], (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
};

(async () => {
    try {
        console.log("--- Visualizando Banco de Dados ---");

        const users = await query("SELECT id, name, email, role FROM users");
        console.log("\n[Tabela: users]");
        if (users.length > 0) console.table(users);
        else console.log(" (Vazia)");

        const subjects = await query("SELECT * FROM subjects");
        console.log("\n[Tabela: subjects]");
        if (subjects.length > 0) console.table(subjects);
        else console.log(" (Vazia)");

        const grades = await query(`
            SELECT g.id, u.name as Aluno, s.name as Materia, g.value as Nota, g.created_at
            FROM grades g
            JOIN users u ON g.student_id = u.id
            JOIN subjects s ON g.subject_id = s.id
        `);
        console.log("\n[Tabela: grades]");
        if (grades.length > 0) console.table(grades);
        else console.log(" (Vazia)");

    } catch (err) {
        console.error("Erro ao ler banco:", err);
    } finally {
        db.close();
    }
})();
