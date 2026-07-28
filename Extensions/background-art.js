(function() {
    const applyBackground = () => {
        // Find the playlist/album cover image
        const headerImg = document.querySelector('.main-entityHeader-imageContainer img') || 
                          document.querySelector('.main-image-image');
        
        if (!headerImg || !headerImg.src) return;
        const currentArtUrl = headerImg.src;

        // Target the absolute root of the center panel instead of the header container
        const mainView = document.querySelector('.Root__main-view');
        if (!mainView) return;

        // Look for our custom background element. If it doesn't exist, create it.
        let blurBg = mainView.querySelector('.custom-spicetify-blur-bg');
        
        if (!blurBg) {
            blurBg = document.createElement('div');
            blurBg.className = 'custom-spicetify-blur-bg';
            blurBg.setAttribute('data-spicetify-blur-bg', 'true');
            
            // Push it to the absolute bottom layer and inject it behind EVERYTHING in the main view
            blurBg.style.zIndex = '0';
            mainView.insertBefore(blurBg, mainView.firstChild);
        }

        // Apply the artwork dynamically
        blurBg.style.backgroundImage = `url("${currentArtUrl}")`;
        blurBg.style.backgroundSize = "cover";
        blurBg.style.backgroundPosition = "center";
        blurBg.style.display = "block";
        
        // JS Nuke: Hunt down Spotify's dynamic inline color walls and destroy them
        const colorWalls = document.querySelectorAll('.bg-color, .bg-gradient, [data-testid="playlist-page"] > div, [data-testid="album-page"] > div');
        colorWalls.forEach(wall => {
            wall.style.backgroundColor = 'transparent';
            wall.style.backgroundImage = 'none';
        });
    };

    const observer = new MutationObserver((mutations) => {
        applyBackground();
    });

    const startObserver = setInterval(() => {
        const mainView = document.querySelector('.Root__main-view');
        if (mainView) {
            clearInterval(startObserver);
            observer.observe(mainView, { childList: true, subtree: true });
            applyBackground(); 
        }
    }, 400);
})();