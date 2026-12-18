process.env.JWT_SECRET = 'segredo-de-teste';

const request = require('supertest');
const app = require('../src/app');

// cria um utilizador e devolve o token
async function registar(username) {
    const res = await request(app)
        .post('/api/auth/register')
        .send({ username, email: `${username}@teste.pt`, password: '123456' });
    return res.body.token;
}

const auth = (token) => ({ Authorization: `Bearer ${token}` });

describe('Autenticação', () => {
    test('registo cria o utilizador e devolve token (201)', async () => {
        const res = await request(app)
            .post('/api/auth/register')
            .send({ username: 'ana', email: 'ana@teste.pt', password: '123456' });
        expect(res.status).toBe(201);
        expect(res.body.token).toBeDefined();
    });

    test('registo repetido dá 409', async () => {
        const body = { username: 'rui', email: 'rui@teste.pt', password: '123456' };
        await request(app).post('/api/auth/register').send(body);
        const res = await request(app).post('/api/auth/register').send(body);
        expect(res.status).toBe(409);
    });

    test('login com a password errada dá 401', async () => {
        await registar('joao');
        const res = await request(app)
            .post('/api/auth/login')
            .send({ email: 'joao@teste.pt', password: 'errada' });
        expect(res.status).toBe(401);
    });

    test('rota protegida sem token dá 401', async () => {
        const res = await request(app).get('/api/backlog');
        expect(res.status).toBe(401);
    });
});

describe('Reviews', () => {
    test('criar review devolve 201', async () => {
        const token = await registar('maria');
        const res = await request(app)
            .post('/api/reviews').set(auth(token))
            .send({ gameId: 1942, rating: 4, text: 'Muito bom' });
        expect(res.status).toBe(201);
        expect(res.body.text).toBe('Muito bom');
    });

    test('rating inválido dá 400', async () => {
        const token = await registar('pedro');
        const res = await request(app)
            .post('/api/reviews').set(auth(token))
            .send({ gameId: 1942, rating: 9 });
        expect(res.status).toBe(400);
    });

    test('editar a review de outra pessoa dá 403', async () => {
        const dono = await registar('dono');
        const intruso = await registar('intruso');
        const criada = await request(app)
            .post('/api/reviews').set(auth(dono))
            .send({ gameId: 1942, rating: 5, text: 'Minha' });

        const res = await request(app)
            .put(`/api/reviews/${criada.body.id}`).set(auth(intruso))
            .send({ rating: 1, text: 'Roubada' });
        expect(res.status).toBe(403);
    });

    test('apagar a própria review dá 204', async () => {
        const token = await registar('sara');
        const criada = await request(app)
            .post('/api/reviews').set(auth(token))
            .send({ gameId: 1942, rating: 3 });
        const res = await request(app)
            .delete(`/api/reviews/${criada.body.id}`).set(auth(token));
        expect(res.status).toBe(204);
    });
});

describe('Backlog', () => {
    test('adicionar um jogo dá 201 e repetir não duplica', async () => {
        const token = await registar('luis');
        const jogo = { gameId: 1942, name: 'The Witcher 3' };

        const primeira = await request(app).post('/api/backlog').set(auth(token)).send(jogo);
        const segunda = await request(app).post('/api/backlog').set(auth(token)).send(jogo);
        const lista = await request(app).get('/api/backlog').set(auth(token));

        expect(primeira.status).toBe(201);
        expect(segunda.status).toBe(200);
        expect(lista.body).toHaveLength(1);
    });

    test('estado inválido dá 400', async () => {
        const token = await registar('carla');
        const res = await request(app)
            .post('/api/backlog').set(auth(token))
            .send({ gameId: 1942, name: 'The Witcher 3', status: 'banana' });
        expect(res.status).toBe(400);
    });
});