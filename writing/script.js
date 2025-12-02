
const express = require('express');
const cors = require('cors'); 
const app = express();
const port = 5000;

app.use(express.json());

const allowedOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000'];

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: 'GET,POST', 
    optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.get('/api/data', (req, res) => {
    console.log('GET /api/data 요청 수신');
   
    res.status(200).json({ 
        message: 'Hello from Node.js Server!', 
        data: [1, 2, 3],
        serverTime: new Date().toISOString()
    });
});

app.post('/api/post', (req, res) => {
    const postData = req.body;
    console.log('POST /api/post 요청 수신. 데이터:', postData);
    
    if (!postData.title || !postData.content) {
        return res.status(400).json({ message: '제목과 내용이 필요합니다.' });
    }
    
    const savedPost = {
        id: Date.now(),
        ...postData,
        status: '게시됨'
    };

    res.status(201).json({ 
        message: '게시물이 성공적으로 저장되었습니다.', 
        post: savedPost
    });
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

document.addEventListener('DOMContentLoaded', () => {
    const contentDiv = document.getElementById('content');
    const boldButton = document.getElementById('bold-button');
    const italicButton = document.getElementById('italic-button');
    const underlineButton = document.getElementById('underline-button');
    const fontSizeInput = document.getElementById('font-size-input');
    const fontStyleSelect = document.getElementById('font-style-select');
    const fontColorPicker = document.getElementById('font-color-picker');
    const bgColorPicker = document.getElementById('bg-color-picker');
    const bgItem = document.getElementById('bg-color-item');
    const tagInput = document.getElementById('tag-input');
    const tagDisplayArea = document.getElementById('tag-display-area');
    const postButton = document.getElementById('post-button');
    const titleInput = document.getElementById('title-input');

    contentDiv.style.color = '#F8F7EE';
    
    const placeholderText = contentDiv.getAttribute('data-placeholder');
    if (!contentDiv.innerHTML.trim()) {
        contentDiv.textContent = placeholderText;
    }

    contentDiv.addEventListener('focus', function() {
        if (contentDiv.textContent === placeholderText) {
            contentDiv.textContent = '';
        }
    });

    contentDiv.addEventListener('blur', function() {
        const isEmpty = contentDiv.innerHTML.trim() === '' || 
                        contentDiv.innerHTML.trim().replace(/<br\s*\/?>/g, '') === '';
                        
        if (isEmpty) {
            contentDiv.textContent = placeholderText;
        }
    });

    function toggleContentStyle(styleName, activeValue, inactiveValue, buttonId) {
        if (contentDiv.style[styleName] === activeValue) {
            contentDiv.style[styleName] = inactiveValue;
            document.getElementById(buttonId).classList.remove('active');
        } else {
            contentDiv.style[styleName] = activeValue;
            document.getElementById(buttonId).classList.add('active');
        }
        contentDiv.focus();
    }
    
    function applyStyleToSelection(styleProperty, styleValue) {
        contentDiv.focus();
        const selection = window.getSelection();
        if (!selection.rangeCount) return;

        const range = selection.getRangeAt(0);
        
        if (!range.collapsed) {
            const span = document.createElement('span');
            span.style[styleProperty] = styleValue;
            
            try {
                range.surroundContents(span);
                selection.removeAllRanges(); 
            } catch (e) {
                console.error("스타일 적용 오류 (복잡한 선택 범위):", e);
                if (styleProperty === 'color') {
                    document.execCommand('foreColor', false, styleValue);
                } else if (styleProperty === 'backgroundColor') {
                    document.execCommand('backColor', false, styleValue);
                }
            }
        }
        contentDiv.focus();
    }



    boldButton.addEventListener('click', function() {
        toggleContentStyle('fontWeight', 'bold', 'normal', 'bold-button');
    });

    italicButton.addEventListener('click', function() {
        toggleContentStyle('fontStyle', 'italic', 'normal', 'italic-button');
    });

    underlineButton.addEventListener('click', function() {
        toggleContentStyle('textDecoration', 'underline', 'none', 'underline-button'); 
    });


    fontSizeInput.addEventListener('change', function() {
        let size = parseInt(this.value);
        if (isNaN(size) || size < 1) size = 16;
        if (size > 100) size = 100;
        this.value = size;
        contentDiv.style.fontSize = `${size}px`;
        contentDiv.focus();
    });

    fontStyleSelect.addEventListener('change', function() {
        contentDiv.style.fontFamily = this.value;
        contentDiv.focus();
    });

    fontColorPicker.addEventListener('change', function() {
        applyStyleToSelection('color', this.value);
    });

    bgColorPicker.addEventListener('change', function() {
        applyStyleToSelection('backgroundColor', this.value);
        bgItem.style.backgroundColor = this.value;
    });

    
    document.getElementById('save-button').addEventListener('click', () => {
        if (confirm("임시 저장하시겠습니까?")) {
            console.log("제목:", titleInput.value);
            console.log("내용:", contentDiv.innerHTML);
            alert("임시 저장되었습니다.");
        }
    });

    postButton.addEventListener('click', async () => {
        const inputTitle = titleInput.value.trim();
        const contentHTML = contentDiv.textContent === placeholderText ? '' : contentDiv.innerHTML.trim();
        
        const tagElements = tagDisplayArea.querySelectorAll('.tag-box');
        const tags = Array.from(tagElements).map(el => el.textContent.replace('x', '').trim());

        if (!inputTitle) {
            alert("게시물을 올리려면 제목을 입력해야 합니다.");
            return;
        }
        if (!contentHTML || contentHTML === placeholderText) {
            alert("게시물을 올리려면 내용을 입력해야 합니다.");
            return;
        }
        
        if (confirm("게시물을 올릴까요?")) {
            const postData = {
                title: inputTitle,
                content: contentHTML,
                tags: tags
            };
            
            try {
                const response = await fetch('http://localhost:3000/api/post', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(postData),
                });

                const result = await response.json();
                
                if (!response.ok) {
                    throw new Error(`게시 실패: ${result.message || response.statusText}`);
                }
                
                alert(`게시 완료!\n제목: ${result.post.title}\n상태: ${result.post.status}`);
            } catch (error) {
                console.error('게시 중 오류 발생:', error);
                alert(`게시 중 오류가 발생했습니다: ${error.message}`);
            }
        }
    });
    
    document.getElementById('delete-button').addEventListener('click', () => {
        if (confirm("작성 내용을 모두 지우고 초기화하시겠습니까?")) {
            titleInput.value = '';
            contentDiv.innerHTML = placeholderText;
            
            contentDiv.style.color = '#F8F7EE';
            contentDiv.style.backgroundColor = 'transparent'; 
            contentDiv.style.fontWeight = 'normal';
            contentDiv.style.fontStyle = 'normal';
            contentDiv.style.textDecoration = 'none';
            contentDiv.style.fontSize = '16px';
            fontSizeInput.value = 16;
            boldButton.classList.remove('active');
            italicButton.classList.remove('active');
            underlineButton.classList.remove('active');
            
            tagInput.value = '';
            tagDisplayArea.innerHTML = '';
            alert("작성 내용이 삭제 및 초기화되었습니다.");
        }
    });

    tagInput.addEventListener('keydown', function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            const tagText = tagInput.value.trim();
            
            if (!tagText || (!tagText.startsWith('#') && !tagText.startsWith('@'))) {
                alert("# 또는 @로 시작하는 유효한 태그 형식을 입력하세요.");
                return;
            }
            
            const existingTags = tagDisplayArea.querySelectorAll('.tag-box');
            let isDuplicate = false;
            existingTags.forEach(tag => {
                if (tag.textContent.replace('x', '').trim() === tagText) {
                    isDuplicate = true;
                }
            });

            if (isDuplicate) {
                alert(`이미 존재하는 태그입니다: ${tagText}`);
                tagInput.value = '';
                return;
            }

            const tagBox = document.createElement('div');
            tagBox.classList.add('tag-box');
            tagBox.textContent = tagText;
            
            if (tagText.startsWith('@')) {
                tagBox.classList.add('at-tag');
            }

            const deleteBtn = document.createElement('span');
            deleteBtn.classList.add('delete-tag');
            deleteBtn.textContent = 'x';
            
            deleteBtn.addEventListener('click', function() {
                tagDisplayArea.removeChild(tagBox);
            });

            tagBox.appendChild(deleteBtn);
            tagDisplayArea.appendChild(tagBox);
            
            tagInput.value = '';
        }
    });
    
    async function fetchDataFromServer() {
        try {
            const response = await fetch('http://localhost:5000/api/data');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            console.log('서버 데이터 수신 성공:', data);
        } catch (error) {
            console.error(' 서버 데이터 로딩 실패. Node.js 서버가 실행 중인지 확인하세요. (port 5000):', error);
        }
    }
    fetchDataFromServer();
});