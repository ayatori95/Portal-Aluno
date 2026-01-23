import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const TeacherDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const [subjects, setSubjects] = useState([]);
    const [selectedSubject, setSelectedSubject] = useState('');
    const [studentId, setStudentId] = useState('');
    const [gradeValue, setGradeValue] = useState('');
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        loadSubjects();
    }, []);

    const loadSubjects = async () => {
        try {
            const data = await api.getSubjects();
            setSubjects(data);
            if (data.length > 0) setSelectedSubject(data[0].id);
        } catch (err) {
            console.error('Erro ao carregar matérias', err);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ type: '', text: '' });

        try {
            await api.createGrade({
                student_id: parseInt(studentId),
                subject_id: parseInt(selectedSubject),
                value: parseFloat(gradeValue)
            });
            setMessage({ type: 'success', text: 'Nota lançada com sucesso!' });
            setGradeValue(''); // Reset grade only
        } catch (err) {
            setMessage({ type: 'error', text: err.message || 'Erro ao lançar nota' });
        }
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Painel do Professor</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Bem-vindo, {user?.name}</p>
                </div>
                <button onClick={handleLogout} style={{ width: 'auto', background: 'rgba(255,255,255,0.1)' }}>Sair</button>
            </header>

            <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h3>Lançar Nota</h3>

                <form onSubmit={handleSubmit}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Matéria</label>
                        <select
                            value={selectedSubject}
                            onChange={(e) => setSelectedSubject(e.target.value)}
                            required
                        >
                            <option value="" disabled>Selecione uma matéria</option>
                            {subjects.map(sub => (
                                <option key={sub.id} value={sub.id}>{sub.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>ID do Aluno</label>
                        <input
                            type="number"
                            placeholder="Ex: 2"
                            value={studentId}
                            onChange={(e) => setStudentId(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Nota (0-10)</label>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="10"
                            placeholder="Ex: 8.5"
                            value={gradeValue}
                            onChange={(e) => setGradeValue(e.target.value)}
                            required
                        />
                    </div>

                    {message.text && (
                        <div className="error-msg" style={{ color: message.type === 'success' ? 'var(--success)' : 'var(--error)' }}>
                            {message.text}
                        </div>
                    )}

                    <button type="submit">Confirmar Lançamento</button>
                </form>
            </div>
        </div>
    );
};

export default TeacherDashboard;
