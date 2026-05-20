// Simple OpenMind Script - No API needed for testing

function startJourney() {
    const topic = document.getElementById('topic-input').value;
    
    if (!topic) {
        alert("Please type a topic first!");
        return;
    }

    // Show loading
    const btn = document.querySelector('button');
    btn.innerText = "Generating...";
    
    // Simulate AI delay (1.5 seconds)
    setTimeout(() => {
        // Switch screens
        document.getElementById('landing-view').classList.add('hidden');
        document.getElementById('dashboard-view').classList.remove('hidden');
        document.getElementById('current-topic-display').innerText = topic;

        // Create 3 Day Cards
        const container = document.getElementById('journey-container');
        container.innerHTML = `
            <div class="day-card">
                <span class="status-badge">Day 1</span>
                <h3>Introduction to ${topic}</h3>
                <p>Welcome! Today we explore the basics and origins of ${topic}.</p>
                <button onclick="alert('Quiz: What is the core definition?')">Take Quiz</button>
            </div>
            <div class="day-card">
                <span class="status-badge">Day 2</span>
                <h3>Deep Dive: ${topic}</h3>
                <p>Yesterday was basics. Today we explore advanced concepts and history.</p>
                <button onclick="alert('Quiz: Which era defined it?')">Take Quiz</button>
            </div>
            <div class="day-card">
                <span class="status-badge">Day 3</span>
                <h3>Real World Use</h3>
                <p>How to apply ${topic} in your daily life and future trends.</p>
                <button onclick="alert('Quiz: How can you apply it?')">Take Quiz</button>
            </div>
        `;
        
        btn.innerText = "Generate Journey";
    }, 1500);
}

function resetApp() {
    document.getElementById('dashboard-view').classList.add('hidden');
    document.getElementById('landing-view').classList.remove('hidden');
    document.getElementById('topic-input').value = "";
}