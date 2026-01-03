const jwt = require('jsonwebtoken');
const db = require('../database/db');
const { comparePassword } = require('../utils/hash');

const SECRET_KEY = process.env.JWT_SECRET || 'chave-secreta-super-segura';

const login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email e senha são obrigatórios' });
    }

    db.get('SELECT * FROM users WHERE email = ?', [email], async (err, user) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!user) return res.status(401).json({ message: 'Credenciais inválidas' });

        const validPassword = await comparePassword(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ message: 'Credenciais inválidas' });
        }

        const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, SECRET_KEY, { expiresIn: '1h' });

        res.json({ token, user: { id: user.id, name: user.name, role: user.role } });
    });
};

module.exports = { login };
