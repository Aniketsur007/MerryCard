
// =========================================
// MERRYCARD — HOME PAGE INTERACTIONS
// =========================================

// Mobile navigation
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mainNav = document.getElementById("mainNav");

mobileMenuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  mobileMenuButton.setAttribute("aria-expanded", String(isOpen));
  mobileMenuButton.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

// Close mobile navigation after selecting a link
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    mobileMenuButton.setAttribute("aria-expanded", "false");
  });
});



// =========================================
// CHRISTMAS BACKGROUND MUSIC
// =========================================

const backgroundMusic = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

let musicPlaying = false;
let autoplayBlocked = false;

backgroundMusic.volume = 0.22;

function updateMusicButton() {
  musicLabel.textContent = musicPlaying ? "Stop music" : "Play music";

  musicToggle.setAttribute(
    "aria-label",
    musicPlaying ? "Stop Christmas music" : "Play Christmas music"
  );

  musicToggle.setAttribute(
    "aria-pressed",
    String(musicPlaying)
  );
}

async function startMusic() {
  try {
    await backgroundMusic.play();

    musicPlaying = true;
    autoplayBlocked = false;

    updateMusicButton();
  } catch (error) {
    // Browser blocked autoplay.
    // We'll retry after the visitor interacts.
    autoplayBlocked = true;
    musicPlaying = false;

    updateMusicButton();
  }
}

function stopMusic() {
  backgroundMusic.pause();
  musicPlaying = false;
  updateMusicButton();
}

// Try automatic playback when the page loads.
startMusic();

// If autoplay is blocked, retry after the first user interaction.
function retryAutoplay() {
  if (autoplayBlocked && !musicPlaying) {
    startMusic();
  }

  document.removeEventListener("pointerdown", retryAutoplay);
  document.removeEventListener("keydown", retryAutoplay);
}

document.addEventListener("pointerdown", retryAutoplay);
document.addEventListener("keydown", retryAutoplay);

// Music toggle
musicToggle.addEventListener("click", async () => {
  if (musicPlaying) {
    stopMusic();
  } else {
    await startMusic();
  }
});

updateMusicButton();


// =========================================
// FALLING SNOW GENERATOR
// =========================================

const snowContainer = document.getElementById("snowContainer");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function createSnowflakes() {
  if (!snowContainer || prefersReducedMotion) return;

  const snowCount = window.innerWidth < 600 ? 24 : 48;

  for (let i = 0; i < snowCount; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";

    const size = Math.random() * 4 + 2;
    const duration = Math.random() * 12 + 10;
    const delay = Math.random() * -20;
    const opacity = Math.random() * 0.5 + 0.25;

    snowflake.style.left = `${Math.random() * 100}%`;

    snowflake.style.setProperty(
      "--snow-size",
      `${size}px`
    );

    snowflake.style.setProperty(
      "--snow-duration",
      `${duration}s`
    );

    snowflake.style.setProperty(
      "--snow-delay",
      `${delay}s`
    );

    snowflake.style.setProperty(
      "--snow-opacity",
      opacity
    );

    snowContainer.appendChild(snowflake);
  }
}

createSnowflakes();


// =========================================
// SUPPORT BUTTON
// =========================================

const supportButton = document.getElementById("supportButton");

supportButton.addEventListener("click", (event) => {
  event.preventDefault();

  // Replace this with your actual support URL later.
  alert("Thank you for wanting to support MerryCard! The support link will be available soon.");
});


// MerryCard UPI copy button
const copyUpiButton = document.getElementById("copyUpiButton");

if (copyUpiButton) {
  copyUpiButton.addEventListener("click", async () => {
    const upiId = "aniket-sur@ptaxis";

    try {
      await navigator.clipboard.writeText(upiId);
      copyUpiButton.textContent = "Copied!";

      setTimeout(() => {
        copyUpiButton.textContent = "Copy";
      }, 2000);
    } catch (error) {
      copyUpiButton.textContent = "Copy failed";
    }
  });
}
