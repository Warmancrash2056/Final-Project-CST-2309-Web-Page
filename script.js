// One script runs on all three pages. querySelector finds the first match or null.
// querySelectorAll gives us a list we can loop over, even if it is empty.
const navLinks = document.querySelectorAll(".nav-link");
const membershipForm = document.querySelector("#member-container > form");
const membershipType = document.querySelector(".form-membership-types");
const membershipCells = document.querySelectorAll("#member-container [data-membership]");

// Only the membership page has this dropdown. The check skips this setup elsewhere.
if (membershipType) {
    const updateSelectedMembership = (showAlert = true) => {
        // Choosing the empty prompt returns the selection to Basic.
        if (membershipType.value === "") {
            membershipType.value = "Basic";
        }
        // HTML data-membership becomes cell.dataset.membership in JavaScript.
        // For Premium, toggle adds the CSS class to every Premium cell and removes it
        // from all the others. This changes the entire column with one loop.
        membershipCells.forEach((cell) => {
            cell.classList.toggle(
                "selected-membership",
                cell.dataset.membership === membershipType.value
            );
        });

        if (showAlert) {
            alert(`Selected membership type: ${membershipType.value}`);
        }
    };

    // Highlight Basic silently on page load. Later, the change listener passes
    // an event object, which is truthy, so the alert appears for user changes.
    updateSelectedMembership(false);
    membershipType.addEventListener("change", updateSelectedMembership);
}

// The ?. operator skips this listener on pages without the form.
// After browser validation, preventDefault stops the preview from sending a POST.
membershipForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Membership form complete. This preview does not send your information.");
});

const menuSlideshow = document.querySelector(".menu-slideshow");

if (menuSlideshow) {
    // The spread operator (...) copies the matching figures into an array in page order.
    const slides = [...menuSlideshow.querySelectorAll(".menu-item")];
    const controls = menuSlideshow.querySelector(".menu-controls"); 
    const position = controls.querySelector(".menu-position");
    const playback = controls.querySelector(".menu-playback");
    // Timers use milliseconds. The first slide has index 0.
    const slideInterval = 5000;
    let currentSlide = 0;
    // Start paused if the visitor has requested reduced motion.
    let isPlaying = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let advanceTimer;

    const showSlide = () => {
        // Hide each figure whose index differs from the current one. Its caption moves with it.
        slides.forEach((slide, index) => {
            slide.hidden = index !== currentSlide;
        });
        const itemName = slides[currentSlide].querySelector("img").alt;
        // Visitors count from 1, so array index 0 is displayed as "1 of 6".
        position.textContent = `${currentSlide + 1} of ${slides.length}`;
        position.setAttribute("aria-label", `${position.textContent}: ${itemName}`);
    };

    const moveSlide = (step) => {
        // Wrap at both ends. With six slides, Previous from 0 gives (0 - 1 + 6) % 6 = 5.
        // Adding the length keeps the value positive before taking the remainder.
        currentSlide = (currentSlide + step + slides.length) % slides.length;
        showSlide();
    };
    const updatePlayback = () => {
        // Cancel the old timer first so repeated clicks cannot start overlapping timers.
        window.clearInterval(advanceTimer);
        playback.textContent = isPlaying ? "Pause" : "Play";
        // Request polite announcements for manual changes and keep automatic changes quiet.
        position.setAttribute("aria-live", isPlaying ? "off" : "polite");
        if (isPlaying) {
            advanceTimer = window.setInterval(() => moveSlide(1), slideInterval);
        }
    };

    // A click reverses the playing state. updatePlayback applies it to the button and timer.
    playback.addEventListener("click", () => {
        isPlaying = !isPlaying;
        updatePlayback();
    });

    controls.querySelectorAll("[data-menu-step]").forEach((button) => {
        button.addEventListener("click", () => {
            // Button data arrives as text. Convert it to a number so + adds the step.
            // Restart the countdown only if playback is active.
            moveSlide(Number(button.dataset.menuStep));
            updatePlayback();
        });
    });

    // Set the first slide and playback state before making the controls available.
    showSlide();
    updatePlayback();
    controls.hidden = false;
}

// Each link gets two mouse listeners. Only the link under the pointer changes color.
navLinks.forEach((navLink) => {
    navLink.addEventListener("mouseenter", () => {
        navLink.style.color = "red";
    });

    navLink.addEventListener("mouseleave", () => {
        navLink.style.color = "white";
    });
});
