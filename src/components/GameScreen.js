import { CardDisplay } from "./CardDisplay.js";

export function GameScreen(state) {
  const { card, completedCount, skipCount, skipLimit, selectedMode, remainingCards } = state;

  return `
    <section class="screen">
      <div class="top-bar">
        <button class="icon-button" data-action="go-home" type="button" aria-label="Back to home">←</button>
        <div class="score-copy">Session in ${selectedMode}</div>
      </div>

      <div class="scorebar">
        <div class="stat-chip">
          <span class="stat-label">Completed</span>
          <span class="stat-value">${completedCount}</span>
        </div>
        <div class="stat-chip">
          <span class="stat-label">Skips Left</span>
          <span class="stat-value">${Math.max(skipLimit - skipCount, 0)}</span>
        </div>
        <div class="stat-chip">
          <span class="stat-label">Remaining</span>
          <span class="stat-value">${remainingCards}</span>
        </div>
      </div>

      ${CardDisplay(card)}

      <div class="action-row">
        <button class="secondary-button" data-action="mark-done" type="button">Done</button>
        <button class="ghost-button" data-action="skip-card" type="button" ${skipCount >= skipLimit ? "disabled" : ""}>Skip</button>
        <button class="primary-button" data-action="next-card" type="button">Next Card</button>
      </div>
      <p class="footer-note">Skips are limited to 3 per session to keep the energy flowing.</p>
    </section>
  `;
}
