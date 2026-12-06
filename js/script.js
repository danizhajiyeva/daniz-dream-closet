const enterButton = document.querySelector("#enterCloset");
const castleDoorTrigger = document.querySelector("#castleDoorTrigger");
const homeHero = document.querySelector(".hero");
const experience = document.querySelector("#wardrobeExperience");
const returnButton = document.querySelector("#returnHome");
const doll = document.querySelector("#fashionDoll");
const wardrobe = document.querySelector("#wardrobeSet");
const stageInstruction = document.querySelector("#stageInstruction");
const storyCount = document.querySelector("#storyCount");
const storyWelcome = document.querySelector("#storyWelcome");
const storyPanels = [...document.querySelectorAll("[data-story-content]")];
const itemButtons = [...document.querySelectorAll(".wardrobe-item")];
const collectedHearts = [...document.querySelectorAll(".heart-collection li")];
const completionReward = document.querySelector("#completionReward");
const celebrationConfetti = document.querySelector("#celebrationConfetti");

const discoveredStories = new Set();
let openingTimeout;
let entranceTimeout;
let entranceInProgress = false;
let celebrationTriggered = false;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function celebrateDiscovery() {
  if (celebrationTriggered) {
    return;
  }

  celebrationTriggered = true;
  if (prefersReducedMotion()) {
    return;
  }

  const colors = ["rose", "gold", "ivory", "berry"];
  const pieces = Array.from({ length: 48 }, (_, index) => {
    const piece = document.createElement("span");
    const angle = Math.random() * Math.PI * 2;
    const distance = 110 + Math.random() * 180;
    piece.className = `confetti-piece confetti-piece--${colors[index % colors.length]}`;
    piece.style.setProperty("--confetti-x", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--confetti-y", `${Math.sin(angle) * distance - 55}px`);
    piece.style.setProperty("--confetti-turn", `${Math.random() * 720 - 360}deg`);
    piece.style.setProperty("--confetti-delay", `${Math.random() * 220}ms`);
    piece.style.setProperty("--confetti-duration", `${1400 + Math.random() * 700}ms`);
    return piece;
  });

  celebrationConfetti.replaceChildren(...pieces);
}

function resetExperience() {
  window.clearTimeout(openingTimeout);
  celebrationConfetti.replaceChildren();
  celebrationTriggered = false;
  experience.classList.remove("is-entering");
  experience.classList.remove("is-welcomed");
  wardrobe.classList.remove("is-open");
  stageInstruction.textContent = "Your wardrobe is opening...";
  storyCount.textContent = "0 of 6 stories discovered";
  storyWelcome.hidden = false;
  completionReward.hidden = true;
  discoveredStories.clear();

  itemButtons.forEach((button) => {
    button.setAttribute("aria-disabled", "true");
    button.tabIndex = -1;
  });

  collectedHearts.forEach((heart) => {
    heart.classList.remove("is-collected");
    heart.classList.remove("is-collecting");
  });

  storyPanels.forEach((panel) => {
    panel.hidden = true;
  });
}

function openWardrobeExperience() {
  window.clearTimeout(entranceTimeout);
  homeHero.classList.remove("is-castle-opening");
  [enterButton, castleDoorTrigger].forEach((trigger) => {
    trigger.removeAttribute("aria-disabled");
  });
  entranceInProgress = false;
  experience.showModal();
  document.body.classList.add("wardrobe-open");
  experience.classList.add("is-entering");
}

function beginDreamWorldEntrance() {
  if (experience.open || entranceInProgress) {
    return;
  }

  entranceInProgress = true;
  resetExperience();
  [enterButton, castleDoorTrigger].forEach((trigger) => {
    trigger.setAttribute("aria-disabled", "true");
  });

  if (prefersReducedMotion()) {
    openWardrobeExperience();
  } else {
    homeHero.classList.add("is-castle-opening");
    entranceTimeout = window.setTimeout(openWardrobeExperience, 780);
  }
}

enterButton.addEventListener("click", beginDreamWorldEntrance);
castleDoorTrigger.addEventListener("click", beginDreamWorldEntrance);

returnButton.addEventListener("click", () => {
  experience.close();
});

doll.addEventListener("animationend", (event) => {
  if (event.animationName !== "doll-walk") {
    return;
  }

  wardrobe.classList.add("is-open");
  experience.classList.add("is-welcomed");
  stageInstruction.textContent = "The wardrobe is open. Choose a piece to discover its story.";

  const reducedMotion = prefersReducedMotion();
  openingTimeout = window.setTimeout(() => {
    itemButtons.forEach((button) => {
      button.setAttribute("aria-disabled", "false");
      button.tabIndex = 0;
    });
    itemButtons[0].focus({ preventScroll: true });
  }, reducedMotion ? 0 : 950);
});

itemButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-disabled") === "true") {
      return;
    }

    const storyKey = button.dataset.story;
    const selectedStory = storyPanels.find(
      (panel) => panel.dataset.storyContent === storyKey,
    );

    if (!selectedStory) {
      console.error(`No wardrobe story content found for "${storyKey}".`);
      return;
    }

    storyWelcome.hidden = true;
    storyPanels.forEach((panel) => {
      panel.hidden = panel !== selectedStory;
    });

    if (!discoveredStories.has(storyKey)) {
      discoveredStories.add(storyKey);
      collectedHearts[index].classList.add("is-collected");
      if (!prefersReducedMotion()) {
        collectedHearts[index].classList.add("is-collecting");
      }
      storyCount.textContent = `${discoveredStories.size} of 6 stories discovered`;
    }

    if (discoveredStories.size === itemButtons.length) {
      completionReward.hidden = false;
      celebrateDiscovery();
    }
  });
});

experience.addEventListener("close", () => {
  window.clearTimeout(entranceTimeout);
  homeHero.classList.remove("is-castle-opening");
  [enterButton, castleDoorTrigger].forEach((trigger) => {
    trigger.removeAttribute("aria-disabled");
  });
  entranceInProgress = false;
  document.body.classList.remove("wardrobe-open");
  resetExperience();
  enterButton.focus();
});
