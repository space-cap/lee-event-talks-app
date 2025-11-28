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

    // Filter talks based on search input (category or speaker)
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const filteredTalks = allTalks.filter(talk => {
            if (talk.title === '점심시간') {
                return true; // Always show lunch break
            }
            const categories = talk.category.join(' ').toLowerCase();
            const speakers = talk.speakers.join(' ').toLowerCase();
            return categories.includes(searchTerm) || speakers.includes(searchTerm);
        });
        displayTalks(filteredTalks);
    });
});
