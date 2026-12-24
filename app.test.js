
const request = require('supertest');
const app = require('./app');

test('Valid stock calculation', async () => {
    const response = await request(app)
        .post('/stock')
        .send({ quantity: 100, sold: 30 });

    expect(response.statusCode).toBe(200);
    expect(response.body.remaining).toBe(80);
});

test('Invalid stock calculation', async () => {
    const response = await request(app)
        .post('/stock')
        .send({ quantity: 20, sold: 30 });

    expect(response.statusCode).toBe(400);
});
