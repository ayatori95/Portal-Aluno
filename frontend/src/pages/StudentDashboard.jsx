import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const StudentDashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [grades, setGrades] = useState([]);

    useEffect(() => {
        loadGrades();
    }, []);

    const loadGrades = async () => {
        try {
            const data = await api.getMyGrades();
            setGrades(data);
        } catch (err) {
            console.error('Erro ao carregar notas', err);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getGradeColor = (value) => {
        if (value >= 6) return 'var(--success)';
        if (value >= 4) return '#facc15'; // Yellow
        return 'var(--error)';
    };

    return (
        <div className="container">
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <h1>Painel do Aluno</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Boletim de {user?.name}</p>
                </div>
                <button onClick={handleLogout} style={{ width: 'auto', background: 'rgba(255,255,255,0.1)' }}>Sair</button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                {grades.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>Nenhuma nota lançada ainda.</p>
                ) : (
                    grades.map((grade) => (
                        <div key={grade.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                            <h3 style={{ marginBottom: '0.5rem' }}>{grade.subject}</h3>
                            <div style={{
                                fontSize: '3rem',
                                fontWeight: 'bold',
                                color: getGradeColor(grade.value),
                                margin: '1rem 0'
                            }}>
                                {grade.value}
                            </div>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                Lançado em: {new Date(grade.created_at).toLocaleDateString()}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default StudentDashboard;
