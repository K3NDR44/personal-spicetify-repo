(function CheckMarkOverhaul() {
    // Wait for Spicetify to fully load the platform
    if (!Spicetify.Platform) {
        setTimeout(CheckMarkOverhaul, 100);
        return;
    }

    console.log("Check-mark-overhaul loaded: Nuking default SVGs...");

    const unaddedGlyph = '';
    const addedGlyph = '';

    function processButtons() {
        // Target all the common classes and data-testids Spotify uses for the add/save button
        const buttons = document.querySelectorAll('button[data-testid="add-button"], button[aria-label^="Save"], button[aria-label^="Remove"], .main-addButton-button, .control-button-heart');

        buttons.forEach(button => {
            // Skip if we've already overhauled this specific button
            if (button.dataset.overhauled === "true") return;

            // Find and nuke the default SVG
            const svg = button.querySelector('svg');
            if (svg) {
                svg.style.display = 'none';
            }

            // Create our custom icon container
            const iconSpan = document.createElement('span');
            iconSpan.className = 'custom-check-icon';
            iconSpan.style.fontFamily = 'var(--font)'; // Ties into your CSS variables
            iconSpan.style.fontSize = '18px';
            iconSpan.style.display = 'flex';
            iconSpan.style.justifyContent = 'center';
            iconSpan.style.alignItems = 'center';
            iconSpan.style.transition = 'transform 0.2s ease, color 0.2s ease';
            
            // Allow hover scaling to work via JS
            iconSpan.onmouseover = () => { if (iconSpan.style.animationName !== 'popBounceUp') iconSpan.style.transform = 'scale(1.1)'; };
            iconSpan.onmouseout = () => { if (iconSpan.style.animationName !== 'popBounceUp') iconSpan.style.transform = 'scale(1)'; };

            // Determine initial checked state
            const isChecked = button.getAttribute('aria-checked') === 'true' || 
                              (button.getAttribute('aria-label') && button.getAttribute('aria-label').startsWith('Remove'));

            iconSpan.innerText = isChecked ? addedGlyph : unaddedGlyph;
            
            if (isChecked) {
                iconSpan.style.color = 'var(--spice-button)';
            } else {
                iconSpan.style.color = 'var(--spice-subtext)';
            }

            button.appendChild(iconSpan);
            button.dataset.overhauled = "true"; // Mark it so we don't duplicate spans

            // Watch THIS specific button for attribute changes when clicked
            const stateObserver = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.type === 'attributes' && (mutation.attributeName === 'aria-checked' || mutation.attributeName === 'aria-label')) {
                        const currentlyChecked = button.getAttribute('aria-checked') === 'true' || 
                                               (button.getAttribute('aria-label') && button.getAttribute('aria-label').startsWith('Remove'));

                        iconSpan.innerText = currentlyChecked ? addedGlyph : unaddedGlyph;

                        if (currentlyChecked) {
                            iconSpan.style.color = 'var(--spice-button)';
                            // Trigger the CSS animation you already defined in user.css
                            iconSpan.style.animation = 'popBounceUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards';
                        } else {
                            iconSpan.style.color = 'var(--spice-subtext)';
                            iconSpan.style.animation = 'none';
                            iconSpan.style.transform = 'scale(1)'; // Reset transform
                        }
                    }
                });
            });

            stateObserver.observe(button, { attributes: true });
        });
    }

    // Run once on load
    processButtons();

    // Run continuously to catch dynamically loaded buttons (like when scrolling down a playlist)
    const DOMObserver = new MutationObserver(() => {
        processButtons();
    });

    DOMObserver.observe(document.body, {
        childList: true,
        subtree: true
    });
})();