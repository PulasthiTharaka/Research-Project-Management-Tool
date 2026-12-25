const request = require('supertest')
const mongoose = require('mongoose')
const app = require('../server');

//needs a MongoDB instance reachable through MONGODB_URL
afterAll(() => mongoose.disconnect())

test('Should add topic details', async () => {
    await request(app).post('/topic/add')
        .send({
            group: "aaaa",
            category: "aaaa",
            topic: "aaaaa",
            leader: "aaaaa"
        })
        .expect(200)
})
