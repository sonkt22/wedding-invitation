(() => {
    const music = document.getElementById("wedding-music");
    const toggle = document.getElementById("wedding-music-toggle");
    const status = document.getElementById("wedding-music-status");

    function showStatus(message) {
        status.textContent = message;
        status.hidden = !message;
    }

    function syncToggle() {
        toggle.setAttribute("aria-pressed", String(!music.paused && !music.error));
    }

    function showPlaybackError() {
        syncToggle();
        showStatus("Không tải được nhạc nền Beautiful in White.");
    }

    async function playMusic() {
        showStatus("");
        try {
            await music.play();
        } catch (error) {
            if (error.name === "AbortError" && music.paused) return;
            if (error.name === "NotAllowedError") {
                showStatus("Bấm nút ♪ để bật nhạc nền.");
            } else {
                showPlaybackError();
            }
        }
    }

    music.addEventListener("playing", () => {
        showStatus("");
        syncToggle();
    });
    music.addEventListener("pause", syncToggle);
    music.addEventListener("error", showPlaybackError);

    toggle.addEventListener("click", () => {
        if (music.paused || music.error) {
            if (music.error) music.load();
            playMusic();
        } else {
            music.pause();
        }
    });

    // Start playback inside the click, before the cover animation completes.
    document.getElementById("open-invitation").addEventListener("click", playMusic, { once: true });
})();
