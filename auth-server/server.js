// server.js
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const path = require('path'); // path 모듈 추가

// .env 파일의 환경 변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// === [1. 미들웨어 설정] ===
app.use(express.json());

// 💡 [새로 추가된 부분] 정적 파일 제공 폴더 설정:
// 'public' 폴더 안에 있는 HTML, CSS, JS 파일들을 웹 브라우저에서 직접 접근할 수 있게 해줍니다.
app.use(express.static(path.join(__dirname, 'public')));

// === [2. 데이터베이스 연결] ===
const connectDB = async () => {
    try {
        // MONGO_URI를 사용하여 DB 연결 시도
        await mongoose.connect(process.env.MONGO_URI);
        console.log('🔗 MongoDB 연결 성공!');
    } catch (err) {
        console.error('❌ MongoDB 연결 실패:', err.message);
        // 오류 발생 시 앱 종료
        process.exit(1);
    }
};
connectDB();

// 💡 [새로 추가된 부분] 루트 경로 ('/') 설정:
app.get('/', (req, res) => {
    // 사용자가 'http://localhost:3000/'으로 접속하면 'public/sinup.html'을 보여줍니다.
    res.sendFile(path.join(__dirname, 'public', 'sinup.html'));
});

// === [3. 라우터(API 경로) 연결] ===
// routes/auth.js 파일에 정의된 인증 관련 API를 '/api/auth' 경로로 사용
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// === [4. 서버 실행] ===
app.listen(PORT, () => {
    console.log(`✅ 서버가 http://localhost:${PORT} 에서 실행 중입니다.`);
});

