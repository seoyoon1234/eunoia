
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 3000;

app.use(cors());

app.use(express.json());


app.get('/api/data', (req, res) => {

    console.log('GET /api/data 요청 수신');
    res.json({ 
        message: 'Hello from Node.js Server!', 
        data: [100, 200, 300],
        timestamp: new Date().toISOString()
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});


class SideDrawer {
    constructor(drawerId, toggleBtnId, closeBtnId, overlayId) {
        this.sideDrawer = document.getElementById(drawerId);
        this.menuToggleBtn = document.getElementById(toggleBtnId);
        this.drawerCloseBtn = document.getElementById(closeBtnId);
        this.overlay = document.getElementById(overlayId);

        this.initEvents();
    }

    initEvents() {
        this.menuToggleBtn.addEventListener('click', () => this.toggleMenu());
        this.drawerCloseBtn.addEventListener('click', () => this.closeMenu());
        this.overlay.addEventListener('click', () => this.closeMenu());
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
    }

    toggleMenu() {
        const isOpening = !this.sideDrawer.classList.contains('active');
        if (isOpening) {
            this.openMenu();
        } else {
            this.closeMenu();
        }
    }

    openMenu() {
        this.sideDrawer.classList.add('active');
        this.overlay.classList.add('active');
        this.menuToggleBtn.setAttribute('aria-expanded', 'true'); 
    }

    closeMenu() {
        this.sideDrawer.classList.remove('active');
        this.overlay.classList.remove('active');
        this.menuToggleBtn.setAttribute('aria-expanded', 'false');
    }
    
    handleKeydown(e) {
        if (e.key === 'Escape' && this.sideDrawer.classList.contains('active')) {
            this.closeMenu();
        }
    }
}

class CustomSwiper {
    constructor(slideContainerId, wrapperId, dotsSelector) {
        this.slideContainer = document.getElementById(slideContainerId);
        this.swiperWrapper = document.getElementById(wrapperId);
        this.dots = document.querySelectorAll(dotsSelector);

        this.currentSlide = 0;
        this.totalSlides = this.dots.length;
        this.startX = 0;
        this.isDragging = false;
        this.swipeThreshold = 50; 
        this.slideDistance = 0; 

        this.calculateSlideDistance(); 
        this.initEvents();
        this.updateSwiper();
    }

    calculateSlideDistance() {
        this.slideDistance = this.slideContainer.offsetWidth; 
        this.updateSwiper();
    }

    initEvents() {
        this.slideContainer.addEventListener('mousedown', (e) => this.handleDragStart(e));
        this.slideContainer.addEventListener('touchstart', (e) => this.handleDragStart(e));
        this.slideContainer.addEventListener('mouseup', (e) => this.handleSwipeEnd(e));
        this.slideContainer.addEventListener('touchend', (e) => this.handleSwipeEnd(e));
        this.slideContainer.addEventListener('mouseleave', () => { 
            if (this.isDragging) {
                this.handleSwipeEnd({ clientX: this.startX }); 
            }
        }); 

        window.addEventListener('resize', () => {
            this.calculateSlideDistance();
        });
    }
    
    handleDragStart(e) {
        e.preventDefault(); 
        this.startX = e.type.startsWith('mouse') ? e.clientX : e.touches[0].clientX;
        this.isDragging = true;
        this.swiperWrapper.style.transition = 'none'; 
    }

    handleSwipeEnd(e) {
        if (!this.isDragging) return;
        this.isDragging = false;
        
        const endX = e.type.startsWith('mouse') ? e.clientX : (e.changedTouches ? e.changedTouches[0].clientX : this.startX);
        const diffX = this.startX - endX;

        if (diffX > this.swipeThreshold) {
            this.goToSlide(this.currentSlide + 1); 
        } else if (diffX < -this.swipeThreshold) {
            this.goToSlide(this.currentSlide - 1); 
        } else {
            this.updateSwiper();
        }
        
        this.swiperWrapper.style.transition = 'transform 0.3s ease-out';
    }

    updateSwiper() {
        const offset = this.currentSlide * this.slideDistance;
        this.swiperWrapper.style.transform = `translateX(-${offset}px)`;

        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }
    
    goToSlide(index) {
        this.currentSlide = (index % this.totalSlides + this.totalSlides) % this.totalSlides;
        this.updateSwiper();
    }
}



document.addEventListener('DOMContentLoaded', () => {
    new SideDrawer('side-drawer', 'menu-toggle-btn', 'drawer-close-btn', 'overlay');

    const swiper = new CustomSwiper('slide-container', 'swiper-wrapper', '.swiper-pagination .dot'); 

    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            navItems.forEach(nav => nav.classList.remove('active-nav-item'));
            e.currentTarget.classList.add('active-nav-item');
        });
    });
    
    const initialActive = document.querySelector('[data-name="search"]');
    if (initialActive) {
        navItems.forEach(nav => nav.classList.remove('active-nav-item'));
        initialActive.classList.add('active-nav-item');
    }

    async function fetchData() {
        try {
            // 프록시를 사용하거나 같은 출처에서 실행된다고 가정하고 상대 경로 사용
            const response = await fetch('/api/data'); 
            // 프록시 설정이 없다면: 'http://localhost:5000/api/data'
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log('Server Data Received:', data);
            
            // 4단계: 받아온 데이터로 페이지 업데이트 예시
            // 예: 서버에서 받은 메시지를 DOM에 표시
            const messageElement = document.getElementById('server-message');
            if (messageElement) {
                messageElement.textContent = data.message;
            }
            
        } catch (error) {
            console.error(' Error fetching data:', error);
        }
    }

    fetchData(); 
});