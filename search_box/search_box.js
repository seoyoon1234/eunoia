
const express = require('express');
const cors = require('cors');
const app = express();
const port = 5000;

const ALLOWED_ORIGIN = 'http://localhost:3000'; 

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || origin === ALLOWED_ORIGIN || process.env.NODE_ENV !== 'production') {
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
        serverTime: new Date().toISOString()
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});


class Swiper {
    constructor(containerId, wrapperId, dotSelector, slidePadding = 20) {
        this.container = document.getElementById(containerId);
        this.wrapper = document.getElementById(wrapperId);
        this.dots = document.querySelectorAll(dotSelector);
        
        this.totalSlides = this.dots.length;
        this.currentSlide = 0;
        this.intervalId = null; 
        
        this.isDragging = false;
        this.startX = 0;
        this.currentTranslate = 0;
        this.swipeThreshold = 50; 
        
        this.slideDistance = this.container.offsetWidth; 
        this.containerPadding = slidePadding; 
        

        this.initListeners();
    }

  
    updateWrapperPosition() {
        let offset = 0;
        if (this.currentSlide > 0) {
            offset = this.slideDistance + this.containerPadding; 
        }

        this.wrapper.style.transform = `translateX(-${offset}px)`;
        
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentSlide);
        });
    }



    goToSlide(index) {

        this.currentSlide = (index % this.totalSlides + this.totalSlides) % this.totalSlides;
        this.updateWrapperPosition();
    }

    nextSlide() {
        this.goToSlide(this.currentSlide + 1);
    }
   

    startAutoSlide() {
        if (!this.intervalId) {
            this.intervalId = setInterval(() => this.nextSlide(), 7000); 
        }
    }

    stopAutoSlide() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
    

    handleStart = (e) => {
        this.isDragging = true;
        this.wrapper.style.transition = 'none'; 
        this.stopAutoSlide();

        this.startX = e.clientX || e.touches[0].clientX;
        

    }

    handleEnd = (e) => {
        if (!this.isDragging) return;
        this.isDragging = false;
        
        const endX = e.clientX || (e.changedTouches ? e.changedTouches[0].clientX : this.startX); 
        const diffX = this.startX - endX;
        
        if (diffX > this.swipeThreshold) { 
            this.goToSlide(this.currentSlide + 1);
        } else if (diffX < -this.swipeThreshold) {
            this.goToSlide(this.currentSlide - 1);
        } else {
            this.updateWrapperPosition(); 
        }
        
        this.wrapper.style.transition = 'transform 0.3s ease-out';
        this.startAutoSlide();
    }


    initListeners() {
        this.container.addEventListener('mousedown', (e) => this.handleStart(e));
        this.container.addEventListener('mouseup', this.handleEnd);
        this.container.addEventListener('mouseleave', () => { if(this.isDragging) this.handleEnd({ clientX: this.startX }) }); 
        
        this.container.addEventListener('touchstart', (e) => this.handleStart(e.touches[0]));
        this.container.addEventListener('touchend', this.handleEnd);
    }
}



function AppController() {
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');
    const sideDrawer = document.getElementById('side-drawer');
    const overlay = document.getElementById('overlay');
    const appContainer = document.getElementById('app-container');

    const loginModal = document.getElementById('login-modal');
    const modalConfirmBtn = document.getElementById('modal-confirm-btn');
    const modalCancelBtn = document.getElementById('modal-cancel-btn');
    
    const navItems = document.querySelectorAll('.nav-item');
    const serverMessageEl = document.getElementById('server-message');

    const mainSwiper = new Swiper('slide-container', 'swiper-wrapper', '.swiper-pagination .dot', 20);

    
    function checkLoginStatus() {
        const isLoggedIn = false; 

        if (!isLoggedIn) {
            loginModal.classList.remove('modal-hidden');
            appContainer.classList.add('app-container-dimmed');
            mainSwiper.stopAutoSlide(); 
        } else {
            loginModal.classList.add('modal-hidden');
            appContainer.classList.remove('app-container-dimmed');
            mainSwiper.startAutoSlide(); 
        }
    }

    modalConfirmBtn.addEventListener('click', () => {
        console.log("로그인 페이지로 이동합니다. (실제 구현 시 window.location.href = '/login';)");
        loginModal.classList.add('modal-hidden');
        appContainer.classList.remove('app-container-dimmed');
        mainSwiper.startAutoSlide();
    });

    modalCancelBtn.addEventListener('click', () => {
        alert("앱/웹에서 나갑니다.");
  
    });

   

    function openMenu() {
        sideDrawer.classList.add('active');
        overlay.classList.add('active');
    }

    function closeMenu() {
        sideDrawer.classList.remove('active');
        overlay.classList.remove('active');
    }

    menuToggleBtn.addEventListener('click', openMenu);
    drawerCloseBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);


    
    function handleNavItemClick(e) {
        navItems.forEach(nav => nav.classList.remove('active-nav-item'));
        e.currentTarget.classList.add('active-nav-item');

        console.log(`Maps to: ${e.currentTarget.dataset.name}`);
    }

    navItems.forEach(item => {
        item.addEventListener('click', handleNavItemClick);
    });


    const initialActive = document.querySelector('[data-name="home"]');
    if (initialActive) {
        navItems.forEach(nav => nav.classList.remove('active-nav-item'));
        initialActive.classList.add('active-nav-item');
    }
    

    async function fetchData() {
        try {

            const response = await fetch('http://localhost:5000/api/data'); 
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log('Server Data:', data);


            serverMessageEl.textContent = `서버 메시지: ${data.message} | 시간: ${new Date(data.serverTime).toLocaleTimeString()}`;

        } catch (error) {
            console.error('Error fetching data:', error);
            serverMessageEl.textContent = '데이터를 불러오는 데 실패했습니다.';
        }
    }


    checkLoginStatus();
    fetchData(); 
}

// DOM 로드가 완료되면 앱 컨트롤러 실행
document.addEventListener('DOMContentLoaded', AppController);