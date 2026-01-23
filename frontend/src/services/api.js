const API_BASE = '/api';

const getHeaders = () => {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : ''
    };
};

export const api = {
    // Auth
    login: async (email, password) => {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    // Subjects
    getSubjects: async () => {
        const res = await fetch(`${API_BASE}/subjects`, { headers: getHeaders() });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    // Grades
    createGrade: async (data) => {
        const res = await fetch(`${API_BASE}/grades`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(data)
        });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    getStudentGrades: async (studentId) => {
        const res = await fetch(`${API_BASE}/grades/student/${studentId}`, { headers: getHeaders() });
        if (!res.ok) throw await res.json();
        return res.json();
    },

    getMyGrades: async () => {
        const res = await fetch(`${API_BASE}/grades/my-grades`, { headers: getHeaders() });
        if (!res.ok) throw await res.json();
        return res.json();
    }
};
