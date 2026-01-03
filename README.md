# Portal do Aluno

Sistema para gerenciamento de notas escolares, desenvolvido para facilitar o lançamento de médias por professores e a consulta por alunos.

## Sobre o Projeto
Este projeto é desenvolvido em etapas. Atualmente, encontra-se na fase de implementação do banco de dados.

## Tecnologias
- **Banco de Dados**: SQLite
- **Runtime**: Node.js

## Como Executar
Para configurar o ambiente de banco de dados e rodar os testes:

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Crie as tabelas do banco de dados:
   ```bash
   node setup_database.js
   ```

3. Execute o script de teste (insere dados e consulta):
   ```bash
   node test_db.js
   ```

## Roadmap / Tarefas

### Fase 1: Banco de Dados (Concluído)
- [x] Planejamento do Schema (Usuários, Matérias, Notas)
- [x] Script de inicialização (DDL)
- [x] Configuração do SQLite
- [x] Testes de inserção e consulta

### Fase 2: Backend (Próxima Etapa)
- [x] Setup do Servidor Express
- [x] Implementação de Autenticação (JWT + Bcrypt)
- [x] Rotas de Autenticação (Login)
- [x] Rotas de Matérias (Listar)
- [x] Rotas de Notas (Professor: Lançar/Editar)
- [x] Rotas de Notas (Aluno: Consultar)

### Fase 3: Frontend
- [ ] Interface de Login
- [ ] Dashboard do Aluno
- [ ] Dashboard do Professor
