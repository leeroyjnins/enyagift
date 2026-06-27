document.addEventListener('DOMContentLoaded', () => {
    const music = document.getElementById('bg-music');
    const startButton = document.getElementById('start-button');
    
    // Attempt to play music automatically
    const playMusic = () => {
        music.play().then(() => {
            console.log("Music started playing");
            // Remove event listeners if playback succeeds
            document.removeEventListener('click', playMusic);
            document.removeEventListener('touchstart', playMusic);
        }).catch(error => {
            console.log("Autoplay blocked, waiting for interaction:", error);
        });
    };

    // Browsers often block autoplay without interaction.
    // Adding listeners for the first user interaction to start the music.
    document.addEventListener('click', playMusic, { once: true });
    document.addEventListener('touchstart', playMusic, { once: true });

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
