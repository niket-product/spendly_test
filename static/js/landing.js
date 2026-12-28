// landing.js — "See how it works" video modal

(function () {
    const modal = document.getElementById("video-modal");
    if (!modal) return;

    const frameWrap = modal.querySelector(".video-modal-frame");
    const closeBtn = modal.querySelector("[data-video-close]");
    const videoSrc = frameWrap.dataset.videoSrc;
    let lastFocused = null;

    function openModal(event) {
        event.preventDefault();
        lastFocused = document.activeElement;

        // Create the iframe on open so the video only loads (and plays) when shown
        const iframe = document.createElement("iframe");
        iframe.src = videoSrc;
        iframe.title = "How Spendly works";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        iframe.allowFullscreen = true;
        frameWrap.appendChild(iframe);

        modal.hidden = false;
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeModal() {
        if (modal.hidden) return;

        // Removing the iframe fully stops playback
        frameWrap.innerHTML = "";

        modal.hidden = true;
        document.body.style.overflow = "";
        if (lastFocused) lastFocused.focus();
    }

    document.querySelectorAll("[data-video-open]").forEach(function (trigger) {
        trigger.addEventListener("click", openModal);
    });

    closeBtn.addEventListener("click", closeModal);

    // Click on the dark overlay (outside the content box) closes the modal
    modal.addEventListener("click", function (event) {
        if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeModal();
    });
})();
