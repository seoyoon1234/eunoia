// Node.js (Express) 서버 코드 예시: app.js 또는 server.js

const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

// 프론트엔드 도메인을 설정합니다. 
// 개발 시에는 'http://localhost:3000' 등을 사용하고, 배포 시에는 실제 도메인으로 변경해야 합니다.
const ALLOWED_ORIGIN = 'http://localhost:3000'; // 예시: React 개발 서버 주소
// **주의:** 실제 배포 시에는 'https://your-frontend-domain.com'과 같이 안전한 주소로 변경하세요.

// CORS 설정
const corsOptions = {
    origin: ALLOWED_ORIGIN,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true, // 쿠키 등을 허용
    optionsSuccessStatus: 200 
};

app.use(cors(corsOptions)); // 특정 출처만 허용
app.use(express.json()); // JSON 요청 본문을 파싱하기 위해 추가

// 📌 API 엔드포인트
app.get('/api/data', (req, res) => {
    // 실제로는 여기서 데이터베이스 조회, 비즈니스 로직 처리 등이 들어갑니다.
    res.json({ message: 'Hello from Secure Node.js Server!', data: [10, 20, 30] });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// --- Node.js 코드 끝 ---

// 클라이언트 측 JavaScript 코드 (브라우저에서 실행)

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, createUserWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

// !!! 이 부분을 실제 Firebase Config로 대체해야 합니다!
// const firebaseConfig = { ... }; 
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;


let auth = null;
let isAuthReady = false;
const REDIRECT_URL_ON_SUCCESS = "success.html"; 

// --- Firebase 초기화 ---

async function initializeFirebase() {
    if (!firebaseConfig) {
        console.error("Firebase config is missing. Cannot initialize Firebase.");
        isAuthReady = true; 
        return;
    }

    try {
        const app = initializeApp(firebaseConfig);
        auth = getAuth(app);
        
        // *팁: 익명 인증이 필요 없다면 아래 코드는 제거할 수 있습니다.
        await signInAnonymously(auth); 

        onAuthStateChanged(auth, (user) => {
            isAuthReady = true;
            if (user) {
                console.log("Firebase Auth Ready. Current User ID:", user.uid);
            } else {
                console.log("No user signed in.");
            }
        });

    } catch (error) {
        console.error("Firebase initialization failed:", error);
        isAuthReady = true; 
    }
}

// --- 회원가입 처리 함수 ---

window.handleSignUp = async function (event) {
    event.preventDefault();
    
    const email = document.getElementById('user-id').value.trim();
    const passwordInput = document.getElementById('user-password'); 
    const confirmPasswordInput = document.getElementById('confirm-password'); 
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    const signupButton = document.getElementById('signup-button');
    const errorMessageElement = document.getElementById('error-message'); // 📌 에러 메시지 표시용 요소 (HTML에 추가 필요)

    // 에러 메시지 초기화
    if (errorMessageElement) {
        errorMessageElement.textContent = '';
    }

    // 1. 비밀번호 일치 확인 및 피드백 (UX 개선 적용)
    if (password !== confirmPassword) {
        const msg = "⚠️ 비밀번호가 일치하지 않습니다.";
        if (errorMessageElement) {
            errorMessageElement.textContent = msg; 
        } else {
             window.alert(msg); // 대체
        }
        
        confirmPasswordInput.value = ''; 
        confirmPasswordInput.focus();
        return; 
    }
    
    // 2. 인증 시스템 준비 상태 확인
    if (!isAuthReady) {
        window.alert("인증 시스템 준비 중입니다. 잠시 후 다시 시도해 주세요.");
        return;
    }
    
    // 3. 비밀번호 최소 길이 확인 (클라이언트 검증)
    if (password.length < 6) {
        const msg = "오류: 비밀번호는 최소 6자 이상이어야 합니다.";
        if (errorMessageElement) {
            errorMessageElement.textContent = msg;
        } else {
             window.alert(msg);
        }
        return;
    }

    signupButton.disabled = true;
    signupButton.textContent = "처리 중...";
    
    try {
        // 4. Firebase 회원가입 시도
        await createUserWithEmailAndPassword(auth, email, password);
        
        console.log("Sign-up successful.");
        
        // 5. 성공 시 페이지 이동
        window.location.href = REDIRECT_URL_ON_SUCCESS; 

    } catch (error) {
        // Firebase 실패 시 에러 처리
        let errorMessage = "회원가입에 실패했습니다. 다시 시도해 주세요.";
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = "오류: 이미 사용 중인 이메일(ID)입니다.";
        } else if (error.code === 'auth/invalid-email') {
            errorMessage = "오류: 유효하지 않은 이메일(ID) 형식입니다.";
        } else if (error.code === 'auth/weak-password') {
             errorMessage = "오류: 비밀번호는 최소 6자 이상이어야 합니다.";
        }
        
        if (errorMessageElement) {
            errorMessageElement.textContent = errorMessage; // 인라인 에러 메시지 표시
        } else {
            window.alert(errorMessage);
        }
        console.error("Sign-up failed:", error.code, error.message);

    } finally {
        signupButton.disabled = false;
        signupButton.textContent = "Sign Up"; // 버튼 텍스트 복구 (일관성 유지)
    }
};

window.addEventListener('load', initializeFirebase);



async function fetchData() {
  try {
   
    const response = await fetch('/api/data'); 
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log('Server Data:', data);

 
    
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}
