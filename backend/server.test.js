const request = require('supertest');
const app = require('./server'); // Express 앱을 가져옵니다.

// server.js에서 app을 export 해야 합니다.
// 현재 server.js는 app.listen을 호출하므로, 테스트 환경에서는 서버가 중복 실행되지 않도록 수정이 필요합니다.

describe('GET /', () => {
  it('should return "Hello, this is the backend server!"', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Hello, this is the backend server!');
  });
});

describe('GET /api/search', () => {
  it('should return a JSON message', async () => {
    const response = await request(app).get('/api/search');
    expect(response.statusCode).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body.message).toBe('Search API endpoint');
  });

  it('should return the query parameter if provided', async () => {
    const testQuery = 'test search term';
    const response = await request(app).get(`/api/search?query=${testQuery}`);
    expect(response.statusCode).toBe(200);
    expect(response.headers['content-type']).toMatch(/json/);
    expect(response.body.message).toBe('Search API endpoint');
    expect(response.body.query).toBe(testQuery);
  });
});
