export function CardDisplay(card) {
  return `
    <article class="game-card">
      <div class="meta-row">
        <span class="badge badge-mode">${card.mode}</span>
        <span class="badge badge-type">${card.type}</span>
      </div>
      <h3>${card.type} Card</h3>
      <p class="card-copy">${card.text}</p>
    </article>
  `;
}
