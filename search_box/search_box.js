      document.addEventListener('DOMContentLoaded', () => {
            const menuToggleBtn = document.getElementById('menu-toggle-btn');
            const drawerCloseBtn = document.getElementById('drawer-close-btn');
            const sideDrawer = document.getElementById('side-drawer');
            const overlay = document.getElementById('overlay');
            const appContainer = document.getElementById('app-container');

            const loginModal = document.getElementById('login-modal');
            const modalConfirmBtn = document.getElementById('modal-confirm-btn');
            const modalCancelBtn = document.getElementById('modal-cancel-btn');
            
            const swiperWrapper = document.getElementById('swiper-wrapper');
            const slideContainer = document.getElementById('slide-container');
            const dots = document.querySelectorAll('.swiper-pagination .dot');
            
            const navItems = document.querySelectorAll('.nav-item');
            
            let currentSlide = 0;
            const totalSlides = dots.length;
            let startX = 0;
            let isDragging = false;
            let intervalId = null; 
            
            // 슬라이드 컨테이너의 가시 영역 너비 (375px - 40px = 335px)
            const slideDistance = slideContainer.offsetWidth; 
            const containerPadding = 20;

            // --- 0. 앱 진입점 및 로그인 로직 ---
            
            function checkLoginStatus() {
                const isLoggedIn = false; 

                if (!isLoggedIn) {
                    loginModal.classList.remove('modal-hidden');
                    appContainer.style.opacity = '0.3';
                    appContainer.style.pointerEvents = 'none';
                    stopAutoSlide(); 
                } else {
                    loginModal.classList.add('modal-hidden');
                    appContainer.style.opacity = '1';
                    appContainer.style.pointerEvents = 'auto';
                    startAutoSlide(); 
                }
            }

            modalConfirmBtn.addEventListener('click', () => {
                alert("로그인 페이지로 이동합니다. (실제 구현 시 window.location.href = '/login';)");
                loginModal.classList.add('modal-hidden');
                appContainer.style.opacity = '1'; 
                appContainer.style.pointerEvents = 'auto';
                startAutoSlide();
            });

            modalCancelBtn.addEventListener('click', () => {
                alert("앱/웹에서 나갑니다.");
                window.close();
            });

            checkLoginStatus();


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

            
            // --- 2. 슬라이드 기능 (7초 간격) ---

            function updateSwiper() {
                let offset = 0;
                if (currentSlide === 0) {
                    // 첫 번째 슬라이드는 0 이동
                    offset = 0;
                } else {
                    // 두 번째 슬라이드는 slideDistance만큼 이동하되,
                    // 컨테이너 좌측 패딩만큼 더 이동해야 중앙에 위치합니다.
                    // (카드가 swiper-wrapper의 50%를 차지하므로)
                    offset = slideDistance + containerPadding;
                }
                
                swiperWrapper.style.transform = `translateX(-${offset}px)`;

                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentSlide);
                });
            }
            
            function goToSlide(index) {
                currentSlide = (index % totalSlides + totalSlides) % totalSlides;
                updateSwiper();
            }

            function nextSlide() {
                goToSlide(currentSlide + 1);
            }

            function startAutoSlide() {
                if (!intervalId) {
                    // 7000 밀리초 = 7초 유지
                    intervalId = setInterval(nextSlide, 7000); 
                }
            }

            function stopAutoSlide() {
                if (intervalId) {
                    clearInterval(intervalId);
                    intervalId = null;
                }
            }
            
            // 2-1. 사용자 넘김 (터치/마우스 드래그)
            slideContainer.addEventListener('mousedown', (e) => {
                e.preventDefault(); 
                startX = e.clientX;
                isDragging = true;
                swiperWrapper.style.transition = 'none'; 
                stopAutoSlide();
            });
            slideContainer.addEventListener('touchstart', (e) => {
                e.preventDefault();
                startX = e.touches[0].clientX;
                isDragging = true;
                swiperWrapper.style.transition = 'none'; 
                stopAutoSlide();
            });

            slideContainer.addEventListener('mouseup', handleSwipeEnd);
            slideContainer.addEventListener('touchend', handleSwipeEnd);
            slideContainer.addEventListener('mouseleave', () => { if(isDragging) handleSwipeEnd({ clientX: startX }) }); 

            function handleSwipeEnd(e) {
                if (!isDragging) return;
                isDragging = false;
                
                const endX = e.type.startsWith('mouse') ? e.clientX : (e.changedTouches ? e.changedTouches[0].clientX : e.clientX);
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
                startAutoSlide();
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
        });