const request = require('supertest');
const app = require('./server');
const { scrapeGoogle, scrapeNaver } = require('./scrapers');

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
  beforeEach(() => {
    // 각 테스트 전에 모의 함수를 초기화합니다.
    scrapeGoogle.mockClear();
    scrapeNaver.mockClear();
  });

  it('should return 400 if query parameter is missing', async () => {
    const response = await request(app).get('/api/search');
    expect(response.statusCode).toBe(400);
    expect(response.body.error).toBe('Query parameter is required');
  });

  it('should call both scrapers and return their results', async () => {
    const testQuery = 'hello world';
    const mockGoogleResults = [
      { title: 'Google Result', link: 'http://google.com', summary: 'A google result.' }
    ];
    const mockNaverResults = [
      { title: 'Naver Result', link: 'http://naver.com', summary: 'A naver result.' }
    ];
    
    // 각 스크레이퍼가 모의 결과를 반환하도록 설정합니다.
    scrapeGoogle.mockResolvedValue(mockGoogleResults);
    scrapeNaver.mockResolvedValue(mockNaverResults);

    const response = await request(app).get(`/api/search?query=${testQuery}`);

    expect(response.statusCode).toBe(200);
    
    // 각 스크레이퍼가 올바른 쿼리로 호출되었는지 확인합니다.
    expect(scrapeGoogle).toHaveBeenCalledWith(testQuery);
    expect(scrapeNaver).toHaveBeenCalledWith(testQuery);
    
    // 응답 본문이 모의 결과와 일치하는지 확인합니다.
    expect(response.body.googleResults).toEqual(mockGoogleResults);
    expect(response.body.naverResults).toEqual(mockNaverResults);
  });
});
