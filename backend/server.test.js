const request = require('supertest');
const app = require('./server');
const { scrapeGoogle } = require('./scrapers');

// scrapers.js 모듈을 모의(mock) 처리합니다.
jest.mock('./scrapers');

describe('GET /', () => {
  it('should return "Hello, this is the backend server!"', async () => {
    const response = await request(app).get('/');
    expect(response.statusCode).toBe(200);
    expect(response.text).toBe('Hello, this is the backend server!');
  });
});

describe('GET /api/search', () => {
  it('should return 400 if query parameter is missing', async () => {
    const response = await request(app).get('/api/search');
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('Query parameter is required');
  });

  it('should call scrapeGoogle with the query and return the results', async () => {
    const testQuery = 'hello world';
    const mockResults = [
      { title: 'Hello World', link: 'http://example.com', summary: 'A test result.' }
    ];
    
    // scrapeGoogle이 mockResults를 반환하도록 설정합니다.
    scrapeGoogle.mockResolvedValue(mockResults);

    const response = await request(app).get(`/api/search?query=${testQuery}`);

    expect(response.statusCode).toBe(200);
    // scrapeGoogle 함수가 올바른 쿼리로 호출되었는지 확인합니다.
    expect(scrapeGoogle).toHaveBeenCalledWith(testQuery);
    // 응답 본문이 모의 결과와 일치하는지 확인합니다.
    expect(response.body.googleResults).toEqual(mockResults);
  });
});
