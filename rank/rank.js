
const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 5000;

const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000').split(',');

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(' Not allowed by CORS'));
        }
    },
    credentials: true
};

app.use(cors(corsOptions));
app.use(express.json()); 

app.get('/api/data', (req, res) => {
    console.log('API request received');
    
    const serverData = { 
        message: 'Hello from Node.js Server!', 
        timestamp: new Date().toISOString(),
        data: [10, 20, 30] 
    };

    res.status(200).json(serverData);
});

app.listen(port, () => {
    console.log(`✅ Server is running on http://localhost:${port}`);
    console.log(`Allowed Origins: ${allowedOrigins.join(', ')}`);
});

/**
 * 서버에서 데이터를 가져와 DOM을 업데이트하는 함수
 * @param {string} apiUrl - API 엔드포인트 주소
 * @param {string} elementId - 결과를 표시할 DOM 요소의 ID
 */
export async function fetchData(apiUrl, elementId = 'server-message') {
    const resultElement = document.getElementById(elementId);
    
    if (resultElement) {
        resultElement.textContent = '데이터 로딩 중...';
    }

    try {

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log(' Server Data Received:', data);

        if (resultElement) {
            resultElement.textContent = `서버 메시지: ${data.message} (데이터: ${data.data.join(', ')})`;
        }

    } catch (error) {
        console.error(' Error fetching data:', error);
        if (resultElement) {
            resultElement.textContent = `데이터 로딩 실패: ${error.message}`;
        }
    }
}


export function initializeImageFallback() {
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        img.onerror = function() {
            const altText = this.getAttribute('alt') || '?';
            const firstChar = altText.charAt(0).toUpperCase();
            
            const width = this.clientWidth || 40;
            const height = this.clientHeight || 40;
            
            this.src = `https://placehold.co/${width}x${height}/007bff/white?text=${firstChar}`; 
            
            this.onerror = null;
        };
    });
}

import { fetchData } from './fetch-api.js';
import { initializeImageFallback } from './image-fallback.js';

document.addEventListener('DOMContentLoaded', () => {
    

    const API_URL = '/api/data'; 
    fetchData(API_URL);

    initializeImageFallback();
});

