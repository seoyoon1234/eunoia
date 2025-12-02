    let currentPostId = null; 
        let currentPostTitle = null;
        let currentPostContent = null; 

        const appContainer = document.getElementById('appContainer');
        const fullPostView = document.getElementById('fullPostView');

        // 페이지 이동 범용 함수
        function goToPage(url) {
            window.location.href = url;
        }

        // 마이 페이지 이동 함수
        function goToMyPage() {
            goToPage('mypage.html'); 
        }

        function goBack() {
            if (fullPostView.classList.contains('show')) {
                hideFullPost();
            } else if (window.history.length > 1) {
                window.history.back();
            } else {
                goToPage('home.html'); 
            }
        }

        function refreshPage() {
            location.reload();
        }

        function editPost() {
            if (currentPostId && currentPostTitle && currentPostContent) {
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = currentPostContent;
                let plainContent = tempDiv.textContent.replace(/(\n\s*)+\n/g, '\n\n').trim();

                const urlParams = new URLSearchParams();
                urlParams.append('id', currentPostId);
                urlParams.append('title', currentPostTitle);
                urlParams.append('content', plainContent);

                goToPage(`edit.html?${urlParams.toString()}`);
            } else {
                alert("수정할 게시글 정보가 없습니다.");
            }
        }

        function showFullPost(postId) {
            currentPostId = postId; 
            
            const fullPostTitle = document.getElementById('fullPostTitle');
            const fullPostContentDiv = document.getElementById('fullPostContent');
            
            const originalPostContent = document.querySelector(`.post-content[data-post-id="${postId}"]`);
            const originalPostCard = originalPostContent.closest('.post-card');
            const dateElement = originalPostCard.querySelector('.post-date');
            
            const postTitle = originalPostContent.getAttribute('data-post-title') || "게시글 상세";

            if (!originalPostContent) {
                alert("게시글을 찾을 수 없습니다.");
                return;
            }

            currentPostTitle = postTitle;
            currentPostContent = originalPostContent.innerHTML;

            fullPostTitle.textContent = postTitle; 

            // 상세 페이지에 날짜와 본문 표시
            const contentHTML = `
                <div class="post-date">${dateElement.textContent}</div>
                <div class="post-content">${originalPostContent.innerHTML}</div>
            `;

            fullPostContentDiv.innerHTML = contentHTML;
            fullPostView.classList.add('show');
            
            appContainer.style.display = 'none';
        }

        function hideFullPost() {
            currentPostId = null; 
            currentPostTitle = null; 
            currentPostContent = null; 

            fullPostView.classList.remove('show');
            
            appContainer.style.display = 'flex';
        }

        document.addEventListener('DOMContentLoaded', () => {
            document.querySelectorAll('.post-card').forEach(card => {
                const content = card.querySelector('.post-content');
                const readMore = card.querySelector('.read-more');
                
                if (content.scrollHeight > content.clientHeight) { 
                    readMore.style.display = 'block';
                } else {
                    readMore.style.display = 'none';
                }
            });
        });