# 기술 강연 이벤트 웹사이트

이 문서는 기술 강연 이벤트 웹사이트의 소스 코드와 실행 방법을 안내합니다.

## 프로젝트 설명

하루 동안 진행되는 기술 강연 이벤트를 위한 단일 페이지 웹사이트입니다. Node.js를 사용하여 간단한 웹 서버를 구축하고, 표준 HTML, CSS, JavaScript를 사용하여 프론트엔드를 구현했습니다. 사용자는 카테고리를 기준으로 강연을 검색할 수 있습니다.

## 주요 기능

- 하루의 전체 강연 일정을 시간순으로 표시합니다.
- 카테고리(키워드)를 기반으로 실시간 강연 검색 기능을 제공합니다.
- 모던하고 반응형인 UI/UX를 제공합니다.

## 프로젝트 구조

```
tech-event-website/
├── docs/
│   └── README.md
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── server.js
└── talks.json
```

## 파일 내용

### `server.js`

```javascript
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
    if (req.url === '/api/talks') {
        const talksFilePath = path.join(__dirname, 'talks.json');
        fs.readFile(talksFilePath, 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ message: 'Error reading talks data' }));
                return;
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(data);
        });
    } else {
        let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
        const extname = String(path.extname(filePath)).toLowerCase();
        const mimeTypes = {
            '.html': 'text/html',
            '.js': 'text/javascript',
            '.css': 'text/css',
        };
        const contentType = mimeTypes[extname] || 'application/octet-stream';

        fs.readFile(filePath, (err, content) => {
            if (err) {
                if (err.code == 'ENOENT') {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end('404 Not Found');
                } else {
                    res.writeHead(500);
                    res.end('Sorry, check with the site admin for error: ' + err.code + ' ..\n');
                }
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content, 'utf-8');
            }
        });
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
```

### `talks.json`

```json
[
  {
    "time": "10:00 AM - 11:00 AM",
    "title": "서버리스 아키텍처의 미래",
    "speakers": ["김민준"],
    "category": ["클라우드", "서버리스", "아키텍처"],
    "duration": "1시간",
    "description": "클라우드 환경에서 서버리스 아키텍처의 발전과 미래 방향에 대해 알아봅니다."
  },
  {
    "time": "11:10 AM - 12:10 PM",
    "title": "프론트엔드 성능 최적화 전략",
    "speakers": ["이서연", "박지훈"],
    "category": ["프론트엔드", "성능", "웹"],
    "duration": "1시간",
    "description": "사용자 경험을 향상시키기 위한 프론트엔드 성능 최적화 기법들을 공유합니다."
  },
  {
    "time": "12:20 PM - 01:20 PM",
    "title": "효율적인 데이터베이스 설계",
    "speakers": ["최유진"],
    "category": ["데이터베이스", "설계", "백엔드"],
    "duration": "1시간",
    "description": "대규모 데이터를 처리하기 위한 효율적인 데이터베이스 설계 원칙과 실제 사례를 다룹니다."
  },
  {
    "time": "01:20 PM - 02:20 PM",
    "title": "점심시간",
    "speakers": [],
    "category": [],
    "duration": "1시간",
    "description": "점심 식사 및 네트워킹 시간입니다."
  },
  {
    "time": "02:20 PM - 03:20 PM",
    "title": "머신러닝 모델 배포와 운영",
    "speakers": ["정승현", "강은지"],
    "category": ["머신러닝", "MLOps", "배포"],
    "duration": "1시간",
    "description": "개발된 머신러닝 모델을 실제 서비스에 배포하고 운영하는 과정을 알아봅니다."
  },
  {
    "time": "03:30 PM - 04:30 PM",
    "title": "쿠버네티스를 활용한 컨테이너 오케스트레이션",
    "speakers": ["조윤호"],
    "category": ["컨테이너", "쿠버네티스", "DevOps"],
    "duration": "1시간",
    "description": "쿠버네티스의 기본 개념부터 고급 활용법까지, 컨테이너 오케스트레이션의 모든 것을 배웁니다."
  },
  {
    "time": "04:40 PM - 05:40 PM",
    "title": "블록체인 기술의 이해와 응용",
    "speakers": ["윤지아"],
    "category": ["블록체인", "분산원장", "보안"],
    "duration": "1시간",
    "description": "블록체인 기술의 핵심 원리를 이해하고 다양한 산업 분야에서의 응용 가능성을 탐구합니다."
  }
]
```

### `public/index.html`

```html
<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>기술 강연 이벤트</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>기술 강연 이벤트</h1>
        <div class="search-container">
            <input type="text" id="searchInput" placeholder="카테고리로 강연 검색 (예: 클라우드, 프론트엔드)...">
        </div>
        <div id="schedule" class="schedule">
            <!-- Talks will be loaded here -->
        </div>
    </div>
    <script src="script.js"></script>
</body>
</html>
```

### `public/style.css`

```css
body {
    font-family: 'Arial', sans-serif;
    margin: 0;
    padding: 20px;
    background-color: #f4f4f4;
    color: #333;
}

.container {
    max-width: 900px;
    margin: 20px auto;
    background-color: #fff;
    padding: 30px;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

h1 {
    text-align: center;
    color: #0056b3;
    margin-bottom: 30px;
}

.search-container {
    margin-bottom: 20px;
    text-align: center;
}

#searchInput {
    width: 100%;
    max-width: 500px;
    padding: 12px 15px;
    border: 1px solid #ddd;
    border-radius: 5px;
    font-size: 16px;
    box-sizing: border-box; /* Include padding and border in the element's total width and height */
}

.schedule {
    display: grid;
    gap: 20px;
}

.talk-card {
    background-color: #f9f9f9;
    padding: 20px;
    border-radius: 8px;
    border: 1px solid #eee;
    box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);
    transition: transform 0.2s ease-in-out;
}

.talk-card:hover {
    transform: translateY(-5px);
}

.talk-time {
    font-size: 1.1em;
    font-weight: bold;
    color: #0056b3;
    margin-bottom: 10px;
}

.talk-title {
    font-size: 1.5em;
    font-weight: bold;
    margin-bottom: 10px;
    color: #333;
}

.talk-speakers {
    font-style: italic;
    color: #555;
    margin-bottom: 10px;
}

.talk-category {
    font-size: 0.9em;
    color: #777;
    margin-bottom: 10px;
}

.talk-description {
    line-height: 1.6;
    color: #444;
}

.lunch-break {
    background-color: #ffe0b2; /* Light orange for lunch */
    color: #e65100; /* Darker orange text */
    text-align: center;
    font-size: 1.8em;
    padding: 25px;
    border-radius: 8px;
    margin: 20px 0;
    font-weight: bold;
}

/* Responsive adjustments */
@media (max-width: 600px) {
    .container {
        margin: 10px;
        padding: 15px;
    }

    .talk-title {
        font-size: 1.2em;
    }

    .talk-time {
        font-size: 1em;
    }

    .lunch-break {
        font-size: 1.5em;
    }
}
```

### `public/script.js`

```javascript
document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let allTalks = [];

    // Fetch talk data from the server
    fetch('/api/talks')
        .then(response => response.json())
        .then(talks => {
            allTalks = talks;
            displayTalks(allTalks);
        })
        .catch(error => {
            console.error('Error fetching talks:', error);
            scheduleContainer.innerHTML = '<p>강연 목록을 불러오는 데 실패했습니다.</p>';
        });

    // Display talks in the schedule
    const displayTalks = (talks) => {
        scheduleContainer.innerHTML = ''; // Clear existing talks

        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<p>해당 카테고리의 강연이 없습니다.</p>';
            return;
        }

        talks.forEach(talk => {
            const talkElement = document.createElement('div');
            
            // Handle lunch break styling
            if (talk.title === '점심시간') {
                talkElement.className = 'lunch-break';
                talkElement.textContent = `${talk.time} - ${talk.title}`;
            } else {
                talkElement.className = 'talk-card';
                talkElement.innerHTML = `
                    <div class="talk-time">${talk.time}</div>
                    <div class="talk-title">${talk.title}</div>
                    <div class="talk-speakers">연사: ${talk.speakers.join(', ')}</div>
                    <div class="talk-category">카테고리: ${talk.category.join(', ')}</div>
                    <p class="talk-description">${talk.description}</p>
                `;
            }
            scheduleContainer.appendChild(talkElement);
        });
    };

    // Filter talks based on search input (category)
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const filteredTalks = allTalks.filter(talk => {
            if (talk.title === '점심시간') {
                return true; // Always show lunch break
            }
            const categories = talk.category.join(' ').toLowerCase();
            return categories.includes(searchTerm);
        });
        displayTalks(filteredTalks);
    });
});
```

## 로컬에서 웹사이트 실행하기

1.  **프로젝트 디렉터리로 이동합니다:**
    ```bash
    cd tech-event-website
    ```

2.  **Node.js 서버를 시작합니다:**
    ```bash
    node server.js
    ```
    터미널에 `Server running at http://localhost:3000/` 메시지가 표시되어야 합니다.

3.  **브라우저에서 엽니다:**
    웹 브라우저를 열고 `http://localhost:3000` 주소로 이동합니다.

이제 검색창을 사용하여 카테고리별로 강연을 필터링할 수 있습니다.
