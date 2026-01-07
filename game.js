// Basic game logic for Choose Your Ending

document.addEventListener('DOMContentLoaded', function() {
	const startBtn = document.getElementById('startBtn');
	if (startBtn) {
		startBtn.addEventListener('click', startGame);
	}
});

function startGame() {
	// Hide home page
	const home = document.querySelector('.container.home');
	if (home) home.style.display = 'none';

	// Show first scene (to be implemented)
	showScene('scene1');
}

function showScene(sceneId) {
	// Placeholder for scene rendering logic
	// You can expand this to render different story scenes
	alert('Scene: ' + sceneId + '\n(Next: Add your story content here!)');
}
