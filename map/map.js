const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 3000;

app.use(cors()); 

app.get('/api/data', (req, res) => {
    res.json({ message: 'Hello from Node.js Server!', data: [1, 2, 3] });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

async function fetchData() {
    try {
        const response = await fetch('http://localhost:3000/api/data'); 
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log('Server Data:', data);

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

fetchData();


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

const modalOverlay = document.getElementById('stat-modal');
const modalContent = document.getElementById('modal-content');

function openModal(regionId) {
    const data = regionData[regionId];
    if (!data || !modalOverlay || !modalContent) return;

    document.getElementById('region-name').textContent = data.name;
    document.getElementById('good-deeds-score').textContent = data.score;
    document.getElementById('region-rank').textContent = data.rank;
    

    modalOverlay.classList.remove('hidden');
    

    setTimeout(() => {
        modalContent.classList.add('open');
    }, 10);
}


function closeModal() {
    if (!modalContent || !modalOverlay) return;

    modalContent.classList.remove('open');
    
    modalContent.addEventListener('transitionend', function handler() {
        modalOverlay.classList.add('hidden');
        modalContent.removeEventListener('transitionend', handler); 
    });
}

if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
}



document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-fallback]');
    
    images.forEach(img => {
        img.onerror = function() {
            const width = this.width || 40; 
            const height = this.height || 40;
            
            this.src = `https://placehold.co/${width}x${height}/333c20/white?text=?`;
            
            this.onerror = null; 
        };
    });
});