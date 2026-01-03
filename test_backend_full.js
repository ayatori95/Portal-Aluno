const testFullFlow = async () => {
    const baseUrl = 'http://localhost:3000';
    let teacherToken = '';
    let studentToken = '';
    let studentId = 0;
    let subjectId = 0;

    console.log('=== TESTE DE INTEGRAÇÃO BACKEND ===\n');

    // 1. Login Teacher
    try {
        const res = await fetch(`${baseUrl}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'professor@escola.com', password: 'professor123' })
        });
        const data = await res.json();
        if (res.ok) {
            teacherToken = data.token;
            console.log('✅ Login Professor: OK');
        } else throw new Error(data.message);
    } catch (e) { console.error('❌ Falha Login Professor:', e.message); return; }

    // 2. Login Student (to get ID)
    try {
        const res = await fetch(`${baseUrl}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: 'aluno@escola.com', password: 'aluno123' })
        });
        const data = await res.json();
        if (res.ok) {
            studentToken = data.token;
            studentId = data.user.id;
            console.log(`✅ Login Aluno: OK (ID: ${studentId})`);
        } else throw new Error(data.message);
    } catch (e) { console.error('❌ Falha Login Aluno:', e.message); return; }

    // 3. List Subjects (as Teacher)
    try {
        const res = await fetch(`${baseUrl}/subjects`, {
            headers: { 'Authorization': `Bearer ${teacherToken}` }
        });
        const data = await res.json();
        if (res.ok && data.length > 0) {
            subjectId = data[0].id;
            console.log(`✅ Listar Matérias: OK (Usando ID: ${subjectId} - ${data[0].name})`);
        } else throw new Error('Nenhuma matéria encontrada ou erro');
    } catch (e) { console.error('❌ Falha Listar Matérias:', e.message); return; }

    // 4. Create Grade (Teacher)
    const gradeValue = 9.5;
    try {
        const res = await fetch(`${baseUrl}/grades`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${teacherToken}`
            },
            body: JSON.stringify({ student_id: studentId, subject_id: subjectId, value: gradeValue })
        });
        const data = await res.json();
        if (res.status === 201) {
            console.log('✅ Lançar Nota: OK');
        } else throw new Error(data.message || 'Erro ao lançar');
    } catch (e) { console.error('❌ Falha Lançar Nota:', e.message); return; }

    // 5. Check Grade (Student)
    try {
        const res = await fetch(`${baseUrl}/grades/my-grades`, {
            headers: { 'Authorization': `Bearer ${studentToken}` }
        });
        const data = await res.json();
        const myGrade = data.find(g => g.value === gradeValue && g.subject === 'Matemática'); // Assuming subject name check roughly or just value
        // Note: subject name depends on DB content. In test_db we inserted 'Matemática'.

        if (res.ok && data.length > 0) {
            console.log('✅ Consultar Minhas Notas: OK');
            console.log('   Notas:', data.map(d => `${d.subject}: ${d.value}`).join(', '));
        } else throw new Error('Notas não encontradas');
    } catch (e) { console.error('❌ Falha Consultar Notas:', e.message); return; }

    console.log('\n=== TODOS OS TESTES PASSARAM ===');
};

testFullFlow();
