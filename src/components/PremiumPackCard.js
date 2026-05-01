export function PremiumPackCard(title, description) {
  return `
    <article class="premium-card">
      <div class="premium-header">
        <strong>${title}</strong>
        <span class="badge badge-premium">Locked</span>
      </div>
      <p>${description}</p>
      <button class="secondary-button" data-action="locked-pack" type="button">Unlock Soon</button>
    </article>
  `;
}
