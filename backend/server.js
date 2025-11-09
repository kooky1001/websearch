const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// 프론트엔드 요청을 허용하기 위한 CORS 설정
app.use(cors());

// 기본 라우트 설정
app.get('/', (req, res) => {
  res.send('Hello, this is the backend server!');
});

const { scrapeGoogle, scrapeNaver } = require('./scrapers');

// API 라우트 예시 (추후 확장)
app.get('/api/search', async (req, res) => {
  const { query } = req.query;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  try {
    const [googleResults, naverResults] = await Promise.all([
      scrapeGoogle(query),
      scrapeNaver(query),
    ]);
    res.json({ googleResults, naverResults });
  } catch (error) {
    res.status(500).json({ error: 'Failed to scrape search results' });
  }
});

// 파일이 직접 실행될 때만 서버를 시작합니다.
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}

// 테스트를 위해 app 객체를 export 합니다.
module.exports = app;
