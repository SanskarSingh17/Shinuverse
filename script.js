
/* =========================================================
   SHINUVERSE — SLIDE-BY-SLIDE EXPERIENCE
   Shinu ❤️ Sansy
   Birthday: 01 January 2027 — 12:00 AM IST
========================================================= */

"use strict";

/* ---------------------------------------------------------
   SETTINGS
--------------------------------------------------------- */

const PASSWORD = "1701";

const BIRTHDAY_DATE = new Date(Date.now() + 20_000);

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

let currentSlide = 0;
let slides = [];
let birthdayUnlocked = false;
let musicStarted = false;
let countdownInterval = null;

/* ---------------------------------------------------------
   INITIALISE
--------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  initialiseIntro();
  initialisePasswordGate();
  initialiseMusic();
  initialiseCake();
  initialiseBalloons();
  initialiseMoodCards();
  initialiseGames();
  initialiseLetter();
  initialiseModal();
  initialiseNavigation();
  initialiseSurpriseButton();
  initialiseVideo();
  initialiseHearts();
});

/* ---------------------------------------------------------
   INTRO SCREEN
--------------------------------------------------------- */

function initialiseIntro() {
  const intro = $("#intro-screen");
  const enterButton = $("#enter-intro");

  if (!intro || !enterButton) return;

  enterButton.addEventListener("click", () => {
    intro.classList.add("hidden");

    startBackgroundMusic();

    const gate = $("#gate");

    if (gate) {
      gate.classList.remove("hidden");
      gate.style.display = "";
    }

    const passwordInput = $("#password");

    if (passwordInput) {
      setTimeout(() => passwordInput.focus(), 300);
    }
  });
}

/* ---------------------------------------------------------
   PASSWORD GATE
--------------------------------------------------------- */

function initialisePasswordGate() {
  const form = $("#password-form");
  const passwordInput = $("#password");
  const message = $("#gate-message");

  if (!form || !passwordInput) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredPassword = passwordInput.value.trim();

    if (enteredPassword === PASSWORD) {
      if (message) {
        message.textContent = "";
      }

      passwordInput.value = "";

      const gate = $("#gate");

      if (gate) {
        gate.classList.add("hidden");
      }

      if (Date.now() >= BIRTHDAY_DATE.getTime()) {
        openBirthdayWebsite();
      } else {
        createWaitingScreen();
        startWaitingCountdown();
      }

    } else {
      if (message) {
        message.textContent = "Oops! That's not the secret password. Try again, Shinu! 💗";
      }

      passwordInput.value = "";
      passwordInput.focus();

      passwordInput.classList.add("shake");

      setTimeout(() => {
        passwordInput.classList.remove("shake");
      }, 500);
    }
  });
}

/* ---------------------------------------------------------
   BIRTHDAY WAITING SCREEN
--------------------------------------------------------- */

function createWaitingScreen() {
  let waitingScreen = $("#birthday-waiting");

  if (waitingScreen) {
    waitingScreen.classList.remove("hidden");
    return;
  }

  waitingScreen = document.createElement("main");
  waitingScreen.id = "birthday-waiting";
  waitingScreen.className = "birthday-waiting";

  waitingScreen.innerHTML = `
    <div class="waiting-stars" aria-hidden="true">✨ ⭐ ✨</div>

    <div class="waiting-card">
      <div class="waiting-emoji">🎀</div>

      <p class="waiting-small">WELL WELL WELL...</p>

      <h1>You guessed it, Shinu! 💗</h1>

      <p class="waiting-message">
        I knew my clever girl would figure out the password.
        But your birthday surprise isn't ready to open just yet!
      </p>

      <p class="waiting-date">
        Your special day begins on<br>
        <strong>01 JANUARY 2027 · 12:00 AM</strong>
      </p>

      <p class="waiting-countdown-label">
        Your universe unlocks in...
      </p>

      <div class="waiting-countdown">
        <div>
          <strong id="wait-days">00</strong>
          <span>Days</span>
        </div>

        <div>
          <strong id="wait-hours">00</strong>
          <span>Hours</span>
        </div>

        <div>
          <strong id="wait-minutes">00</strong>
          <span>Minutes</span>
        </div>

        <div>
          <strong id="wait-seconds">00</strong>
          <span>Seconds</span>
        </div>
      </div>

      <p class="waiting-footer">
        Until then, keep guessing how much I love you. ❤️
      </p>

      <div class="waiting-heart">Shinu ❤️ Sansy</div>
    </div>
  `;

  document.body.appendChild(waitingScreen);

  updateWaitingCountdown();
}

function updateWaitingCountdown() {
  const remaining = BIRTHDAY_DATE.getTime() - Date.now();

  if (remaining <= 0) {
    openBirthdayWebsite();
    return;
  }

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  setText("#wait-days", pad(days));
  setText("#wait-hours", pad(hours));
  setText("#wait-minutes", pad(minutes));
  setText("#wait-seconds", pad(seconds));
}

function startWaitingCountdown() {
  if (countdownInterval) {
    clearInterval(countdownInterval);
  }

  updateWaitingCountdown();

  countdownInterval = setInterval(() => {
    updateWaitingCountdown();
  }, 1000);
}

function openBirthdayWebsite() {
  if (birthdayUnlocked) return;

  birthdayUnlocked = true;

  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }

  const waitingScreen = $("#birthday-waiting");

  if (waitingScreen) {
    waitingScreen.remove();
  }

  const app = $("#app");

  if (app) {
    app.classList.remove("hidden");
    app.style.display = "";
  }

  buildSlideDeck();

  startBackgroundMusic();

  showToast("Happy Birthday, my Shinu! 🎂❤️");
}

/* ---------------------------------------------------------
   SLIDE DECK
--------------------------------------------------------- */

function buildSlideDeck() {
  const app = $("#app");

  if (!app) return;

  // Remove the old header/navigation.
  const topbar = $(".topbar", app);

  if (topbar) {
    topbar.remove();
  }

  // The old countdown is replaced by the password waiting screen.
  const oldCountdown = $(".countdown-section", app);

  if (oldCountdown) {
    oldCountdown.remove();
  }

  // Collect the main sections and footer.
  slides = $$(":scope > section, :scope > footer", app);

  // Remove empty or duplicate slides.
  slides = slides.filter((slide, index, all) =>
    all.indexOf(slide) === index
  );

  if (!slides.length) return;

  // Create slide deck wrapper.
  let deck = $(".slide-deck", app);

  if (!deck) {
    deck = document.createElement("div");
    deck.className = "slide-deck";

    slides.forEach((slide) => {
      slide.classList.add("slide");
      deck.appendChild(slide);
    });

    app.appendChild(deck);
  } else {
    slides = $$(".slide", deck);
  }

  // Make sure all slides are hidden initially.
  slides.forEach((slide) => {
    slide.classList.remove("is-active");
    slide.setAttribute("aria-hidden", "true");
  });

  createSlideControls(app);

  currentSlide = 0;

  renderSlide();
}

function createSlideControls(app) {
  let controls = $(".slide-controls", app);

  if (controls) {
    controls.remove();
  }

  controls = document.createElement("div");
  controls.className = "slide-controls";

  controls.innerHTML = `
    <button
      type="button"
      class="slide-nav-button slide-prev"
      aria-label="Previous slide"
    >
      ← Back
    </button>

    <div class="slide-progress">
      <span class="slide-progress-text">1 / ${slides.length}</span>

      <div class="slide-progress-track">
        <div class="slide-progress-fill"></div>
      </div>
    </div>

    <button
      type="button"
      class="slide-nav-button slide-next"
      aria-label="Next slide"
    >
      Next →
    </button>
  `;

  app.appendChild(controls);

  $(".slide-prev", controls).addEventListener("click", previousSlide);
  $(".slide-next", controls).addEventListener("click", nextSlide);
}


function renderSlide() {
  if (!slides.length) return;

  slides.forEach((slide, index) => {
    const active = index === currentSlide;

    slide.classList.toggle("is-active", active);
    slide.setAttribute("aria-hidden", String(!active));

    if (active) {
      slide.scrollTop = 0;
    }
  });

  const progressText = $(".slide-progress-text");
  const progressFill = $(".slide-progress-fill");
  const previousButton = $(".slide-prev");
  const nextButton = $(".slide-next");

  if (progressText) {
    progressText.textContent =
      `${currentSlide + 1} / ${slides.length}`;
  }

  if (progressFill) {
    progressFill.style.width =
      `${((currentSlide + 1) / slides.length) * 100}%`;
  }

  if (previousButton) {
    previousButton.disabled = currentSlide === 0;
  }

  if (nextButton) {
    nextButton.disabled = currentSlide === slides.length - 1;
    nextButton.textContent =
      currentSlide === slides.length - 1
        ? "The End ❤️"
        : "Next →";
  }

  // Automatically centre short slides and top-align long slides.
  const activeSlide = slides[currentSlide];

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      const isLong =
        activeSlide.scrollHeight > activeSlide.clientHeight + 5;

      activeSlide.classList.toggle("is-overflowing", isLong);
    });
  });

  // Pause video when leaving its slide.
  // Pause background music during the cat video slide.
const video = $("#cat-video-player");
const music = $("#background-music");

const isVideoSlide = activeSlide.contains(video);

if (music) {
  if (isVideoSlide) {
    music.pause();
  } else if (musicStarted && music.paused) {
    music.play().catch(() => {});
  }
}

// Pause cat video when leaving its slide.
if (video && !isVideoSlide) {
  video.pause();
}

  // Show finale content when its slide becomes active.
  const finale = $("#birthday-finale");

  if (finale && activeSlide === finale) {
    finale.classList.remove("hidden");
  }
}


function nextSlide() {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    renderSlide();
  }
}

function previousSlide() {
  if (currentSlide > 0) {
    currentSlide--;
    renderSlide();
  }
}

/* ---------------------------------------------------------
   KEYBOARD SLIDE NAVIGATION
--------------------------------------------------------- */

document.addEventListener("keydown", (event) => {
  if (!birthdayUnlocked) return;

  if (
    event.target.matches("input, textarea, select") ||
    event.target.isContentEditable
  ) {
    return;
  }

  if (event.key === "ArrowRight") {
    nextSlide();
  }

  if (event.key === "ArrowLeft") {
    previousSlide();
  }
});

/* ---------------------------------------------------------
   BACKGROUND MUSIC
--------------------------------------------------------- */

function initialiseMusic() {
  const soundButton = $("#sound-toggle");

  if (soundButton) {
    soundButton.addEventListener("click", toggleMusic);
  }
}

function startBackgroundMusic() {
  const music = $("#background-music");

  if (!music || musicStarted) return;

  music.volume = 0.45;

  const playPromise = music.play();

  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        musicStarted = true;
        updateSoundButton();
      })
      .catch(() => {
        // Browser may require another user interaction.
        musicStarted = false;
        updateSoundButton();
      });
  }
}

function toggleMusic() {
  const music = $("#background-music");

  if (!music) return;

  if (music.paused) {
    music.play()
      .then(() => {
        musicStarted = true;
        updateSoundButton();
      })
      .catch(() => {
        showToast("Tap again to turn the music on 🎵");
      });
  } else {
    music.pause();
    musicStarted = false;
    updateSoundButton();
  }
}

function updateSoundButton() {
  const button = $("#sound-toggle");
  const music = $("#background-music");

  if (!button || !music) return;

  button.textContent = music.paused ? "🔇 Sound off" : "🎵 Sound on";
}

/* ---------------------------------------------------------
   SURPRISE BUTTON
--------------------------------------------------------- */

function initialiseSurpriseButton() {
  const button = $("#surprise-btn");

  if (!button) return;

  button.addEventListener("click", () => {
    showModal(
      "A little reminder 💗",
      "You are my favourite person, my cutest headache, and my forever surprise.",
      "🥹"
    );
  });
}

/* ---------------------------------------------------------
   BIRTHDAY CAKE
--------------------------------------------------------- */

function initialiseCake() {
  const button = $("#cake-wish-button");

  if (!button) return;

  button.addEventListener("click", () => {
    const message = $("#cake-message");

    if (message) {
      message.textContent =
        "Wish made! May all your dreams come true, my Shinu. I love you! 🎂❤️";
    }

    createConfetti();

    showToast("Make a wish, birthday girl! ✨");
  });
}

/* ---------------------------------------------------------
   LOVE BALLOONS
--------------------------------------------------------- */


function initialiseBalloons() {
  $$(".love-balloon").forEach((balloon) => {
    balloon.addEventListener("click", () => {
      if (balloon.classList.contains("popped")) return;

      const area = $("#love-balloons");
      const rect = balloon.getBoundingClientRect();

      // Reveal the love message.
      const message = $("#balloon-message");

      if (message) {
        message.textContent =
          balloon.dataset.message ||
          "You are my favourite person, Shinu! ❤️";

        message.classList.remove("message-reveal");
        void message.offsetWidth;
        message.classList.add("message-reveal");
      }

      // Create the balloon burst.
      balloon.classList.add("popping");

      createBalloonSplash(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
      );

      setTimeout(() => {
        balloon.classList.remove("popping");
        balloon.classList.add("popped");
        balloon.disabled = true;
      }, 350);

      showToast("POP! A little love for you! 💗");
    });
  });
}

function createBalloonSplash(x, y) {
  const symbols = ["💗", "💕", "✨", "❤️", "♥"];

  for (let i = 0; i < 18; i++) {
    const particle = document.createElement("span");

    particle.className = "balloon-splash";
    particle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;

    const angle = Math.random() * Math.PI * 2;
    const distance = 45 + Math.random() * 90;

    particle.style.setProperty(
      "--burst-x",
      `${Math.cos(angle) * distance}px`
    );

    particle.style.setProperty(
      "--burst-y",
      `${Math.sin(angle) * distance}px`
    );

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 900);
  }
}


/* ---------------------------------------------------------
   SHINU'S PERSONALITY CARDS
--------------------------------------------------------- */

function initialiseMoodCards() {
  $$(".mood-card").forEach((card) => {
    card.addEventListener("click", () => {
      const mood = card.dataset.mood || "My favourite Shinu";

      const messages = {
        cute:
          "That cute little face deserves unlimited hugs. 🥹",

        naughty:
          "One tiny troublemaker, unlimited mischief! 😈",

        angry:
          "\"LEAVE ME ALONE\" — okay madam, but I am staying right here. 😂",

        emotional:
          "Your feelings matter to me. I will always listen. 💗",

        caring:
          "You take care of everyone. Now let me take care of you. ❤️",

        possessive:
          "Jealous Shinu activated! Don't worry, I am all yours. 🤭"
      };

      const key = mood.toLowerCase();

      let response = messages[key];

      if (!response) {
        response = "Every version of you is my favourite version. ❤️";
      }

      showModal(mood, response, "💞");
    });
  });

  const sorryButton = $("#sorry-btn");

  if (sorryButton) {
    sorryButton.addEventListener("click", () => {
      showModal(
        "A special apology 🥺",
        "If I ever hurt you, even without realising it, I am sorry. You mean more to me than you know. ❤️",
        "🫶"
      );
    });
  }
}

/* ---------------------------------------------------------
   GAMES
--------------------------------------------------------- */



function initialiseGames() {
  const panel = $("#game-panel");
  const content = $("#game-content");
  const closeButton = $("#close-game");

  if (!panel || !content) {
    console.error("Game modal elements not found.");
    return;
  }

  $$(".game-start").forEach((button) => {
    button.addEventListener("click", () => {
      const game = button.dataset.game;

      // Render the selected game.
      if (game === "quiz") {
        renderQuiz(content);
      } else if (game === "egg") {
        renderKinderJoyGame(content);
      } else if (game === "wheel") {
        renderLoveWheel(content);
      } else {
        return;
      }

      panel.classList.remove("hidden");
      document.body.classList.add("game-modal-open");
    });
  });

  function closeGameModal() {
    panel.classList.add("hidden");
    document.body.classList.remove("game-modal-open");
  }

  if (closeButton) {
    closeButton.addEventListener("click", closeGameModal);
  }

  panel.addEventListener("click", (event) => {
    if (event.target === panel) {
      closeGameModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !panel.classList.contains("hidden")
    ) {
      closeGameModal();
    }
  });
}



/* -------------------------
   LOVE QUIZ
------------------------- */

function renderQuiz(container) {
  const questions = [
    {
      question: "Where did we first meet?",
      answers: ["Instagram", "Vibe", "Telegram"],
      correct: 1
    },
    {
      question: "When did we become a couple?",
      answers: ["30 June 2022", "07 June 2021", "30 September 2022"],
      correct: 2
    },
    {
      question: "What is my favourite person called?",
      answers: ["Shinu", "Someone else", "My future wife"],
      correct: 0
    },
    {
      question: "How many kids did we jokingly plan?",
      answers: ["One", "Five", "Ten"],
      correct: 1
    }
  ];

  let currentQuestion = 0;
  let score = 0;

  function showQuestion() {
    if (currentQuestion >= questions.length) {
      container.innerHTML = `
        <div class="game-result">
          <h2>Quiz completed! 💗</h2>
          <p>You got ${score} out of ${questions.length}!</p>
          <p>But you will always be my number one. ❤️</p>
          <button type="button" class="quiz-restart">Play again</button>
        </div>
      `;

      $(".quiz-restart", container).addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;
        showQuestion();
      });

      return;
    }

    const question = questions[currentQuestion];

    container.innerHTML = `
      <p class="game-question-count">
        Question ${currentQuestion + 1} of ${questions.length}
      </p>

      <h2>${question.question}</h2>

      <div class="quiz-options">
        ${question.answers.map((answer, index) => `
          <button type="button" class="quiz-option" data-answer="${index}">
            ${answer}
          </button>
        `).join("")}
      </div>

      <p class="quiz-feedback" aria-live="polite"></p>
    `;

    $$(".quiz-option", container).forEach((button) => {
      button.addEventListener("click", () => {
        const selected = Number(button.dataset.answer);

        if (selected === question.correct) {
          score++;
          $(".quiz-feedback", container).textContent =
            "Correct! You know our story! 🥰";
        } else {
          $(".quiz-feedback", container).textContent =
            "Oops! Think again, Shinu! 🤭";
        }

        $$(".quiz-option", container).forEach((option) => {
          option.disabled = true;
        });

        const next = document.createElement("button");
        next.type = "button";
        next.className = "quiz-next";
        next.textContent = "Next question →";

        next.addEventListener("click", () => {
          currentQuestion++;
          showQuestion();
        });

        container.appendChild(next);
      });
    });
  }

  showQuestion();
}

/* -------------------------
   KINDER JOY GAME
------------------------- */

function renderKinderJoyGame(container) {
  const surprises = [
    "One million hugs! 🤗",
    "Unlimited kisses! 😘",
    "A lifetime supply of love! ❤️",
    "A trip together under the stars! 🌌",
    "Five little troublemakers in the future! 😂",
    "A big warm cuddle from Sansy! 🫂"
  ];

  container.innerHTML = `
    <div class="kinder-game">
      <div class="kinder-egg">🥚</div>

      <h2>Pick your Kinder Joy surprise!</h2>

      <p>Let's see what you get, Shinu. 🎁</p>

      <button type="button" class="open-kinder-egg">
        Open my surprise ✨
      </button>

      <p class="kinder-result" aria-live="polite"></p>
    </div>
  `;

  $(".open-kinder-egg", container).addEventListener("click", () => {
    const result =
      surprises[Math.floor(Math.random() * surprises.length)];

    $(".kinder-result", container).textContent = result;

    createConfetti();
  });
}

/* -------------------------
   LOVE WHEEL
------------------------- */

function renderLoveWheel(container) {
  const rewards = [
    "A long hug 🤗",
    "A forehead kiss 😘",
    "A romantic date ❤️",
    "A movie night 🍿",
    "A surprise gift 🎁",
    "A stargazing date 🌌",
    "Unlimited cuddles 🫂"
  ];

  container.innerHTML = `
    <div class="love-wheel-game">
      <div class="wheel-emoji">💖</div>

      <h2>Spin the love wheel!</h2>

      <p>Whatever you get, Sansy has to deliver. 🤭</p>

      <button type="button" class="spin-love-wheel">
        Spin it! 🎡
      </button>

      <p class="wheel-result" aria-live="polite"></p>
    </div>
  `;

  $(".spin-love-wheel", container).addEventListener("click", () => {
    const result =
      rewards[Math.floor(Math.random() * rewards.length)];

    $(".wheel-result", container).textContent =
      `Your reward: ${result}`;

    createConfetti();
  });
}

/* ---------------------------------------------------------
   LETTER REVEAL
--------------------------------------------------------- */

function initialiseLetter() {
  const button = $("#letter-reveal");

  if (!button) return;

  button.addEventListener("click", () => {
    showModal(
      "To my Shinu ❤️",
      "You came into my life and made ordinary days feel special. From our first meeting on Vibe to everything we have shared since, every memory with you means something to me. I want to keep making memories, laughing at silly things, travelling together, watching the stars, and building our little world. Happy Birthday, my love. I choose you, today and every day. Forever yours, Sansy. ❤️",
      "💌"
    );
  });
}

/* ---------------------------------------------------------
   VIDEO
--------------------------------------------------------- */

function initialiseVideo() {
  const video = $("#cat-video-player");

  if (!video) return;

  video.addEventListener("error", () => {
    showToast("Couldn't load the cat video. Check cat-video.mp4 🐱");
  });
}

/* ---------------------------------------------------------
   MODAL
--------------------------------------------------------- */

function initialiseModal() {
  const modal = $("#modal");
  const closeButton = $("#modal-close");
  const okButton = $("#modal-ok");

  if (!modal) return;

  [closeButton, okButton].forEach((button) => {
    if (button) {
      button.addEventListener("click", () => {
        modal.classList.add("hidden");
      });
    }
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.add("hidden");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      modal.classList.add("hidden");
    }
  });
}

function showModal(title, message, emoji = "💗") {
  const modal = $("#modal");

  if (!modal) {
    showToast(message);
    return;
  }

  setText("#modal-title", title);
  setText("#modal-text", message);
  setText("#modal-emoji", emoji);

  modal.classList.remove("hidden");
}

/* ---------------------------------------------------------
   TOAST
--------------------------------------------------------- */

let toastTimeout;

function showToast(message) {
  const toast = $("#toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("hidden");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

/* ---------------------------------------------------------
   HEART ANIMATIONS
--------------------------------------------------------- */

function initialiseHearts() {
  document.addEventListener("click", (event) => {
    if (event.target.closest("button, a, .love-balloon")) {
      createFloatingHeart(event.target);
    }
  });
}

function createFloatingHeart(target) {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent = ["💗", "💕", "❤️", "✨"][
    Math.floor(Math.random() * 4)
  ];

  const rect = target.getBoundingClientRect();

  heart.style.position = "fixed";
  heart.style.left = `${rect.left + rect.width / 2}px`;
  heart.style.top = `${rect.top + rect.height / 2}px`;
  heart.style.pointerEvents = "none";
  heart.style.zIndex = "9999";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 1200);
}

/* ---------------------------------------------------------
   CONFETTI
--------------------------------------------------------- */

function createConfetti() {
  const emojis = ["🎉", "💗", "✨", "🎊", "❤️", "🌸"];

  for (let i = 0; i < 24; i++) {
    const piece = document.createElement("span");

    piece.textContent =
      emojis[Math.floor(Math.random() * emojis.length)];

    piece.style.position = "fixed";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = "-30px";
    piece.style.fontSize = `${16 + Math.random() * 18}px`;
    piece.style.pointerEvents = "none";
    piece.style.zIndex = "99999";
    piece.style.transition =
      `transform ${2 + Math.random() * 2}s linear, opacity 2s`;

    document.body.appendChild(piece);

    requestAnimationFrame(() => {
      piece.style.transform =
        `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 720}deg)`;
      piece.style.opacity = "0";
    });

    setTimeout(() => piece.remove(), 4500);
  }
}

/* ---------------------------------------------------------
   NAVIGATION COMPATIBILITY
--------------------------------------------------------- */

function initialiseNavigation() {
  // The old top navigation is removed when the slide deck starts.
  // Keep this function so the project remains compatible if
  // navigation links are added again later.

  const menuToggle = $("#menu-toggle");
  const nav = $("#nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    $$("a", nav).forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }
}

/* ---------------------------------------------------------
   HELPERS
--------------------------------------------------------- */

function setText(selector, value) {
  const element = $(selector);

  if (element) {
    element.textContent = value;
  }
}

function pad(value) {
  return String(value).padStart(2, "0");
}
