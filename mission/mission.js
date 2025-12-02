// 현재 포인트 변수
let currentPoints = 1250;
const pointsEl = document.getElementById('user-points');

// --- 1. 달력 초기화 함수 ---
function initCalendar() {
    const today = new Date();
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    
    // 이번 달 텍스트 업데이트
    document.getElementById('current-month').innerText = monthNames[today.getMonth()];

    const weeklyContainer = document.getElementById('weekly-dates');
    weeklyContainer.innerHTML = ''; // 초기화

    // 이번 주의 시작일(일요일) 계산
    const currentDay = today.getDay(); // 0(일) ~ 6(토)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - currentDay);

    // 일요일부터 토요일까지 7일치 날짜 생성
    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(startOfWeek.getDate() + i);
        
        const dateNum = date.getDate();
        const isToday = (date.toDateString() === today.toDateString());

        let dateHtml = '';
        if (isToday) {
            // 오늘 날짜인 경우
            dateHtml = `
                <div class="date-item today">
                    ${dateNum}
                    <div id="today-dot" class="today-dot hidden"></div>
                </div>
            `;
        } else {
            // 일반 날짜인 경우
            dateHtml = `
                <div class="date-item normal">
                    ${dateNum}
                </div>
            `;
        }
        weeklyContainer.innerHTML += dateHtml;
    }
}

// --- 2. 미션 체크 토글 함수 ---
function toggleCheck(btn) {
    const item = btn.closest('.mission-item');
    const svg = btn.querySelector('svg');
    const isCompleted = item.classList.contains('completed');

    if (!isCompleted) {
        // 체크 시 (완료) -> 포인트 증가
        item.classList.add('completed');
        btn.classList.add('checked');
        svg.classList.add('visible');
        updatePoints(50); // 50점 추가
    } else {
        // 체크 해제 시 (미완료)
        item.classList.remove('completed');
        btn.classList.remove('checked');
        svg.classList.remove('visible');
    }
    
    // 완료된 미션이 하나라도 있으면 달력의 점 표시
    setTimeout(checkTodayDot, 50);
}

// 오늘 날짜 밑에 점 표시 여부 확인
function checkTodayDot() {
    const todayDot = document.getElementById('today-dot');
    const completedItems = document.querySelectorAll('.mission-item.completed');
    if (todayDot) {
        if (completedItems.length > 0) todayDot.classList.remove('hidden');
        else todayDot.classList.add('hidden');
    }
}

// --- 3. 포인트 숫자 올라가는 애니메이션 ---
function updatePoints(amount) {
    const start = currentPoints;
    const end = currentPoints + amount;
    currentPoints = end;
    const duration = 500;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3); // ease-out 효과
        
        const val = Math.floor(start + (amount * easeProgress));
        pointsEl.innerText = val.toLocaleString();
        
        if (progress < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

// --- 4. 달력 펼치기/접기 ---
function toggleCalendar() {
    const calendar = document.getElementById('full-calendar');
    const arrow = document.getElementById('calendar-arrow');
    calendar.classList.toggle('expanded');
    arrow.classList.toggle('rotate');
}

// --- 5. 새 미션 추가하기 ---
function addNewMission() {
    const text = prompt("새로운 미션을 입력하세요:");
    if (text) {
        const list = document.getElementById('mission-list');
        const newItem = document.createElement('div');
        newItem.className = "mission-item";
        // HTML 구조 생성
        newItem.innerHTML = `
            <span class="mission-text">${text}</span>
            <button class="check-btn" onclick="toggleCheck(this)">
                <svg class="check-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
            </button>
        `;
        // 리스트의 맨 위에 추가
        list.insertBefore(newItem, list.firstChild);
    }
}

// --- 6. 이미지 에러 처리 (아이콘이 없을 때) ---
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

// 초기 실행
document.addEventListener('DOMContentLoaded', () => {
    initCalendar();
    checkTodayDot();
    setupImageFallbacks();
});