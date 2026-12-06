const enterButton = document.querySelector("#enterCloset");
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
const lockedSurprise = document.querySelector(".secret-locked");
const unlockedSurprise = document.querySelector(".secret-unlocked");

const discoveredStories = new Set();
let openingTimeout;

function resetExperience() {
  window.clearTimeout(openingTimeout);
  experience.classList.remove("is-entering");
  experience.classList.remove("is-welcomed");
  wardrobe.classList.remove("is-open");
  stageInstruction.textContent = "Your wardrobe is opening...";
  storyCount.textContent = "0 of 6 stories discovered";
  storyWelcome.hidden = false;
  completionReward.hidden = true;
  lockedSurprise.hidden = false;
  unlockedSurprise.hidden = true;
  discoveredStories.clear();

  itemButtons.forEach((button) => {
    button.setAttribute("aria-disabled", "true");
    button.tabIndex = -1;
  });

  collectedHearts.forEach((heart) => {
    heart.classList.remove("is-collected");
  });

  storyPanels.forEach((panel) => {
    panel.hidden = true;
  });
}

enterButton.addEventListener("click", () => {
  if (experience.open) {
    return;
  }

  resetExperience();
  experience.showModal();
  document.body.classList.add("wardrobe-open");
  experience.classList.add("is-entering");
});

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

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  openingTimeout = window.setTimeout(() => {
    itemButtons.forEach((button) => {
      button.setAttribute("aria-disabled", "false");
      button.tabIndex = 0;
    });
    itemButtons[0].focus({ preventScroll: true });
  }, reducedMotion ? 0 : 1200);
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
      storyCount.textContent = `${discoveredStories.size} of 6 stories discovered`;
    }

    if (discoveredStories.size === itemButtons.length) {
      completionReward.hidden = false;
      lockedSurprise.hidden = true;
      unlockedSurprise.hidden = false;
    }
  });
});

experience.addEventListener("close", () => {
  document.body.classList.remove("wardrobe-open");
  resetExperience();
  enterButton.focus();
});
