document.addEventListener('DOMContentLoaded', () => {
    // 모든 이미지 태그를 찾음
    const images = document.querySelectorAll('img');

    images.forEach(img => {
        // 이미지를 불러오지 못했을 때 실행되는 함수
        img.onerror = function() {
            // 이미지의 alt 속성 값의 첫 글자 가져오기 (예: Writing -> W)
            const altText = this.getAttribute('alt') || '?';
            const firstChar = altText.charAt(0).toUpperCase();
            
            // 현재 이미지 영역의 크기 가져오기
            const width = this.clientWidth || 40;
            const height = this.clientHeight || 40;
            
            // 임시 이미지 사이트(placehold.co) 주소로 이미지 교체
            this.src = `https://placehold.co/${width}x${height}/333c20/white?text=${firstChar}`;
            
            // 무한 반복 방지를 위해 에러 처리 함수 제거
            this.onerror = null;
        };
    });
});