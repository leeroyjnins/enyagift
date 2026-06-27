document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('bg-music');
    const startButton = document.getElementById('start-button');
    
    // Attempt to play music automatically
    const playMusic = () => {
        music.play().then(() => {
            console.log("Music started playing");
            // Remove event listeners if playback succeeds
            window.removeEventListener('click', playMusic);
            window.removeEventListener('touchstart', playMusic);
            window.removeEventListener('pointerdown', playMusic);
            window.removeEventListener('keydown', playMusic);
        }).catch(error => {
            console.log("Autoplay blocked or failed, waiting for interaction:", error);
        });
    };

    // Browsers often block autoplay without interaction.
    // Adding listeners for various user interactions to start the music.
    window.addEventListener('click', playMusic);
    window.addEventListener('touchstart', playMusic);
    window.addEventListener('pointerdown', playMusic);
    window.addEventListener('keydown', playMusic);

    // Initial attempt
    playMusic();

    // Start button interaction - Scroll up transition
    startButton.addEventListener('click', () => {
        console.log("Start button clicked - Scrolling up to next page...");
        
        const container = document.getElementById('pages-container');
        
        // Trigger scroll-up animation
        container.style.transform = 'translateY(-50%)';
    });
});
