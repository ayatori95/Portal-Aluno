const sqlite3 = require('sqlite3').verbose();
const readline = require('readline');
const { hashPassword } = require('./src/utils/hash');

const db = new sqlite3.Database('./database.sqlite');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const question = (query) => new Promise((resolve) => rl.question(query, resolve));

const menu = async () => {
    console.log('\n=== Gerenciador Portal do Aluno ===');
    console.log('1. Criar Novo Aluno');
    console.log('2. Criar Novo Professor');
    console.log('3. Criar Nova Matéria');
    console.log('4. Sair');

    const choice = await question('Escolha uma opção: ');

    switch (choice) {
        case '1': await createStudent(); break;
        case '2': await createTeacher(); break;
        case '3': await createSubject(); break;
        case '4':
            console.log('Saindo...');
            db.close();
            rl.close();
            process.exit(0);
            break;
        default:
            console.log('Opção inválida!');
            await menu();
    }
};

const createStudent = async () => {
    console.log('\n--- Novo Aluno ---');
    const name = await question('Nome: ');
    const email = await question('Email: ');
    const password = await question('Senha: ');

    const hashedPassword = await hashPassword(password);

    db.run(`INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
        [name, email, hashedPassword, 'STUDENT'],
        function (err) {
            if (err) console.error('Erro:', err.message);
            else console.log(`Aluno cadastrado com sucesso! (ID: ${this.lastID})`);
            menu();
        });
};

const createTeacher = async () => {
    console.log('\n--- Novo Professor ---');
    const name = await question('Nome: ');
    const email = await question('Email: ');
    const password = await question('Senha: ');

    const hashedPassword = await hashPassword(password);

    db.run(`INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)`,
        [name, email, hashedPassword, 'TEACHER'],
        function (err) {
            if (err) console.error('Erro:', err.message);
            else console.log(`Professor cadastrado com sucesso! (ID: ${this.lastID})`);
            menu();
        });
};

const createSubject = async () => {
    console.log('\n--- Nova Matéria ---');
    const name = await question('Nome da Matéria: ');

    db.run(`INSERT INTO subjects (name) VALUES (?)`, [name], function (err) {
        if (err) console.error('Erro:', err.message);
        else console.log(`Matéria cadastrada com sucesso! (ID: ${this.lastID})`);
        menu();
    });
};

// Start
menu();
