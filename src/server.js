const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');
const subjectRoutes = require('./routes/subjectRoutes');
const gradeRoutes = require('./routes/gradeRoutes');

// Routes
app.use('/auth', authRoutes);
app.use('/subjects', subjectRoutes);
app.use('/grades', gradeRoutes);

app.get('/', (req, res) => {
    res.send('Portal do Aluno API is running');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
