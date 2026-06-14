let allTalks = [];

async function fetchTalks() {
    const response = await fetch('/api/talks');
    allTalks = await response.json();
    displayTalks(allTalks);
}

function displayTalks(talks) {
    const scheduleDiv = document.getElementById('schedule');
    scheduleDiv.innerHTML = '';
    talks.forEach(talk => {
        const div = document.createElement('div');
        div.className = 'talk';
        div.innerHTML = `
            <h3>${talk.start_time} - ${talk.title}</h3>
            <p><strong>Speakers:</strong> ${talk.speakers.join(', ')}</p>
            <p><strong>Category:</strong> ${talk.category.join(', ')}</p>
            <p>${talk.description}</p>
        `;
        scheduleDiv.appendChild(div);
    });
}

document.getElementById('categorySearch').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allTalks.filter(talk => 
        talk.category.some(cat => cat.toLowerCase().includes(term))
    );
    displayTalks(filtered);
});

fetchTalks();
