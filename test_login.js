const testLogin = async () => {
    const url = 'http://localhost:3000/auth/login';

    // Test Teacher
    console.log('--- Testando Login Professor ---');
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'professor@escola.com', password: 'professor123' })
        });
        const data = await response.json();
        if (response.ok && data.token) {
            console.log('✅ Login Professor Sucesso:', data.user.name);
        } else {
            console.error('❌ Erro Login Professor:', data);
        }
    } catch (e) { console.error('Erro de conexão:', e.message); }

    // Test Student
    console.log('\n--- Testando Login Aluno ---');
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'aluno@escola.com', password: 'aluno123' })
        });
        const data = await response.json();
        if (response.ok && data.token) {
            console.log('✅ Login Aluno Sucesso:', data.user.name);
        } else {
            console.error('❌ Erro Login Aluno:', data);
        }
    } catch (e) { console.error('Erro de conexão:', e.message); }

    // Test Wrong Password
    console.log('\n--- Testando Senha Incorreta ---');
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'aluno@escola.com', password: 'senhaerrada' })
        });
        if (response.status === 401) {
            console.log('✅ Bloqueio Senha Incorreta: OK');
        } else {
            console.error('❌ Falha teste senha incorreta');
        }
    } catch (e) { console.error('Erro de conexão:', e.message); }
};

testLogin();
