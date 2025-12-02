
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 5000;


app.use(express.json());

const allowedOrigins = ['http://localhost:3000', 'https://your-frontend-domain.com']; // 프론트엔드 주소 목록
const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));


app.get('/api/data', (req, res) => {
    res.json({ 
        message: 'Hello from Node.js Server!', 
        data: [1, 2, 3],
        currentPoints: 1250 
    });
});


app.post('/api/mission/complete', (req, res) => {
    const { missionId, isCompleted } = req.body;
    
    if (isCompleted) {
        res.json({ success: true, pointsChange: 50, newTotalPoints: 1300 }); // 예시
    } else {
        res.json({ success: true, pointsChange: -50, newTotalPoints: 1200 }); // 예시
    }
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


let currentPoints = 0; 
const pointsEl = document.getElementById('user-points');
const missionList = document.getElementById('mission-list');
const calendarContainer = document.getElementById('full-calendar');
const calendarArrow = document.getElementById('calendar-arrow');
const weeklyContainer = document.getElementById('weekly-dates');
const todayDot = document.getElementById('today-dot');
const addMissionBtn = document.getElementById('add-mission-btn');
const calendarToggleBtn = document.getElementById('calendar-header');

async function fetchInitialData() {
    try {

        const response = await fetch('/api/data'); 
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        currentPoints = data.currentPoints; 
        pointsEl.innerText = currentPoints.toLocaleString();
        
        console.log('Server Data:', data);
        
        
    } catch (error) {
        console.error('Error fetching initial data:', error);
        currentPoints = 1250;
        pointsEl.innerText = currentPoints.toLocaleString();
    }
}


function initCalendar() {
    const today = new Date();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    document.getElementById('current-month').innerText = monthNames[today.getMonth()];
    weeklyContainer.innerHTML = ''; 

    const currentDay = today.getDay();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - currentDay);

   
    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        
        const dateNum = date.getDate();
        const isToday = (date.toDateString() === today.toDateString());

   
        const dotHtml = isToday ? '<div id="today-dot" class="today-dot hidden"></div>' : '';

        const dateHtml = `
            <div class="date-item ${isToday ? 'today' : 'normal'}">
                ${dateNum}
                ${dotHtml}
            </div>
        `;
        weeklyContainer.innerHTML += dateHtml;
    }

}


function toggleCheck(btn) {
    const item = btn.closest('.mission-item');
    const svg = btn.querySelector('.check-icon');
    const isCompleted = item.classList.contains('completed');
    const pointsAmount = 50; 

    if (!isCompleted) {
        item.classList.add('completed');
        btn.classList.add('checked');
        svg.classList.add('visible');
        updatePoints(pointsAmount); 
    } else {
        item.classList.remove('completed');
        btn.classList.remove('checked');
        svg.classList.remove('visible');
        updatePoints(-pointsAmount); // 포인트 차감
    }
    

    setTimeout(checkTodayDot, 50);
}


function checkTodayDot() {
    const todayDotElement = document.getElementById('today-dot'); 
    if (!todayDotElement) return;

    const completedItems = missionList.querySelectorAll('.mission-item.completed');
    if (completedItems.length > 0) {
        todayDotElement.classList.remove('hidden');
    } else {
        todayDotElement.classList.add('hidden');
    }
}


function updatePoints(amount) {
    const start = currentPoints;
    const end = currentPoints + amount;
    const duration = 500;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const val = Math.floor(start + (amount * easeProgress));
        pointsEl.innerText = val.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            currentPoints = end; 
            pointsEl.innerText = currentPoints.toLocaleString();
        }
    }
    requestAnimationFrame(animate);
}

function toggleCalendar() {
    calendarContainer.classList.toggle('expanded');
    calendarArrow.classList.toggle('rotate');
}

function addNewMission() {
    const text = prompt("새로운 미션을 입력하세요:");
    if (!text) return; 

    const newItem = document.createElement('div');
    newItem.className = "mission-item";
    
    newItem.setAttribute('data-mission-id', Date.now()); 
    
    newItem.innerHTML = `
        <span class="mission-text">${text}</span>
        <button class="check-btn">
            <svg class="check-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
        </button>
    `;

    missionList.insertBefore(newItem, missionList.firstChild);
}

function setupImageFallbacks() {
    const images = document.querySelectorAll('img[data-fallback]');
    images.forEach(img => {
        img.onerror = function() {
            const altText = this.getAttribute('alt') || '?';
            const firstChar = altText.charAt(0).toUpperCase();
            const width = this.width || 40; 
            const height = this.height || 40;
            this.src = `https://placehold.co/${width}x${height}/333c20/white?text=${firstChar}`;
            this.onerror = null; 
        };
    });
}

function setupEventListeners() {
    missionList.addEventListener('click', (e) => {
        const btn = e.target.closest('.check-btn');
        if (btn) {
            toggleCheck(btn);
        }
    });

    if (calendarToggleBtn) {
        calendarToggleBtn.addEventListener('click', toggleCalendar);
    }
    
    if (addMissionBtn) {
        addMissionBtn.addEventListener('click', addNewMission);
    }
}


document.addEventListener('DOMContentLoaded', () => {
    fetchInitialData(); 
    
    initCalendar();
    
    setupImageFallbacks();
    
    setupEventListeners(); 

});