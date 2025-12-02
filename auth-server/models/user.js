// routes/auth.js

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');      // 비밀번호 암호화 처리
const jwt = require('jsonwebtoken');     // 인증 토큰 생성
const User = require('../models');  // User 모델 가져오기

// ===================================
// [1] 회원 가입 (POST /api/auth/register)
// ===================================
router.post('/register', async (req, res) => {
    // 1. 클라이언트에서 보낸 아이디와 비밀번호를 받음
    const { username, password } = req.body;

    try {
        // 2. 사용자 중복 확인
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ msg: '이미 존재하는 사용자 이름입니다.' });
        }

        // 3. 새 User 객체 생성
        user = new User({ username, password });

        // 4. 비밀번호 암호화 (Hashing)
        const salt = await bcrypt.genSalt(10); // 암호화 강도 설정
        user.password = await bcrypt.hash(password, salt); // 비밀번호를 해시값으로 변환

        // 5. DB에 저장
        await user.save();

        res.status(201).json({ msg: '회원 가입 성공' });

    } catch (err) {
        console.error(err.message);
        res.status(500).send('서버 오류');
    }
});


// ===================================
// [2] 로그인 (POST /api/auth/login)
// ===================================
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        // 1. 사용자 존재 여부 확인
        let user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({ msg: '유효하지 않은 사용자 정보입니다.' });
        }

        // 2. 비밀번호 일치 확인
        // 사용자가 보낸 비밀번호와 DB의 해시된 비밀번호를 비교
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ msg: '유효하지 않은 사용자 정보입니다.' });
        }

        // 3. JWT 토큰 생성 (로그인 성공)
        const payload = {
            user: { id: user.id }
        };

        jwt.sign(
            payload,
            process.env.JWT_SECRET, // .env 파일에서 설정한 비밀 키 사용
            { expiresIn: '1h' },    // 토큰 만료 시간 (1시간)
            (err, token) => {
                if (err) throw err;
                // 클라이언트에게 토큰을 응답으로 전달
                res.json({ token }); 
            }
        );

    } catch (err) {
        console.error(err.message);
        res.status(500).send('서버 오류');
    }
});

module.exports = router;