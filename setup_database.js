const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

db.serialize(() => {
    console.log('Criando tabelas...');

    // Users table
    db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL CHECK(role IN ('STUDENT', 'TEACHER')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, (err) => {
        if (err) console.error('Erro ao criar tabela users:', err.message);
        else console.log('Tabela users criada (ou já existente).');
    });

    // Subjects table
    db.run(`CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )`, (err) => {
        if (err) console.error('Erro ao criar tabela subjects:', err.message);
        else console.log('Tabela subjects criada (ou já existente).');
    });

    // Grades table
    db.run(`CREATE TABLE IF NOT EXISTS grades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    subject_id INTEGER NOT NULL,
    value REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(student_id) REFERENCES users(id),
    FOREIGN KEY(subject_id) REFERENCES subjects(id)
  )`, (err) => {
        if (err) console.error('Erro ao criar tabela grades:', err.message);
        else console.log('Tabela grades criada (ou já existente).');
    });
});

db.close(() => {
    console.log('Conexão fechada.');
});
