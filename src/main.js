import { ModeSelector } from "./components/ModeSelector.js";
import { GameScreen } from "./components/GameScreen.js";
import { ResultScreen } from "./components/ResultScreen.js";
import { PremiumPackCard } from "./components/PremiumPackCard.js";

const app = document.querySelector("#app");
const modeRank = ["Warm Up", "Deep Talk", "Spicy", "After Dark"];
const modes = [
  { name: "Warm Up", locked: false },
  { name: "Deep Talk", locked: false },
  { name: "Spicy", locked: false },
  { name: "After Dark", locked: true }
];

const state = {
  screen: "splash",
  cards: [],
  selectedMode: "Warm Up",
  sessionDeck: [],
  currentCardIndex: 0,
  completedCount: 0,
  skipCount: 0,
  skipLimit: 3,
  highestMode: "Warm Up",
  dailyCard: null,
  toast: ""
};

async function init() {
  const response = await fetch("./data/cards.json");
  state.cards = await response.json();
  state.dailyCard = pickDailyCard();
  render();
}

function shuffle(items) {
  const clone = [...items];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function pickDailyCard() {
  const unlockedCards = state.cards.filter((card) => !card.premium);
  const dayIndex = new Date().getDate() % unlockedCards.length;
  return unlockedCards[dayIndex];
}

function getCardsForMode(mode) {
  return shuffle(state.cards.filter((card) => card.mode === mode));
}

function startGame(mode = state.selectedMode) {
  if (mode === "After Dark") {
    state.toast = "After Dark is part of premium packs and stays locked in this MVP.";
    return;
  }

  state.selectedMode = mode;
  state.sessionDeck = getCardsForMode(mode);
  state.currentCardIndex = 0;
  state.completedCount = 0;
  state.skipCount = 0;
  state.highestMode = mode;
  state.screen = "game";
  state.toast = "";
}

function nextCard() {
  if (state.currentCardIndex >= state.sessionDeck.length - 1) {
    state.screen = "result";
    return;
  }
  state.currentCardIndex += 1;
}

function completeCard() {
  state.completedCount += 1;
  nextCard();
}

function skipCard() {
  if (state.skipCount >= state.skipLimit) {
    state.toast = "You have used all 3 skips for this session.";
    return;
  }
  state.skipCount += 1;
  nextCard();
}

function shareResult() {
  const shareText = `We played NightCards and completed ${state.completedCount} cards in ${state.highestMode} mode.`;

  if (navigator.share) {
    navigator.share({
      title: "NightCards",
      text: shareText
    });
    return;
  }

  navigator.clipboard.writeText(shareText);
  state.toast = "Result copied to clipboard.";
  render();
}

function renderSplash() {
  return `
    <section class="screen">
      <div class="screen-card hero">
        <span class="eyebrow">Connection Deck</span>
        <h1 class="brand">NightCards</h1>
        <p class="tagline">A couples game for deeper connection and playful nights</p>
        <button class="primary-button" data-action="go-home" type="button">Start</button>
      </div>
    </section>
  `;
}

function renderHome() {
  return `
    <section class="screen">
      <div class="screen-card">
        <span class="eyebrow">Tonight's Mood</span>
        <div class="screen-title">
          <h2 class="section-title">Set the tone</h2>
          <p class="support-copy">Choose a mode, pull a daily card, or browse premium packs made for slower, softer nights.</p>
        </div>
      </div>

      <div class="button-stack">
        <button class="primary-button" data-action="start-game" type="button">Start Game</button>
        <button class="secondary-button" data-action="open-modes" type="button">Choose Mode</button>
        <button class="secondary-button" data-action="show-daily" type="button">Daily Card</button>
        <button class="secondary-button" data-action="show-premium" type="button">Premium Packs</button>
      </div>

      ${renderHomePanel()}
    </section>
  `;
}

function renderHomePanel() {
  if (state.screen === "daily") {
    return `
      <div class="daily-card">
        <div class="meta-row">
          <span class="badge badge-mode">${state.dailyCard.mode}</span>
          <span class="badge badge-type">${state.dailyCard.type}</span>
        </div>
        <p>${state.dailyCard.text}</p>
      </div>
    `;
  }

  if (state.screen === "premium") {
    return `
      <div class="premium-grid">
        ${PremiumPackCard("After Dark", "Late-night prompts with a richer, more intimate atmosphere.")}
        ${PremiumPackCard("Velvet Weekend", "A dreamy set of romantic dares for slow evenings together.")}
        ${PremiumPackCard("Midnight Getaway", "Luxury-inspired cards for couples who love anticipation and chemistry.")}
        ${PremiumPackCard("Golden Hour", "Romantic rituals and flirtation for a softer kind of spark.")}
      </div>
    `;
  }

  return `
    <div class="screen-card">
      <div class="meta-row">
        <strong>Selected Mode</strong>
        <span class="badge badge-mode">${state.selectedMode}</span>
      </div>
      <p class="support-copy">Current play mode is <strong>${state.selectedMode}</strong>. Start when you're ready or switch modes before the next round.</p>
    </div>
  `;
}

function renderChooseMode() {
  return `
    <section class="screen">
      <div class="top-bar">
        <button class="icon-button" data-action="go-home" type="button" aria-label="Back to home">←</button>
        <div class="score-copy">Choose Mode</div>
      </div>

      <div class="screen-card">
        <span class="eyebrow">Modes</span>
        <div class="screen-title">
          <h2 class="section-title">Pick tonight's energy</h2>
          <p class="support-copy">Move from light and playful to more intimate conversation. Premium mode stays visibly locked for now.</p>
        </div>
      </div>

      ${ModeSelector(modes, state.selectedMode)}

      <button class="primary-button" data-action="start-game" type="button">Start ${state.selectedMode}</button>
    </section>
  `;
}

function renderToast() {
  if (!state.toast) return "";
  return `<div class="footer-note">${state.toast}</div>`;
}

function render() {
  let html = "";

  if (state.screen === "splash") {
    html = renderSplash();
  } else if (state.screen === "home" || state.screen === "daily" || state.screen === "premium") {
    html = renderHome();
  } else if (state.screen === "modes") {
    html = renderChooseMode();
  } else if (state.screen === "game") {
    html = GameScreen({
      card: state.sessionDeck[state.currentCardIndex],
      completedCount: state.completedCount,
      skipCount: state.skipCount,
      skipLimit: state.skipLimit,
      selectedMode: state.selectedMode,
      remainingCards: Math.max(state.sessionDeck.length - state.currentCardIndex - 1, 0)
    });
  } else if (state.screen === "result") {
    html = ResultScreen(state);
  }

  app.innerHTML = html + renderToast();
}

document.addEventListener("click", (event) => {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const { action, mode } = actionTarget.dataset;

  switch (action) {
    case "go-home":
      state.screen = "home";
      state.toast = "";
      render();
      break;
    case "start-game":
      startGame();
      render();
      break;
    case "open-modes":
      state.screen = "modes";
      state.toast = "";
      render();
      break;
    case "show-daily":
      state.screen = "daily";
      state.toast = "";
      render();
      break;
    case "show-premium":
      state.screen = "premium";
      state.toast = "";
      render();
      break;
    case "set-mode":
      state.selectedMode = mode;
      state.toast = "";
      render();
      break;
    case "locked-mode":
    case "locked-pack":
      state.toast = "Premium content is visible but locked in this MVP.";
      render();
      break;
    case "mark-done":
      completeCard();
      render();
      break;
    case "skip-card":
      skipCard();
      render();
      break;
    case "next-card":
      nextCard();
      render();
      break;
    case "play-again":
      startGame(state.selectedMode);
      render();
      break;
    case "share-result":
      shareResult();
      break;
    default:
      break;
  }
});

init();
