const navLinks = document.querySelectorAll(".nav-link");
const membershipForm = document.querySelector("#member-container > form");
const membershipType = document.querySelector(".form-membership-types");
const membershipCells = document.querySelectorAll("#member-container [data-membership]");

if (membershipType) {
    // Function to update the selected membership type and highlight the corresponding cell
    const updateSelectedMembership = (showAlert = true) => {
        if (membershipType.value === "") {
            membershipType.value = "Basic";
        }
        // Highlight the selected membership cell thrugh looping through all membership cells\
        // and toggling the "selected-membership" class based on the selected value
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

    updateSelectedMembership(false);
    membershipType.addEventListener("change", updateSelectedMembership);
}

membershipForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Membership form complete. This preview does not send your information.");
});

const menuSlideshow = document.querySelector(".menu-slideshow");

// Menu slideshow functionality for the food and beverages page, including slide navigation and playback controls
if (menuSlideshow) {
    const slides = [...menuSlideshow.querySelectorAll(".menu-item")];
    const controls = menuSlideshow.querySelector(".menu-controls"); 
    const position = controls.querySelector(".menu-position");
    const playback = controls.querySelector(".menu-playback");
    const slideInterval = 5000; // 5 seconds timer to advance to new slide. //
    let currentSlide = 0; // Set the current slide index to 0, which is the first slide in the slideshow.
    let isPlaying = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let advanceTimer;

    // Function to show the current slide and update the position indicator
    const showSlide = () => {
        slides.forEach((slide, index) => {
            slide.hidden = index !== currentSlide;
        });
        const itemName = slides[currentSlide].querySelector("img").alt;
        position.textContent = `${currentSlide + 1} of ${slides.length}`;
        position.setAttribute("aria-label", `${position.textContent}: ${itemName}`);
    };

    const moveSlide = (step) => {
        currentSlide = (currentSlide + step + slides.length) % slides.length;
        showSlide();
    };
    // Function to update the playback state and manage the automatic slide advancement
    const updatePlayback = () => {
        window.clearInterval(advanceTimer);
        playback.textContent = isPlaying ? "Pause" : "Play";
        position.setAttribute("aria-live", isPlaying ? "off" : "polite");
        if (isPlaying) {
            advanceTimer = window.setInterval(() => moveSlide(1), slideInterval);
        }
    };

    playback.addEventListener("click", () => {
        isPlaying = !isPlaying;
        updatePlayback();
    });

    controls.querySelectorAll("[data-menu-step]").forEach((button) => {
        button.addEventListener("click", () => {
            moveSlide(Number(button.dataset.menuStep));
            updatePlayback();
        });
    });

    showSlide();
    updatePlayback();
    controls.hidden = false;
}

// Navigation link hover effect to change color on mouse enter and leave events
navLinks.forEach((navLink) => {
    navLink.addEventListener("mouseenter", () => {
        navLink.style.color = "red";
    });

    navLink.addEventListener("mouseleave", () => {
        navLink.style.color = "white";
    });
});
