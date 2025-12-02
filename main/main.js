       document.addEventListener('DOMContentLoaded', () => {
            const menuToggleBtn = document.getElementById('menu-toggle-btn');
            const drawerCloseBtn = document.getElementById('drawer-close-btn');
            const sideDrawer = document.getElementById('side-drawer');
            const overlay = document.getElementById('overlay');
            
            const swiperWrapper = document.getElementById('swiper-wrapper');
            const slideContainer = document.getElementById('slide-container');
            const dots = document.querySelectorAll('.swiper-pagination .dot');
            
            const navItems = document.querySelectorAll('.nav-item');
            
            let currentSlide = 0;
            const totalSlides = dots.length;
            let startX = 0;
            let isDragging = false;
            
            // slideDistance: 375px (컨테이너 너비) - 40px (양쪽 패딩) = 335px
            const containerWidth = 375; 
            const containerPadding = 20; 
            const slideDistance = containerWidth - (2 * containerPadding); 


            // --- 1. 사이드 메뉴 동작 ---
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

            
            // --- 2. 슬라이드 기능 ---

            function updateSwiper() {
                const offset = currentSlide * slideDistance;
                swiperWrapper.style.transform = `translateX(-${offset}px)`;

                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentSlide);
                });
            }
            
            function goToSlide(index) {
                currentSlide = (index % totalSlides + totalSlides) % totalSlides;
                updateSwiper();
            }
            
            // 2-1. 사용자 넘김 (터치/마우스 드래그)
            slideContainer.addEventListener('mousedown', (e) => {
                e.preventDefault(); 
                startX = e.clientX;
                isDragging = true;
                swiperWrapper.style.transition = 'none'; 
            });
            slideContainer.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                isDragging = true;
                swiperWrapper.style.transition = 'none'; 
            });

            slideContainer.addEventListener('mouseup', handleSwipeEnd);
            slideContainer.addEventListener('touchend', handleSwipeEnd);
            slideContainer.addEventListener('mouseleave', () => { if(isDragging) handleSwipeEnd({ clientX: startX }) }); 

            function handleSwipeEnd(e) {
                if (!isDragging) return;
                isDragging = false;
                
                const endX = e.type.startsWith('mouse') ? e.clientX : (e.changedTouches ? e.changedTouches[0].clientX : startX);
                const diffX = startX - endX;
                const swipeThreshold = 50; 

                if (diffX > swipeThreshold) {
                    goToSlide(currentSlide + 1); 
                } else if (diffX < -swipeThreshold) {
                    goToSlide(currentSlide - 1); 
                } else {
                    updateSwiper(); 
                }
                
                swiperWrapper.style.transition = 'transform 0.3s ease-out';
            }

            // 3. 하단 내비게이션 클릭 효과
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
            
            // 초기 슬라이드 위치 설정
            updateSwiper();
        });
