
        function customAlert(message) {
            const container = document.createElement('div');
            container.className = "fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 p-4";
            container.innerHTML = `
                <div class="bg-white p-6 rounded-lg shadow-xl max-w-xs mx-auto text-center">
                    <p class="text-gray-800 text-lg mb-4">${message}</p>
                    <button id="close-alert" class="w-full bg-button-bg text-button-text py-2 rounded-full hover:bg-dark-green transition duration-150">확인</button>
                </div>
            `;
            document.body.appendChild(container);
            document.getElementById('close-alert').onclick = () => container.remove();
        }
        
        document.addEventListener('DOMContentLoaded', () => {
            const loginForm = document.getElementById('login-form');
            const userIdInput = document.getElementById('user-id');
            const userPasswordInput = document.getElementById('user-password');
            const submitButton = document.getElementById('login-button');


            const API_ENDPOINT = 'http://localhost:3000/api/auth/login'; 

            loginForm.addEventListener('submit', async (e) => {
                e.preventDefault(); 

                const loginData = {
                    id: userIdInput.value, 
                    password: userPasswordInput.value 
                };
                
                submitButton.disabled = true;
                submitButton.textContent = '로그인 중...';

                try {
                    const response = await fetch(API_ENDPOINT, {
                        method: 'POST', 
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify(loginData)
                    });

                    const text = await response.text(); 
                    const result = text ? JSON.parse(text) : {}; 

                    if (response.ok) {
                        customAlert(`로그인 성공! ${result.message || ''}`);
                        
                        setTimeout(() => {
                            window.location.href = result.redirectUrl || "main.html";
                        }, 500);

                    } else {
                        const errorMessage = result.message || "로그인 실패: ID 또는 비밀번호를 확인하세요.";
                        customAlert(errorMessage);
                    }

                } catch (error) {
                    customAlert("서버와 통신하는 중 네트워크 오류가 발생했습니다. (http://localhost:3000 확인)");
                    console.error('Fetch 통신 오류:', error);
                } finally {
                    submitButton.disabled = false;
                    submitButton.textContent = 'Log - in';
                }
            });
        });
        
   