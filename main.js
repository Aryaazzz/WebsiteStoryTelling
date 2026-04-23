// Main Game Logic
class StoryGame {
    constructor() {
        this.currentScene = 'bab1_start';
        this.chapter = 1;
        this.choices = [];
        this.startTime = null;
        this.soundEnabled = true;
        this.choicesMade = 0;
        this.visited = new Set();
        this.history = [];
        this.endingReached = null;
        
        // Initialize from localStorage if exists
        this.loadProgress();
    }

    loadProgress() {
        const saved = localStorage.getItem('storyProgress');
        if (saved) {
            const data = JSON.parse(saved);
            this.currentScene = data.currentScene;
            this.chapter = data.chapter;
            this.choicesMade = data.choicesMade;
            this.visited = new Set(data.visited);
            this.history = data.history;
            this.soundEnabled = data.soundEnabled !== false;
        }
    }

    saveProgress() {
        const data = {
            currentScene: this.currentScene,
            chapter: this.chapter,
            choicesMade: this.choicesMade,
            visited: Array.from(this.visited),
            history: this.history,
            soundEnabled: this.soundEnabled
        };
        localStorage.setItem('storyProgress', JSON.stringify(data));
    }

    playScene(sceneId) {
        if (!STORY_DATA[sceneId]) {
            console.error('Scene not found:', sceneId);
            return;
        }

        this.currentScene = sceneId;
        this.visited.add(sceneId);
        this.history.push(sceneId);
        
        const scene = STORY_DATA[sceneId];
        this.chapter = scene.chapter;

        // Update progress bar
        this.updateProgress();

        // Clear previous content
        this.clearContent();

        // Display scene
        if (scene.isEnding) {
            this.showEnding(scene);
        } else {
            this.showScene(scene);
        }

        this.saveProgress();
    }

    showScene(scene) {
        // Show chapter display
        document.getElementById('chapter-display').textContent = `Bab ${scene.chapter}`;

        // Set scene background
        this.setSceneBackground(scene.scene_description || scene.scene);

        // Display narration with typewriter effect
        const narrationText = document.getElementById('narration-text');
        this.typewriterEffect(narrationText, scene.narration);

        // Display dialog if exists
        if (scene.dialog) {
            setTimeout(() => {
                this.showDialog(scene.dialog.character, scene.dialog.text);
            }, 1000);
        }

        // Display choices
        if (scene.choices) {
            setTimeout(() => {
                this.displayChoices(scene.choices);
            }, 2000 + (scene.narration.length * 15));
        }

        // Display checkpoint if exists
        if (scene.checkpoint) {
            setTimeout(() => {
                this.showCheckpoint(scene.checkpoint);
            }, 3000 + (scene.narration.length * 15));
        }
    }

    typewriterEffect(element, text, speed = 15) {
        element.textContent = '';
        let index = 0;

        const type = () => {
            if (index < text.length) {
                element.textContent += text.charAt(index);
                index++;
                setTimeout(type, speed);
            }
        };

        type();
    }

    showDialog(character, text) {
        const dialogBox = document.getElementById('dialog-box');
        const charNameEl = document.getElementById('character-name');
        const dialogTextEl = document.getElementById('dialog-text');

        charNameEl.textContent = character;
        dialogTextEl.textContent = text;

        dialogBox.classList.remove('hidden');
        this.animateElement(dialogBox);
    }

    displayChoices(choices) {
        const choicesContainer = document.getElementById('choices');
        choicesContainer.innerHTML = '';

        choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'px-4 py-3 text-left font-medium rounded-lg transition-all duration-300';
            btn.innerHTML = `<span class="text-amber-400 font-bold">${index + 1}.</span> ${choice.text}`;
            btn.style.borderLeft = '4px solid transparent';
            btn.onclick = () => {
                this.makeChoice(choice.nextScene);
            };

            choicesContainer.appendChild(btn);
            this.animateElement(btn, index * 100);
        });
    }

    showCheckpoint(checkpointText) {
        const checkpoint = document.getElementById('checkpoint');
        const question = document.getElementById('checkpoint-question');

        question.textContent = checkpointText;
        checkpoint.classList.remove('hidden');
    }

    makeChoice(nextSceneId) {
        this.choicesMade++;
        this.playScene(nextSceneId);
    }

    showEnding(ending) {
        // Hide story elements
        document.getElementById('story-page').classList.add('hidden');
        document.getElementById('ending-page').classList.remove('hidden');

        const endingTitle = document.getElementById('ending-title');
        const endingText = document.getElementById('ending-text');
        
        endingTitle.textContent = ending.title;
        endingText.innerHTML = ending.content;

        // Calculate stats
        const duration = this.calculateDuration();
        document.getElementById('stat-choices').textContent = this.choicesMade;
        document.getElementById('stat-time').textContent = duration;
        document.getElementById('stat-ending').textContent = ending.title;

        this.endingReached = ending.endingType;
        
        // Clear localStorage ending
        localStorage.removeItem('storyProgress');
    }

    calculateDuration() {
        if (!this.startTime) return '~15 min';
        const elapsed = Math.floor((Date.now() - this.startTime) / 60000);
        return `${elapsed} menit`;
    }

    setSceneBackground(description) {
        const sceneDescription = document.getElementById('scene-description');
        sceneDescription.textContent = description;

        // Set background color based on scene keywords
        const sceneImage = document.getElementById('scene-image');
        if (description.includes('hujan') || description.includes('malam') || description.includes('gelap')) {
            sceneImage.style.background = 'linear-gradient(180deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.5) 100%)';
        } else if (description.includes('taman') || description.includes('bunga') || description.includes('hijau')) {
            sceneImage.style.background = 'linear-gradient(180deg, rgba(34, 74, 54, 0.3) 0%, rgba(15, 42, 25, 0.5) 100%)';
        } else if (description.includes('rumah') || description.includes('kamar') || description.includes('dapur')) {
            sceneImage.style.background = 'linear-gradient(180deg, rgba(68, 44, 74, 0.3) 0%, rgba(30, 13, 42, 0.5) 100%)';
        } else if (description.includes('sekolah') || description.includes('kantor') || description.includes('kelas')) {
            sceneImage.style.background = 'linear-gradient(180deg, rgba(68, 68, 34, 0.3) 0%, rgba(42, 42, 13, 0.5) 100%)';
        } else if (description.includes('luar') || description.includes('jalan') || description.includes('jembatan')) {
            sceneImage.style.background = 'linear-gradient(180deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.5) 100%)';
        } else {
            sceneImage.style.background = 'linear-gradient(180deg, rgba(71, 85, 105, 0.2) 0%, rgba(51, 65, 85, 0.1) 100%)';
        }
    }

    updateProgress() {
        const totalScenes = 93; // Total scenes di story.js
        const progress = Math.min((this.visited.size / totalScenes) * 100, 95);
        const progressFill = document.getElementById('progress-fill');
        if (progressFill) {
            progressFill.style.width = progress + '%';
        }
    }

    clearContent() {
        document.getElementById('narration-text').textContent = '';
        document.getElementById('choices').innerHTML = '';
        document.getElementById('dialog-box').classList.add('hidden');
        document.getElementById('checkpoint').classList.add('hidden');
    }

    animateElement(element, delay = 0) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
    }

    restart() {
        this.currentScene = 'bab1_start';
        this.chapter = 1;
        this.choices = [];
        this.choicesMade = 0;
        this.visited = new Set();
        this.history = [];
        this.endingReached = null;
        
        localStorage.removeItem('storyProgress');
    }
}

// Initialize Game
let game = null;

function startStory() {
    // Hide landing page
    document.getElementById('landing').classList.add('hidden');
    document.getElementById('ending-page').classList.add('hidden');
    
    // Show story page
    document.getElementById('story-page').classList.remove('hidden');

    // Initialize game if not exists
    if (!game) {
        game = new StoryGame();
        game.startTime = Date.now();
    }

    // Start first scene
    game.playScene('bab1_start');
}

function backToLanding() {
    // Hide story page
    document.getElementById('story-page').classList.add('hidden');
    document.getElementById('ending-page').classList.add('hidden');

    // Show landing page
    document.getElementById('landing').classList.remove('hidden');

    // Reset game
    game.restart();
    game = null;
}

function toggleInfo() {
    const modal = document.getElementById('info-modal');
    modal.classList.toggle('hidden');
}

function toggleSound() {
    if (!game) return;
    
    game.soundEnabled = !game.soundEnabled;
    const btn = document.getElementById('sound-toggle');
    
    if (game.soundEnabled) {
        btn.innerHTML = '<i class="fas fa-volume-high"></i>';
        btn.title = 'Suara: ON';
    } else {
        btn.innerHTML = '<i class="fas fa-volume-xmark"></i>';
        btn.title = 'Suara: OFF';
    }
}

function nextScene() {
    // This will be called from checkpoint button
    // For now, it's a placeholder
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const modal = document.getElementById('info-modal');
    if (e.target === modal) {
        modal.classList.add('hidden');
    }
});

// Handle keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!game || document.getElementById('story-page').classList.contains('hidden')) return;

    const choicesContainer = document.getElementById('choices');
    const buttons = choicesContainer.querySelectorAll('button');

    if (e.key >= '1' && e.key <= '9') {
        const index = parseInt(e.key) - 1;
        if (buttons[index]) {
            buttons[index].click();
        }
    }
});

// Auto-save progress
setInterval(() => {
    if (game && !game.endingReached) {
        game.saveProgress();
    }
}, 10000); // Save every 10 seconds
