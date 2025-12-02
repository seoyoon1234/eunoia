
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 5000;


const corsOptions = {
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
};
app.use(cors(corsOptions));

app.use(express.json());

app.get('/api/data', (req, res) => {
    console.log('GET /api/data 요청 수신');
    
    res.json({ 
        message: 'Hello from Node.js Server!', 
        data: [
            { id: 1, date: '2025-10-20', content: '첫 번째 게시물의 내용입니다. 이는 서버에서 동적으로 로드된 데이터입니다.' },
            { id: 2, date: '2025-10-21', content: '두 번째 게시물의 내용입니다. 더 많은 내용을 담고 있습니다.' }
        ] 
    });
});

app.listen(port, () => {
    console.log(`🚀 Server is running on http://localhost:${port}`);
});

// 필요한 모듈: 'express', 'cors'
// 설치 명령어: npm install express cors