// ------------------------------
// HERO TITLE ANIMATION
// ------------------------------

// Select the main title and split it into spans for individual letter animation
const heroTitle = document.querySelector(".hero-title");
const text = heroTitle.textContent;
heroTitle.textContent = "";

text.split("").forEach((letter, index) => {
  if (letter === " ") {
    heroTitle.append(" "); // Keep spaces
  } else {
    const span = document.createElement("span");
    span.textContent = letter;
    span.style.animationDelay = `${index * 0.1}s`; // Sequential delay for wave effect
    heroTitle.append(span);
  }
});

// Function that replaces letters with random characters while the animation runs
function scrambleLetters(span, duration = 1000, interval = 200) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const start = Date.now();
  let lastUpdate = 0;

  function update() {
    const now = Date.now();
    if (now - start < duration) {
      if (now - lastUpdate >= interval) {
        span.textContent = chars[Math.floor(Math.random() * chars.length)];
        lastUpdate = now;
      }
      requestAnimationFrame(update); // Keeps animation smooth
    }
  }

  update();
}

// Function that disperses letters horizontally and then reunites them with new text
function disperseAndScramble(newText) {
  const spans = heroTitle.querySelectorAll("span");
  heroTitle.style.letterSpacing = "0.8em"; // Expand letters during dispersion

  // Start scrambling each letter
  spans.forEach((span) => {
    scrambleLetters(span, 1000);
  });

  // After dispersion, replace text and animate reunion
  setTimeout(() => {
    spans.forEach((span) => (span.textContent = "")); // Clear previous content

    // Create new spans for the final text
    const newSpans = newText.split("").map((letter) => {
      const span = document.createElement("span");
      span.textContent = letter;
      span.style.display = "inline-block";
      span.style.opacity = 0;

      if (letter === " ") {
        span.style.width = "0.5em"; // Adjust spaces
      }

      heroTitle.appendChild(span);
      return span;
    });

    // Animate letter reunion (opacity + position + delay)
    newSpans.forEach((span, index) => {
      span.style.transition = "transform 8s ease, opacity 8s ease";
      span.style.transform = "translateY(0)";
      span.style.opacity = 1;
      span.style.transitionDelay = `${index * 0.05}s`;
    });

    heroTitle.style.letterSpacing = "0.2em"; // Reset letter-spacing
  }, 1000);
}

// Ensure animation only runs once and hide subtitle permanently
let animationDone = false;
document.addEventListener("click", () => {
  const subtitle = document.querySelector(".hero-subtitle");
  if (subtitle) {
    subtitle.classList.add("hidden-subtitle"); // Hide subtitle permanently
  }
  if (!animationDone) {
    disperseAndScramble("CHOOSE ONE!"); // Trigger dispersion animation
    animationDone = true;
  }
});

// ------------------------------
// CARDS TRANSITIONS
// ------------------------------

document.body.style.overflow = "hidden";

document.addEventListener("click", () => {
  const cards = document.querySelector(".cards");
  const cardElements = cards.querySelectorAll(".card");
  const heroTitle = document.querySelector(".hero-title");

  heroTitle.classList.add("hero-movement");

  cards.style.opacity = 1;
  cards.style.transform = "translateY(25vh)";
  cards.style.pointerEvents = "auto";
  cards.style.transition = "opacity 2s ease, transform 2s ease";

  cardElements.forEach((card, index) => {
    card.style.transition = "transform 5s ease, opacity 5s ease";
    card.style.transitionDelay = `${index * 1}s`;
    card.style.transform = "translateY(25vh)";
    card.style.opacity = 1;
  });

  cards.addEventListener("transitionend", function handler(e) {
    if (e.propertyName === "transform") {
      cards.style.pointerEvents = "auto";
      cards.removeEventListener("transitionend", handler);
    }
  });
});

// ------------------------------
// OVERLAY HANDLERS
// ------------------------------

// FIRST FUNCTION --> Simple User Registration
document.querySelector("#card-1").addEventListener("click", () => {
  document.querySelector("#overlay-card-1").style.display = "flex";
  document.body.style.overflow = "hidden"; // prevent background scroll
});

document
  .querySelector("#overlay-card-1 .close-btn")
  .addEventListener("click", () => {
    document.querySelector("#overlay-card-1").style.display = "none";
    document.body.style.overflow = "auto"; // restore scroll
  });

// SECOND FUNCTION --> Dog Age Calculator
document.querySelector("#card-2").addEventListener("click", () => {
  document.querySelector("#overlay-card-2").style.display = "flex";
  document.body.style.overflow = "hidden";
});

document
  .querySelector("#overlay-card-2 .close-btn")
  .addEventListener("click", () => {
    document.querySelector("#overlay-card-2").style.display = "none";
    document.body.style.overflow = "auto";
  });

// THIRD FUNCTION --> Square Root Calculator
document.querySelector("#card-3").addEventListener("click", () => {
  document.querySelector("#overlay-card-3").style.display = "flex";
  document.body.style.overflow = "hidden";
});

document
  .querySelector("#overlay-card-3 .close-btn")
  .addEventListener("click", () => {
    document.querySelector("#overlay-card-3").style.display = "none";
    document.body.style.overflow = "auto";
  });

// FOURTH FUNCTION --> ETF Investment Simulator
document.querySelector("#card-4").addEventListener("click", () => {
  document.querySelector("#overlay-card-4").style.display = "flex";
  document.body.style.overflow = "hidden";
});

document
  .querySelector("#overlay-card-4 .close-btn")
  .addEventListener("click", () => {
    document.querySelector("#overlay-card-4").style.display = "none";
    document.body.style.overflow = "auto";
  });

// ------------------------------
// FORM SUBMISSIONS
// ------------------------------

// FIRST FUNCTION FORM
document
  .querySelector("#overlay-card-1 .user-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());

    try {
      const res = await fetch("/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      document.querySelector("#overlay-card-1 .result-box").textContent =
        result.message !== undefined
          ? result.message
          : result.error || "Error registering user";
    } catch (err) {
      document.querySelector("#overlay-card-1 .result-box").textContent =
        "Server error: " + err.message;
    }
  });

// SECOND FUNCTION FORM
document
  .querySelector("#overlay-card-2 .dog-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const dogYears = Number(data.dogYears);

    try {
      const res = await fetch("/dog-age", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dogYears }),
      });

      const result = await res.json();

      document.querySelector("#overlay-card-2 .result-box").textContent =
        result.humanYears !== undefined
          ? `Your dog is ${result.humanYears} years old in human years`
          : result.error || "Error calculating dog age";
    } catch (err) {
      document.querySelector("#overlay-card-2 .result-box").textContent =
        "Server error: " + err.message;
    }
  });

// THIRD FUNCTION FORM
document
  .querySelector("#overlay-card-3 .square-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const number = Number(data.number);

    try {
      const res = await fetch("/square", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ number }),
      });

      const result = await res.json();

      document.querySelector("#overlay-card-3 .result-box").textContent =
        result.result !== undefined
          ? `The square root of ${number} is ${result.result}`
          : result.error || "Error calculating square root";
    } catch (err) {
      document.querySelector("#overlay-card-3 .result-box").textContent =
        "Server error: " + err.message;
    }
  });

// FOURTH FUNCTION FORM
document
  .querySelector("#overlay-card-4 .etf-form")
  .addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const money = Number(data.money);
    const months = Number(data.months);

    try {
      const res = await fetch("/etf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ money, months }),
      });

      const result = await res.json();

      if (result["S&P500"] !== undefined) {
        document.querySelector(
          "#overlay-card-4 .result-box"
        ).innerHTML = `Projected returns:<br>
           S&P500: $${result["S&P500"]}<br>
           NASDAQ: $${result.NASDAQ}<br>
           VTI: $${result.VTI}`;
      } else {
        document.querySelector("#overlay-card-4 .result-box").textContent =
          result.error || "Error simulating ETF";
      }
    } catch (err) {
      document.querySelector("#overlay-card-4 .result-box").textContent =
        "Server error: " + err.message;
    }
  });
