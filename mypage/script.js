
        function goToPage(url) {
            window.location.href = url;
        }

        function confirmLogout() {
            if(confirm("로그아웃 하시겠습니까?")) {
                alert("로그아웃 되었습니다.");
            }
        }

        const profileInput = document.getElementById('profile-upload');
        const profileImg = document.getElementById('current-profile-img');


        function triggerFileUpload() {
            profileInput.click();
        }

        profileInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    profileImg.src = e.target.result; 
                };
                reader.readAsDataURL(file);
            }
        });