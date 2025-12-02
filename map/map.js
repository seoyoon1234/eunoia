// 1. 지역별 데이터 (나중에 여기서 내용만 바꾸면 됩니다)
const regionData = {
    seoul: { 
        name: "Seoul (서울)", 
        score: "3,842", 
        rank: "1위", 
        trend: "▲ 12%" 
    },
    busan: { 
        name: "Busan (부산)", 
        score: "2,150", 
        rank: "2위", 
        trend: "▲ 5%" 
    }
};

// 2. 모달 관련 변수
const modalOverlay = document.getElementById('stat-modal');
const modalContent = document.getElementById('modal-content');

// 3. 모달 열기 함수
function openModal(regionId) {
    const data = regionData[regionId];
    if (!data) return; // 데이터가 없으면 실행 안 함

    // HTML에 데이터 채워넣기
    document.getElementById('region-name').textContent = data.name;
    document.getElementById('good-deeds-score').textContent = data.score;
    document.getElementById('region-rank').textContent = data.rank;
    
    // 모달 보이기
    modalOverlay.classList.remove('hidden');
    
    // 부드러운 애니메이션 효과
    setTimeout(() => {
        modalContent.classList.add('open');
    }, 10);
}

// 4. 모달 닫기 함수
function closeModal() {
    // 애니메이션 역재생 (사라지기)
    modalContent.classList.remove('open');
    
    // 애니메이션 끝난 후 숨기기
    setTimeout(() => {
        modalOverlay.classList.add('hidden');
    }, 300);
}

// 5. 모달 바깥쪽(검은 배경) 클릭 시 닫기
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// 6. 이미지 에러 처리 (이미지가 없을 때 깨진 아이콘 대신 박스 보여주기)
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-fallback]');
    images.forEach(img => {
        img.onerror = function() {
            const width = this.width || 40;
            const height = this.height || 40;
            // 임시 이미지 사이트 연결
            this.src = `https://placehold.co/${width}x${height}/333c20/white?text=?`;
            this.onerror = null;
        };
    });
});