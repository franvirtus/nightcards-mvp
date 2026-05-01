export function ResultScreen(state) {
  return `
    <section class="screen">
      <div class="screen-card hero">
        <span class="eyebrow">Session Complete</span>
        <h2 class="results-title">Tonight's Result</h2>
        <p class="tagline">A little more conversation, a little more spark, and a lot more us.</p>

        <div class="stats-grid">
          <div class="stat-card">
            <span class="stat-label">Completed Cards</span>
            <p class="result-highlight">${state.completedCount}</p>
          </div>
          <div class="stat-card">
            <span class="stat-label">Highest Mode</span>
            <p class="result-highlight">${state.highestMode}</p>
          </div>
        </div>

        <div class="button-stack">
          <button class="primary-button" data-action="share-result" type="button">Share Result</button>
          <button class="secondary-button" data-action="play-again" type="button">Play Again</button>
        </div>
      </div>
    </section>
  `;
}
